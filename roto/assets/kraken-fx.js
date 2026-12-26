(function(){
  const oldCanvas = document.getElementById('kraken-smoke-layer');
  if(oldCanvas) oldCanvas.remove();

  const fx = {
    isKraken:false, model:null, exhaust:null, camera:null,
    rpm:0, load:0, collective:0, pitchNorm:0, soundOn:true, vol:0.32, lastTelT:0,
    paused:false, _blurred:false,
    canvas:null, ctx:null, puffs:[], lastT:0, spawnAcc:0,
    ac:null, master:null, panner:null, airFilter:null,
    pipeFilter1:null, pipeFilter2:null, bodyFilter:null,
    spNode:null, started:false,
    phase:0, env:0, subEnv:0, lastNoise:0,

    isMenuOpen(){
      return !!document.querySelector('dialog[open]') || this._blurred || document.hidden;
    },

    setAircraft(viewer){
      this.model = viewer && viewer.model || null;
      this.camera = viewer && viewer.camera || null;
      this.exhaust = this.model ? (this.model.getObjectByName('Exhaust') || this.model.getObjectByName('Muffler') || null) : null;
      this.isKraken = !!(this.model && (this.model.getObjectByName('KRAKEN_NITRO') || this.model.getObjectByName('Exhaust')));
      if(!this.isKraken){
        this.puffs.length = 0;
        this.rpm = 0;
        this.setAudioGain(0);
      }
      this.ensureCanvas();
    },

    setTelemetry(pt, prof){
      if(!pt) return;
      this.rpm = Math.max(0, Number(pt.rpm) || 0);

      const rawCol = (pt.collective != null) ? Number(pt.collective) : (Number(pt.pitchDeg) || 0);
      this.collective = isFinite(rawCol) ? rawCol : 0;
      const pAbs = Math.abs(this.collective);
      this.pitchNorm = Math.max(-1, Math.min(1, pAbs <= 1.5 ? this.collective : (this.collective / 12)));

      const ld = Math.abs(Number(pt.load) || 0);
      const pl = Math.abs(Number(pt.pitchLoad) || 0);
      this.load = Math.min(1, Math.max(Math.abs(this.pitchNorm), ld * 0.65 + pl * 0.55));
      this.lastTelT = performance.now();

      if(prof){
        this.soundOn = !!prof.soundEnabled;
        const mv = prof.channelVolumes && prof.channelVolumes.main != null ? prof.channelVolumes.main : 1;
        this.vol = Math.max(0, Math.min(1, mv)) * 0.55;
      }
      if(!this.paused && !this.isMenuOpen() && this.isKraken && this.soundOn){
        this.ensureAudio();
      }
    },

    ensureCanvas(){
      if(this.canvas && document.body.contains(this.canvas)) return;
      const c = document.createElement('canvas');
      c.id = 'kraken-smoke-layer';
      c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:5;';
      document.body.appendChild(c);
      this.canvas = c;
      this.ctx = c.getContext('2d');
      const rs = ()=>{ c.width = window.innerWidth; c.height = window.innerHeight; };
      rs();
      window.addEventListener('resize', rs);
    },

    ensureAudio(){
      if(this.started) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return;
      try {
        const ac = new AC();
        const master = ac.createGain();
        master.gain.value = 0;

        const airFilter = ac.createBiquadFilter();
        airFilter.type = 'lowpass';
        airFilter.frequency.value = 2600;
        airFilter.Q.value = 0.7;

        const panner = ac.createStereoPanner ? ac.createStereoPanner() : null;

        const pipeFilter1 = ac.createBiquadFilter();
        pipeFilter1.type = 'bandpass';
        pipeFilter1.frequency.value = 460;
        pipeFilter1.Q.value = 2.6;

        const pipeFilter2 = ac.createBiquadFilter();
        pipeFilter2.type = 'bandpass';
        pipeFilter2.frequency.value = 1120;
        pipeFilter2.Q.value = 2.1;

        const bodyFilter = ac.createBiquadFilter();
        bodyFilter.type = 'peaking';
        bodyFilter.frequency.value = 145;
        bodyFilter.Q.value = 1.0;
        bodyFilter.gain.value = 8;

        const self = this;
        const sp = ac.createScriptProcessor(1024, 0, 1);
        const sr = ac.sampleRate;

        sp.onaudioprocess = function(ev){
          const out = ev.outputBuffer.getChannelData(0);
          const telFresh = (performance.now() - self.lastTelT) < 350;
          const activeRpm = telFresh ? self.rpm : 0;

          if(self.paused || self.isMenuOpen() || !self.isKraken || !self.soundOn || !telFresh){
            for(let i=0; i<out.length; i++) out[i] = 0;
            return;
          }

          const unload = 1 - Math.min(1, Math.abs(self.pitchNorm));
          const norm = Math.max(0.05, activeRpm / 2250);
          const isIdle = activeRpm <= 80;
          const fireHz = isIdle
            ? (47 + Math.sin(performance.now() * 0.007) * 1.4)
            : (47 + norm * 105 + unload * 12 - self.load * 5);
          const baseInc = fireHz / sr;

          const loadBoost = 0.72 + self.load * 0.45;
          const crackle = 0.35 + Math.min(1.5, norm) * 0.35;

          for(let i=0; i<out.length; i++){
            self.phase += baseInc;
            if(self.phase >= 1.0){
              self.phase -= 1.0;
              self.env = (0.82 + Math.random() * 0.36) * loadBoost;
              self.subEnv = 1.0;
            }

            self.env *= (0.9965 - Math.min(0.003, norm * 0.0015));
            self.subEnv *= 0.9972;

            const wn = Math.random() * 2 - 1;
            self.lastNoise = self.lastNoise * 0.55 + wn * 0.45;

            const pop = Math.sin(self.phase * Math.PI * 2) * self.subEnv * 0.52;
            const exhaustBurst = self.lastNoise * self.env * crackle;
            const sharpSnap = (self.phase < 0.08 ? (1 - self.phase / 0.08) : 0) * (0.45 + self.load * 0.35);

            out[i] = Math.tanh((pop + exhaustBurst + sharpSnap) * 1.45);
          }
        };

        const gDry = ac.createGain(); gDry.gain.value = 0.52;
        const gPipe1 = ac.createGain(); gPipe1.gain.value = 0.48;
        const gPipe2 = ac.createGain(); gPipe2.gain.value = 0.24;

        sp.connect(bodyFilter);
        bodyFilter.connect(gDry).connect(airFilter);
        bodyFilter.connect(pipeFilter1).connect(gPipe1).connect(airFilter);
        bodyFilter.connect(pipeFilter2).connect(gPipe2).connect(airFilter);

        if(panner){
          airFilter.connect(panner).connect(master).connect(ac.destination);
        } else {
          airFilter.connect(master).connect(ac.destination);
        }

        this.ac = ac; this.master = master; this.panner = panner;
        this.airFilter = airFilter;
        this.pipeFilter1 = pipeFilter1; this.pipeFilter2 = pipeFilter2;
        this.bodyFilter = bodyFilter; this.spNode = sp;
        this.started = true;
      } catch(e){}
    },

    setAudioGain(v){
      if(!this.started || !this.ac || !this.master) return;
      try { this.master.gain.setTargetAtTime(v, this.ac.currentTime, 0.04); } catch(e){}
    },

    setPaused(val){
      this.paused = !!val;
      if(this.ac){
        if(this.paused){
          try { this.master.gain.setValueAtTime(0, this.ac.currentTime); } catch(e){}
          this.ac.suspend().catch(()=>{});
        } else if(this.isKraken && this.soundOn){
          this.ac.resume().catch(()=>{});
        }
      }
    },

    projectWorld(wx, wy, wz){
      if(!this.camera || !this.canvas) return null;
      const vm = this.camera.matrixWorldInverse.elements;
      const pm = this.camera.projectionMatrix.elements;
      const vx = vm[0]*wx + vm[4]*wy + vm[8]*wz + vm[12];
      const vy = vm[1]*wx + vm[5]*wy + vm[9]*wz + vm[13];
      const vz = vm[2]*wx + vm[6]*wy + vm[10]*wz + vm[14];
      const vw = vm[3]*wx + vm[7]*wy + vm[11]*wz + vm[15];
      const cx = pm[0]*vx + pm[4]*vy + pm[8]*vz + pm[12]*vw;
      const cy = pm[1]*vx + pm[5]*vy + pm[9]*vz + pm[13]*vw;
      const cw = pm[3]*vx + pm[7]*vy + pm[11]*vz + pm[15]*vw;
      if(cw <= 0.1) return null;
      const ndx = cx/cw, ndy = cy/cw;
      if(ndx < -1.3 || ndx > 1.3 || ndy < -1.3 || ndy > 1.3) return null;
      return {
        x: (ndx*0.5+0.5)*this.canvas.width,
        y: (-ndy*0.5+0.5)*this.canvas.height,
        dist: Math.max(0.5, cw)
      };
    },

    loop(ts){
      const menuOpen = this.isMenuOpen();
      if(menuOpen !== this.paused){
        this.setPaused(menuOpen);
      }

      const dt = Math.min(0.05, this.lastT ? (ts - this.lastT)/1000 : 0.016);
      this.lastT = ts;

      const telFresh = (performance.now() - this.lastTelT) < 350;
      const activeRpm = telFresh ? this.rpm : 0;

      if(this.camera){
        this.camera.updateMatrixWorld(true);
      }

      if(this.started && this.ac){
        const now = this.ac.currentTime;
        if(!this.paused && this.isKraken && this.soundOn && telFresh && this.exhaust && this.camera){
          if(this.ac.state === 'suspended') this.ac.resume().catch(()=>{});
          this.exhaust.updateMatrixWorld(true);
          const e = this.exhaust.matrixWorld.elements;
          const ex = e[12], ey = e[13], ez = e[14];

          const cm = this.camera.matrixWorld.elements;
          const cx = cm[12], cy = cm[13], cz = cm[14];
          const dx = ex - cx, dy = ey - cy, dz = ez - cz;
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

          const atten = 1 / (1 + Math.pow(Math.max(0, dist - 2.0) / 8.5, 1.35));

          if(this.panner){
            const vm = this.camera.matrixWorldInverse.elements;
            const localX = vm[0]*ex + vm[4]*ey + vm[8]*ez + vm[12];
            const pan = Math.max(-0.92, Math.min(0.92, localX / Math.max(3.5, dist * 0.85)));
            this.panner.pan.setTargetAtTime(pan, now, 0.04);
          }

          const airCutoff = Math.max(650, 3200 / (1 + Math.max(0, dist - 3.0) * 0.06));
          this.airFilter.frequency.setTargetAtTime(airCutoff, now, 0.06);

          const norm = Math.max(0, Math.min(2.5, activeRpm / 2250));
          const unload = 1 - Math.min(1, Math.abs(this.pitchNorm));
          this.pipeFilter1.frequency.setTargetAtTime(280 + norm * 360 + unload * 120, now, 0.05);
          this.pipeFilter2.frequency.setTargetAtTime(760 + norm * 620 + this.load * 260, now, 0.05);

          const rpmFade = activeRpm <= 80 ? 0.34 : Math.min(1, 0.34 + (activeRpm - 80) / 450 * 0.66);
          const g = this.vol * rpmFade * atten * (0.65 + Math.min(1.5, norm) * 0.35);
          this.master.gain.setTargetAtTime(g, now, 0.04);
        } else {
          this.setAudioGain(0);
        }
      }

      if(this.ctx && this.canvas && this.camera){
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if(!this.paused && this.isKraken && this.exhaust && this.model && telFresh){
          this.exhaust.updateMatrixWorld(true);
          const e = this.exhaust.matrixWorld.elements;
          const ex = e[12], ey = e[13], ez = e[14];

          const m = this.model.matrixWorld.elements;
          const ux = m[4], uy = m[5], uz = m[6];

          const norm = Math.max(0, Math.min(2.0, activeRpm / 2250));
          const rate = activeRpm <= 120 ? 10 : (26 + Math.min(1.5, norm) * 24 + this.load * 20);
          this.spawnAcc += dt * rate;

          const washSpeed = activeRpm <= 120 ? 0.25 : ((0.35 + norm * 3.8 + this.load * 1.4) * (-this.pitchNorm));

          while(this.spawnAcc >= 1 && this.puffs.length < 220){
            this.spawnAcc -= 1;
            const j = 0.06;
            this.puffs.push({
              wx: ex + (Math.random()-0.5)*j,
              wy: ey + (Math.random()-0.5)*j,
              wz: ez + (Math.random()-0.5)*j,
              vx: ux * washSpeed + (Math.random()-0.5)*0.65,
              vy: uy * washSpeed + (Math.random()-0.5)*0.25,
              vz: uz * washSpeed + (Math.random()-0.5)*0.65,
              size: 0.14 + Math.random()*0.08,
              grow: 0.55 + Math.random()*0.45 + this.load*0.35,
              life: 0,
              maxLife: 1.4 + Math.random()*1.1,
              alpha: 0.16 + this.load*0.14
            });
          }
        }

        for(let i=this.puffs.length-1; i>=0; i--){
          const pf = this.puffs[i];
          pf.life += dt;
          if(pf.life >= pf.maxLife){ this.puffs.splice(i,1); continue; }
          const t = pf.life / pf.maxLife;

          pf.vx *= (1 - dt*1.3);
          pf.vz *= (1 - dt*1.3);
          pf.vy *= (1 - dt*1.1);
          pf.vy -= dt * 0.04;

          pf.wx += pf.vx * dt;
          pf.wy += pf.vy * dt;
          pf.wz += pf.vz * dt;

          if(pf.wy < 0.08){
            pf.wy = 0.08;
            pf.vy = Math.abs(pf.vy) * 0.12;
            pf.vx += (Math.random()-0.5)*0.4*dt;
            pf.vz += (Math.random()-0.5)*0.4*dt;
          }

          pf.size += pf.grow * dt;

          const p = this.projectWorld(pf.wx, pf.wy, pf.wz);
          if(!p) continue;

          const r = Math.max(4, Math.min(180, pf.size * (this.canvas.height * 0.65) / p.dist));
          const fade = Math.sin(Math.min(1, t*5.0) * Math.PI/2) * Math.pow(1 - t, 1.5);
          const a = pf.alpha * fade;
          if(a < 0.004) continue;

          const g = this.ctx.createRadialGradient(p.x, p.y, r*0.05, p.x, p.y, r);
          g.addColorStop(0, 'rgba(220,234,250,' + a.toFixed(3) + ')');
          g.addColorStop(0.5, 'rgba(195,216,238,' + (a*0.52).toFixed(3) + ')');
          g.addColorStop(1, 'rgba(180,204,228,0)');
          this.ctx.fillStyle = g;
          this.ctx.beginPath();
          this.ctx.arc(p.x, p.y, r, 0, Math.PI*2);
          this.ctx.fill();
        }
      }
      requestAnimationFrame(t => this.loop(t));
    }
  };

  window.__krakenFX = fx;

  const mo = new MutationObserver(() => {
    fx.setPaused(fx.isMenuOpen());
  });
  mo.observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['open'], childList: true });

  window.addEventListener('blur', () => { fx._blurred = true; fx.setPaused(true); });
  window.addEventListener('focus', () => { fx._blurred = false; fx.setPaused(fx.isMenuOpen()); });
  document.addEventListener('visibilitychange', () => { fx.setPaused(fx.isMenuOpen()); });
  window.addEventListener('pointerdown', () => {
    if(!fx.paused && !fx.isMenuOpen() && fx.isKraken && fx.soundOn) fx.ensureAudio();
  }, {once:false});

  requestAnimationFrame(t => fx.loop(t));
})();
