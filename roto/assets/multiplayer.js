(function () {
  if (window.__FTR_MP_V4) return;
  window.__FTR_MP_V4 = true;
  window.__FTR_MP_INIT = true;

  const LOBBY_ID = "FTR-LOBBY-HUB-V1";
  const ICE = {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      { urls: "stun:stun2.l.google.com:19302" },
      { urls: "stun:stun3.l.google.com:19302" },
    ],
  };

  function isTR() {
    return (
      localStorage.getItem("roto.language.v1") === "tr" ||
      (document.documentElement.lang || "").toLowerCase().startsWith("tr")
    );
  }

  function T(tr, en) {
    return isTR() ? tr : en;
  }

  const st = {
    peer: null,
    lobbyPeer: null,
    lobbyHostConn: null,
    isLobbyHost: false,
    lobbyClients: new Map(),
    knownRooms: new Map(),
    isHost: false,
    roomCode: "",
    roomName: "",
    roomPass: "",
    pilotName:
      localStorage.getItem("ftr_pilot_name") ||
      "Pilot-" + Math.floor(100 + Math.random() * 900),
    collisionEnabled: localStorage.getItem("ftr_mp_col") === "1",
    connections: new Map(),
    authedPeers: new Set(),
    remotePilots: new Map(),
    currentModelId: localStorage.getItem("ftr_last_model") || "raw700",
    lastSend: 0,
    lastFrame: performance.now(),
    syncingField: false,
    wasCrashed: false,
    colCooldown: 0,
    activeTab: "rooms",
    pendingPass: "",
    statusText: "",
    statusColor: "#8b949e",
  };

  function getBridge() {
    return window.__FTR_BRIDGE || null;
  }
  function getSim() {
    const b = getBridge();
    return b && b.sim ? b.sim : null;
  }
  function getModelId() {
    const s = getSim();
    if (s && s.__ftrActiveDef && s.__ftrActiveDef.manifest) {
      const mm = s.__ftrActiveDef.manifest;
      if (mm.model && mm.model.id)
        return String(mm.model.id).replace(/^procedural-/, "");
      if (mm.id) return String(mm.id).replace(/^procedural-/, "");
    }
    return s && typeof s.modelId === "string"
      ? s.modelId.replace(/^procedural-/, "")
      : st.currentModelId;
  }
  function getLiveryId() {
    const s = getSim();
    return s && s.activeLiveryId ? s.activeLiveryId : null;
  }
  function getFieldId() {
    const s = getSim();
    return s && s.activeFieldId ? s.activeFieldId : null;
  }
  function getRotorSpeed() {
    const s = getSim();
    return s && typeof s.__ftrRotorSpeed === "number" ? s.__ftrRotorSpeed : 180;
  }
  function isLocalCrashed() {
    const s = getSim();
    return !!(s && (s.__ftrCrashed || (s.crashDebris && s.crashDebris.active)));
  }
  function ensureAudio() {
    const la = window.__FTR_LOCAL_AUDIO;
    if (la && typeof la.unlock === "function") la.unlock();
    return la;
  }
  function createRemoteAudio() {
    const b = getBridge();
    if (!b || !b.createAudio) return null;
    const aud = b.createAudio();
    if (aud) {
      aud.unlock();
      aud.reset();
    }
    return aud;
  }

  function updateRemoteAudio(rp, dist, rpm, crashed, pos, vel) {
    if (crashed || rpm < 8 || dist > 380) {
      if (rp.audio) {
        try {
          rp.audio.point.rpm = 0;
          rp.audio.profile.volume = 0;
          rp.audio.updateSound();
        } catch (e) {}
      }
      return;
    }
    if (!rp.audio) rp.audio = createRemoteAudio();
    const a = rp.audio;
    if (!a) return;
    const la = window.__FTR_LOCAL_AUDIO;
    const baseVol = la && la.profile ? la.profile.volume : 80;
    const enabled = la && la.profile ? la.profile.soundEnabled : true;
    if (!enabled || baseVol <= 0) {
      a.profile.soundEnabled = false;
      a.updateSound();
      return;
    }
    a.profile.soundEnabled = true;
    const atten = Math.pow(Math.max(0, 1 - dist / 360), 1.85);
    a.profile.volume = baseVol * atten * 0.85;
    const rData =
      rp.mesh && rp.mesh.userData && rp.mesh.userData.ftrRemote
        ? rp.mesh.userData.ftrRemote
        : null;
    const tailRatio = rData && rData.tailRatio ? rData.tailRatio : 4.5;
    const geom =
      rData && rData.geom
        ? rData.geom
        : { mainRadius: 0.785, tailRadius: 0.141 };
    const v = vel || { x: 0, y: 0, z: 0 };
    const spd = Math.hypot(v.x, v.y, v.z);
    const realRpm = Math.max(0, rpm * 9.5492966);
    a.point = {
      rpm: realRpm,
      load: 0.32 + Math.min(0.45, spd * 0.02),
      pitchLoad: 0.25,
      yaw: 0,
      yawRate: 0,
      tailDrive: 0.2,
      tailRatio: tailRatio,
      collective: 0.08,
      cyclicPitch: Math.min(0.15, spd * 0.008),
      inflow: 0.15,
      axialAir: v.y,
      inplaneAir: Math.hypot(v.x, v.z),
      motorLoad: 0.35,
      gearLoad: 0.35,
      tailTravel: 0.1,
      tailTrim: 0,
      separation: 0,
      wakeTurbulence: 0,
      rotorRadius: geom.mainRadius || 0.785,
      tailRadius: geom.tailRadius || 0.141,
      blades: 2,
    };
    const _t = Date.now();
    if (
      (!a.ctx || !a.master || (!a.worklet && !a.workletPromise)) &&
      (!a.__u || _t - a.__u > 1200)
    ) {
      a.__u = _t;
      try {
        a.unlock();
      } catch (e) {}
    }
    if (a.ctx && a.ctx.state === "suspended") a.ctx.resume().catch(() => {});
    a.updateSound();
  }

  function stopRemoteAudio(rp) {
    if (rp && rp.audio) {
      try {
        rp.audio.dispose();
      } catch (e) {}
      rp.audio = null;
    }
  }

  function spawnRemoteDebris(s, rp) {
    if (!rp.mesh || !s || !s.scene) return;
    clearRemoteDebris(s, rp);
    const b = getBridge();
    const rData = rp.mesh.userData ? rp.mesh.userData.ftrRemote : null;
    if (
      b &&
      b.createDebris &&
      rData &&
      rData.modelScene &&
      rData.geom &&
      rData.cg
    ) {
      const deb = b.createDebris();
      if (deb) {
        rp.mesh.visible = false;
        const p = rp.mesh.position,
          q = rp.mesh.quaternion;
        const v = rp.vel || {
          x: (Math.random() - 0.5) * 5,
          y: -3.5,
          z: (Math.random() - 0.5) * 5,
        };
        const stObj = {
          position: { x: p.x, y: p.y, z: p.z },
          velocity: { x: v.x, y: v.y, z: v.z },
          attitude: { x: q.x, y: q.y, z: q.z, w: q.w },
          rates: {
            x: (Math.random() - 0.5) * 4,
            y: (Math.random() - 0.5) * 4,
            z: (Math.random() - 0.5) * 4,
          },
          rotorSpeed: rp.lastRpm || 160,
          rotorPhase: rData.phase || 0,
          tailPhase: rData.tailPhase || 0,
          time: performance.now() * 0.001,
          tailScrape: 0,
          tailDamage: 0,
          skidImpact: 0.8,
        };
        try {
          deb.trigger(
            stObj,
            rData.modelScene,
            rData.geom,
            rData.cg,
            stObj.rotorPhase,
            stObj.tailPhase,
            s.field,
            void 0,
            rData.tailRatio || 4.5
          );
          deb.group.visible = true;
          rp.nativeDebris = deb;
          return;
        } catch (e) {}
      }
    }
    rp.mesh.visible = false;
  }

  function stepRemoteDebris(s, rp, dt) {
    if (rp.nativeDebris && s && s.field) {
      const b = getBridge();
      try {
        rp.nativeDebris.step(dt, s.field, false, (ie) => {
          if (b && b.playDebrisImpact)
            b.playDebrisImpact(ie.material, ie.intensity);
        });
      } catch (e) {}
    }
  }

  function clearRemoteDebris(s, rp) {
    if (rp.nativeDebris) {
      try {
        rp.nativeDebris.clear();
        if (s && s.scene && rp.nativeDebris.group)
          s.scene.remove(rp.nativeDebris.group);
      } catch (e) {}
      rp.nativeDebris = null;
    }
    if (rp.mesh) rp.mesh.visible = true;
  }

  setInterval(() => {
    if (!document.querySelector("canvas") || window.__FTR_RAF_HOOKED) return;
    window.__FTR_RAF_HOOKED = true;
    const oRAF = window.requestAnimationFrame;
    window.requestAnimationFrame = function (cb) {
      return oRAF.call(window, function (t) {
        cb(t);
        const dt = Math.min(0.05, Math.max(0.001, (t - st.lastFrame) / 1000));
        st.lastFrame = t;
        updateRemote(dt);
        sendTel(t);
      });
    };
  }, 300);

  async function loadRemote(id, liveryId) {
    const b = getBridge(),
      s = getSim();
    if (!s || !s.scene) return null;
    if (b && b.loadById) {
      const l = await b.loadById(id, liveryId);
      if (l) {
        l.userData.isRemoteFTR = true;
        return l;
      }
    }
    if (s.model) {
      try {
        const cl = s.model.clone(true);
        cl.userData.isRemoteFTR = true;
        return cl;
      } catch (e) {}
    }
    return null;
  }

  function pkt() {
    const s = getSim();
    if (!s || !s.helicopter) return null;
    const p = s.helicopter.position,
      q = s.helicopter.quaternion,
      m = getModelId(),
      cr = isLocalCrashed();
    if (m !== st.currentModelId) {
      st.currentModelId = m;
      refreshUI();
    }
    return {
      t: "pos",
      id: st.peer ? st.peer.id : "",
      h: st.isHost ? 1 : 0,
      n: st.pilotName,
      m: m,
      l: getLiveryId(),
      f: getFieldId(),
      r: cr ? 0 : Math.round(getRotorSpeed()),
      c: cr ? 1 : 0,
      col: st.collisionEnabled ? 1 : 0,
      p: [+p.x.toFixed(3), +p.y.toFixed(3), +p.z.toFixed(3)],
      q: [
        +q.x.toFixed(4),
        +q.y.toFixed(4),
        +q.z.toFixed(4),
        +q.w.toFixed(4),
      ],
      v: st.lastVel || [0, 0, 0],
    };
  }

  function broadcast(obj) {
    st.connections.forEach((c) => {
      if (c.open && (!st.isHost || st.authedPeers.has(c.peer))) {
        try {
          c.send(obj);
        } catch (e) {}
      }
    });
  }

  function sendTel(now) {
    if (st.connections.size === 0) return;
    const cr = isLocalCrashed();
    if (cr !== st.wasCrashed) {
      st.wasCrashed = cr;
      const d = pkt();
      if (d) broadcast(d);
    }
    if (now - st.lastSend < 33) return;
    st.lastSend = now;
    const d = pkt();
    if (!d) return;
    st.connections.forEach((c) => {
      if (c.open && (!st.isHost || st.authedPeers.has(c.peer))) {
        try {
          c.send(d);
          if (st.isHost) {
            st.remotePilots.forEach((rp, rid) => {
              if (rid !== c.peer && rp.lastPacket) c.send(rp.lastPacket);
            });
          }
        } catch (e) {}
      }
    });
  }

  function triggerLocalMidAirCrash(s) {
    if (!s || isLocalCrashed()) return;
    try {
      const pos = s.helicopter.position,
        vel = {
          x: (Math.random() - 0.5) * 6,
          y: 1.5,
          z: (Math.random() - 0.5) * 6,
        };
      if (typeof s.triggerCrash === "function") {
        s.triggerCrash({
          position: { x: pos.x, y: pos.y, z: pos.z },
          velocity: vel,
          attitude: {
            x: s.helicopter.quaternion.x,
            y: s.helicopter.quaternion.y,
            z: s.helicopter.quaternion.z,
            w: s.helicopter.quaternion.w,
          },
          rotorSpeed: getRotorSpeed(),
          rotorPhase: 0,
          tailPhase: 0,
          crashed: true,
        });
      }
      s.__ftrCrashed = true;
      const d = pkt();
      if (d) broadcast(d);
    } catch (e) {}
  }

  function updateRemote(dt) {
    const s = getSim();
    if (!s || !s.scene) return;
    if (st.colCooldown > 0) st.colCooldown -= dt;
    if (st.remotePilots.size === 0) return;
    const now = Date.now(),
      myPos = s.helicopter ? s.helicopter.position : null,
      myRad = s.aircraftRadius || 0.75;
    st.remotePilots.forEach((rp, pid) => {
      if (rp.lastSeen && now - rp.lastSeen > 12000) {
        removePilot(pid);
        return;
      }
      const key = (rp.modelId || "raw700") + "::" + (rp.liveryId || "");
      if (!rp.loading && (!rp.mesh || rp.loadedKey !== key)) {
        rp.loading = true;
        const tm = rp.modelId || "raw700",
          tl = rp.liveryId || null;
        loadRemote(tm, tl).then((nm) => {
          if (nm && s.scene) {
            clearRemoteDebris(s, rp);
            if (rp.mesh) s.scene.remove(rp.mesh);
            rp.mesh = nm;
            rp.loadedKey = key;
            if (rp.targetPos) rp.mesh.position.set(...rp.targetPos);
            if (rp.targetQuat) rp.mesh.quaternion.set(...rp.targetQuat);
            s.scene.add(rp.mesh);
            if (rp.crashed) spawnRemoteDebris(s, rp);
          }
          rp.loading = false;
        });
      }
      if (rp.mesh) {
        if (rp.crashed) {
          if (!rp.wasRemoteCrashed) {
            rp.wasRemoteCrashed = true;
            spawnRemoteDebris(s, rp);
            const b = getBridge();
            if (b && b.playGroundCrash && myPos) {
              const dCr = rp.mesh.position.distanceTo(myPos);
              if (dCr < 280) {
                b.playGroundCrash(
                  Math.max(
                    0.35,
                    Math.min(1.15, (rp.lastRpm || 160) / 180)
                  ) * Math.max(0.1, 1 - dCr / 280),
                  0.5
                );
              }
            }
          }
          stepRemoteDebris(s, rp, dt);
          updateRemoteAudio(rp, 999, 0, true);
        } else {
          if (rp.wasRemoteCrashed || rp.nativeDebris) {
            rp.wasRemoteCrashed = false;
            clearRemoteDebris(s, rp);
          }
          if (rp.targetPos && rp.targetQuat) {
            rp.mesh.position.x += (rp.targetPos[0] - rp.mesh.position.x) * 0.3;
            rp.mesh.position.y += (rp.targetPos[1] - rp.mesh.position.y) * 0.3;
            rp.mesh.position.z += (rp.targetPos[2] - rp.mesh.position.z) * 0.3;
            rp.mesh.quaternion.x +=
              (rp.targetQuat[0] - rp.mesh.quaternion.x) * 0.3;
            rp.mesh.quaternion.y +=
              (rp.targetQuat[1] - rp.mesh.quaternion.y) * 0.3;
            rp.mesh.quaternion.z +=
              (rp.targetQuat[2] - rp.mesh.quaternion.z) * 0.3;
            rp.mesh.quaternion.w +=
              (rp.targetQuat[3] - rp.mesh.quaternion.w) * 0.3;
            rp.mesh.quaternion.normalize();
            const rem = rp.mesh.userData && rp.mesh.userData.ftrRemote,
              rpm = typeof rp.rpm === "number" ? rp.rpm : 180;
            if (rem) {
              const m2 = Math.PI * 2;
              rem.phase = (rem.phase + rpm * dt) % m2;
              rem.tailPhase = (rem.tailPhase + rpm * rem.tailRatio * dt) % m2;
              if (rem.mainRotor) rem.mainRotor.rotation.y = -rem.phase;
              if (rem.tailRotor) rem.tailRotor.rotation.z = rem.tailPhase;
              if (rem.updateBlur) rem.updateBlur(rpm, dt);
            } else {
              const mr = rp.mesh.getObjectByName("MainRotor"),
                tr = rp.mesh.getObjectByName("TailRotor");
              if (mr) mr.rotation.y -= rpm * dt;
              if (tr) tr.rotation.z += rpm * 4.5 * dt;
            }
            if (myPos) {
              const dist = myPos.distanceTo(rp.mesh.position);
              rp.lastRpm = rpm;
              updateRemoteAudio(
                rp,
                dist,
                rpm,
                false,
                rp.mesh.position,
                rp.vel
              );
              const remRad =
                (rp.mesh.userData &&
                  rp.mesh.userData.ftrGeom &&
                  rp.mesh.userData.ftrGeom.mainRadius) ||
                0.75;
              if (
                (st.collisionEnabled || rp.colEnabled) &&
                st.colCooldown <= 0 &&
                !isLocalCrashed() &&
                myPos.y > 0.35 &&
                rp.mesh.position.y > 0.35 &&
                dist < (myRad + remRad) * 0.85
              ) {
                st.colCooldown = 3.0;
                broadcast({ t: "hit", target: pid });
                triggerLocalMidAirCrash(s);
              }
            }
          }
        }
      }
    });
  }

  function syncHostField(hostFieldId) {
    if (st.isHost || !hostFieldId || st.syncingField) return;
    if (getFieldId() === hostFieldId) return;
    const b = getBridge();
    if (b && typeof b.setFieldById === "function") {
      st.syncingField = true;
      setStatus(
        T("Host sahası yükleniyor...", "Loading host field..."),
        "#58a6ff"
      );
      b.setFieldById(hostFieldId).finally(() => {
        st.syncingField = false;
        updConnUI();
      });
    }
  }

  function onData(fid, d, conn) {
    if (!d) return;
    if (st.isHost && d.t === "auth") {
      if (!st.roomPass || d.pass === st.roomPass) {
        st.authedPeers.add(fid);
        try {
          conn.send({ t: "auth_ok", roomName: st.roomName || st.roomCode });
        } catch (e) {}
        const p = pkt();
        if (p)
          try {
            conn.send(p);
          } catch (e) {}
        announceMyRoom();
      } else {
        try {
          conn.send({ t: "auth_fail" });
        } catch (e) {}
        setTimeout(() => {
          try {
            conn.close();
          } catch (e) {}
        }, 120);
      }
      return;
    }
    if (!st.isHost && d.t === "auth_fail") {
      setStatus(
        T("Hatalı şifre! Bağlantı reddedildi.", "Wrong password! Connection denied."),
        "#f85149"
      );
      discRoom(true);
      return;
    }
    if (!st.isHost && d.t === "auth_ok") {
      st.roomName = d.roomName || st.roomCode;
      st.activeTab = "flight";
      updConnUI();
      renderModal();
      return;
    }
    if (st.isHost && st.roomPass && !st.authedPeers.has(fid)) return;

    if (d.t === "hit") {
      const s = getSim();
      if (s) triggerLocalMidAirCrash(s);
      return;
    }
    if (d.t !== "pos") return;
    const sid = d.id || fid;
    if (st.peer && sid === st.peer.id) return;
    if (!st.isHost && (d.h === 1 || fid === st.roomCode) && d.f)
      syncHostField(d.f);
    let rp = st.remotePilots.get(sid);
    if (!rp) {
      rp = {
        name: d.n || "Pilot",
        modelId: d.m || "raw700",
        liveryId: d.l || null,
        loadedKey: null,
        mesh: null,
        loading: false,
        rpm: 180,
        crashed: false,
        colEnabled: false,
        audio: null,
      };
      st.remotePilots.set(sid, rp);
      refreshUI();
      announceMyRoom();
    }
    if ((d.m && rp.modelId !== d.m) || rp.liveryId !== (d.l || null)) {
      rp.modelId = d.m || rp.modelId;
      rp.liveryId = d.l || null;
      refreshUI();
    }
    rp.name = d.n || rp.name;
    rp.rpm = typeof d.r === "number" ? d.r : 180;
    rp.crashed = d.c === 1;
    rp.colEnabled = d.col === 1;
    if (Array.isArray(d.v)) rp.vel = { x: d.v[0] || 0, y: d.v[1] || 0, z: d.v[2] || 0 };
    else if (rp.targetPos && Array.isArray(d.p))
      rp.vel = {
        x: (d.p[0] - rp.targetPos[0]) * 30,
        y: (d.p[1] - rp.targetPos[1]) * 30,
        z: (d.p[2] - rp.targetPos[2]) * 30,
      };
    rp.targetPos = d.p;
    rp.targetQuat = d.q;
    rp.lastPacket = d;
    rp.lastSeen = Date.now();
  }

  function removePilot(pid) {
    const s = getSim(),
      rp = st.remotePilots.get(pid);
    if (rp) {
      stopRemoteAudio(rp);
      clearRemoteDebris(s, rp);
      if (rp.mesh && s && s.scene) s.scene.remove(rp.mesh);
    }
    st.remotePilots.delete(pid);
    st.connections.delete(pid);
    st.authedPeers.delete(pid);
    updConnUI();
    refreshUI();
    announceMyRoom();
  }

  function setupConn(c) {
    c.on("open", () => {
      st.connections.set(c.peer, c);
      if (st.isHost) {
        if (!st.roomPass) {
          st.authedPeers.add(c.peer);
          try {
            c.send({ t: "auth_ok", roomName: st.roomName || st.roomCode });
          } catch (e) {}
          const d = pkt();
          if (d) c.send(d);
        }
      } else {
        try {
          c.send({ t: "auth", pass: st.pendingPass || "" });
        } catch (e) {}
        const d = pkt();
        if (d) c.send(d);
      }
      updConnUI();
      refreshUI();
    });
    c.on("data", (d) => onData(c.peer, d, c));
    c.on("close", () => removePilot(c.peer));
    c.on("error", () => removePilot(c.peer));
  }

  // ===== LOBBY BEACON (P2P Oda Rehberi) =====
  function cleanOldRooms() {
    const now = Date.now();
    st.knownRooms.forEach((r, code) => {
      if (now - r.ts > 20000) st.knownRooms.delete(code);
    });
  }

  function broadcastRoomsFromHub() {
    if (!st.isLobbyHost) return;
    cleanOldRooms();
    const list = Array.from(st.knownRooms.values());
    st.lobbyClients.forEach((c) => {
      if (c.open) {
        try {
          c.send({ t: "rooms", list });
        } catch (e) {}
      }
    });
  }

  function initLobby() {
    if (typeof Peer === "undefined") return;
    if (st.lobbyPeer) return;
    const p = new Peer(LOBBY_ID, { debug: 0, config: ICE });
    p.on("open", () => {
      st.isLobbyHost = true;
      st.lobbyPeer = p;
      p.on("connection", (c) => {
        st.lobbyClients.set(c.peer, c);
        c.on("open", () => {
          cleanOldRooms();
          try {
            c.send({ t: "rooms", list: Array.from(st.knownRooms.values()) });
          } catch (e) {}
        });
        c.on("data", (d) => {
          if (!d) return;
          if (d.t === "pub" && d.room && d.room.code) {
            st.knownRooms.set(d.room.code, {
              ...d.room,
              ts: Date.now(),
            });
            broadcastRoomsFromHub();
            renderRoomList();
          } else if (d.t === "unpub" && d.code) {
            st.knownRooms.delete(d.code);
            broadcastRoomsFromHub();
            renderRoomList();
          } else if (d.t === "req") {
            cleanOldRooms();
            try {
              c.send({ t: "rooms", list: Array.from(st.knownRooms.values()) });
            } catch (e) {}
          }
        });
        c.on("close", () => st.lobbyClients.delete(c.peer));
        c.on("error", () => st.lobbyClients.delete(c.peer));
      });
    });
    p.on("error", (e) => {
      if (e && e.type === "unavailable-id") {
        st.isLobbyHost = false;
        const cp = new Peer({ debug: 0, config: ICE });
        st.lobbyPeer = cp;
        cp.on("open", () => {
          const c = cp.connect(LOBBY_ID, { reliable: true });
          st.lobbyHostConn = c;
          c.on("open", () => {
            try {
              c.send({ t: "req" });
            } catch (e2) {}
            announceMyRoom();
          });
          c.on("data", (d) => {
            if (d && d.t === "rooms" && Array.isArray(d.list)) {
              st.knownRooms.clear();
              d.list.forEach((r) => st.knownRooms.set(r.code, r));
              renderRoomList();
            }
          });
          c.on("close", () => {
            st.lobbyHostConn = null;
          });
        });
      }
    });
  }

  function announceMyRoom() {
    if (!st.isHost || !st.roomCode) return;
    const roomInfo = {
      code: st.roomCode,
      name: st.roomName || st.roomCode,
      host: st.pilotName,
      field: getFieldId() || "meadow",
      count: st.connections.size + 1,
      hasPass: !!st.roomPass,
      ts: Date.now(),
    };
    if (st.isLobbyHost) {
      st.knownRooms.set(roomInfo.code, roomInfo);
      broadcastRoomsFromHub();
      renderRoomList();
    } else if (st.lobbyHostConn && st.lobbyHostConn.open) {
      try {
        st.lobbyHostConn.send({ t: "pub", room: roomInfo });
      } catch (e) {}
    }
  }

  function unannounceMyRoom() {
    if (!st.roomCode) return;
    if (st.isLobbyHost) {
      st.knownRooms.delete(st.roomCode);
      broadcastRoomsFromHub();
      renderRoomList();
    } else if (st.lobbyHostConn && st.lobbyHostConn.open) {
      try {
        st.lobbyHostConn.send({ t: "unpub", code: st.roomCode });
      } catch (e) {}
    }
  }

  function refreshLobby() {
    if (!st.lobbyPeer) {
      initLobby();
      return;
    }
    if (st.isLobbyHost) {
      cleanOldRooms();
      renderRoomList();
    } else if (st.lobbyHostConn && st.lobbyHostConn.open) {
      try {
        st.lobbyHostConn.send({ t: "req" });
      } catch (e) {}
    }
  }

  setInterval(() => {
    if (st.isHost && st.roomCode) announceMyRoom();
  }, 6000);

  // ===== ROOM ACTIONS =====
  function setStatus(t, c) {
    st.statusText = t;
    st.statusColor = c || "#9ca3af";
    const el = document.getElementById("ftr-mp-status");
    if (el) {
      el.textContent = t;
      el.style.color = st.statusColor;
    }
  }

  function updConnUI() {
    if (st.connections.size > 0) {
      setStatus(
        T(
          "Bağlandı (" + (st.connections.size + 1) + " Pilot)",
          "Connected (" + (st.connections.size + 1) + " Pilots)"
        ),
        "#3fb950"
      );
    } else if (st.isHost && st.roomCode) {
      setStatus(
        T("Oda Açık · Pilot Bekleniyor", "Room Open · Waiting for Pilots"),
        "#3fb950"
      );
    }
  }

  function errTxt(e) {
    const t = e && e.type ? e.type : "";
    if (t === "peer-unavailable")
      return T("Oda bulunamadı (Kapalı/Yanlış kod)", "Room not found (Closed/Invalid)");
    if (t === "unavailable-id")
      return T("Kod kullanımda, tekrar deneyin", "ID in use, try again");
    if (t === "network" || t === "server-error")
      return T("Sunucuya erişilemedi", "Server unreachable");
    return T("Bağlantı hatası: ", "Connection error: ") + (t || "Error");
  }

  function createRoomWithOptions(name, pass) {
    ensureAudio();
    if (typeof Peer === "undefined") {
      setStatus(T("PeerJS yüklenemedi!", "PeerJS failed to load!"), "#f85149");
      return;
    }
    discRoom(true);
    const code = "FTR-" + Math.floor(1000 + Math.random() * 9000);
    st.roomName = (name || "").trim() || st.pilotName + " " + T("Odası", "Room");
    st.roomPass = (pass || "").trim();
    setStatus(T("Oda kuruluyor...", "Creating room..."), "#8b949e");
    st.peer = new Peer(code, { debug: 0, config: ICE });
    st.peer.on("open", (id) => {
      st.isHost = true;
      st.roomCode = id;
      st.activeTab = "flight";
      updConnUI();
      announceMyRoom();
      renderModal();
    });
    st.peer.on("connection", (c) => setupConn(c));
    st.peer.on("error", (e) => setStatus(errTxt(e), "#f85149"));
  }

  function joinRoomByCode(rawCode, pass) {
    ensureAudio();
    if (typeof Peer === "undefined") {
      setStatus(T("PeerJS yüklenemedi!", "PeerJS failed to load!"), "#f85149");
      return;
    }
    const raw = (rawCode || "").trim().toUpperCase();
    if (!raw) return;
    const code = raw.startsWith("FTR-") ? raw : "FTR-" + raw;
    discRoom(true);
    st.pendingPass = (pass || "").trim();
    setStatus(T("Odaya bağlanılıyor...", "Joining room..."), "#8b949e");
    st.peer = new Peer({ debug: 0, config: ICE });
    st.peer.on("open", () => {
      st.isHost = false;
      st.roomCode = code;
      setupConn(st.peer.connect(code, { reliable: false }));
    });
    st.peer.on("error", (e) => setStatus(errTxt(e), "#f85149"));
  }

  function discRoom(silent) {
    if (st.isHost) unannounceMyRoom();
    st.connections.forEach((c) => {
      try {
        c.close();
      } catch (e) {}
    });
    st.connections.clear();
    st.authedPeers.clear();
    Array.from(st.remotePilots.keys()).forEach((id) => removePilot(id));
    if (st.peer) {
      try {
        st.peer.destroy();
      } catch (e) {}
      st.peer = null;
    }
    st.isHost = false;
    st.roomCode = "";
    st.roomName = "";
    st.roomPass = "";
    st.pendingPass = "";
    if (!silent) {
      setStatus(T("Çevrimdışı", "Offline"), "#8b949e");
      st.activeTab = "rooms";
      renderModal();
    }
  }

  // ===== UI (ESC MENU BUTTON + LOBBY MODAL) =====
  function injectStyles() {
    if (document.getElementById("ftr-mp-v4-css")) return;
    const css = document.createElement("style");
    css.id = "ftr-mp-v4-css";
    css.textContent = `
      #ftr-online-hud { display:none !important; }
      #ftr-esc-online-btn {
        position: fixed;
        left: 24px;
        bottom: 64px;
        z-index: 9990;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 40px;
        padding: 0 18px;
        background: rgba(16, 18, 22, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #fff;
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        backdrop-filter: blur(8px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.45);
        transition: all .15s ease;
      }
      #ftr-esc-online-btn:hover {
        background: rgba(229, 36, 33, 0.22);
        border-color: rgba(229, 36, 33, 0.8);
      }
      #ftr-esc-online-btn .dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: #e52421;
      }
      #ftr-esc-online-btn.connected .dot { background: #3fb950; }
      #ftr-lobby-overlay {
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(0,0,0,0.68);
        backdrop-filter: blur(6px);
        display: none; align-items: center; justify-content: center;
        font-family: inherit; color: #f0f2f5;
      }
      #ftr-lobby-overlay.open { display: flex; }
      .ftr-modal {
        width: 560px; max-width: 94vw; max-height: 86vh;
        background: #111318;
        border: 1px solid rgba(255,255,255,0.16);
        box-shadow: 0 24px 60px rgba(0,0,0,0.75);
        display: flex; flex-direction: column; overflow: hidden;
      }
      .ftr-m-head {
        display: flex; align-items: center; justify-content: space-between;
        padding: 14px 18px; border-bottom: 1px solid rgba(255,255,255,0.1);
        background: #161920;
      }
      .ftr-m-title { font-size: 16px; font-weight: 700; display:flex; align-items:center; gap:8px; }
      .ftr-m-close {
        background: transparent; border: 1px solid rgba(255,255,255,0.18);
        color: #ccc; width: 30px; height: 30px; cursor: pointer; font-size: 16px;
      }
      .ftr-m-close:hover { background: #e52421; color: #fff; border-color: #e52421; }
      .ftr-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,0.1); background:#14171d; }
      .ftr-tab {
        flex: 1; padding: 11px; text-align: center; cursor: pointer;
        font-size: 13px; color: #9ca3af; border-bottom: 2px solid transparent;
        background: transparent; border-top:0; border-left:0; border-right:0;
      }
      .ftr-tab.active { color: #fff; font-weight: 600; border-bottom-color: #e52421; background: rgba(255,255,255,0.03); }
      .ftr-m-body { padding: 16px 18px; overflow-y: auto; flex: 1; }
      .ftr-inp {
        width: 100%; box-sizing: border-box; padding: 9px 11px;
        background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.18);
        color: #fff; font-size: 13px; outline: none; margin-bottom: 10px;
      }
      .ftr-inp:focus { border-color: #e52421; }
      .ftr-lbl { font-size: 11px; color: #9ca3af; margin-bottom: 4px; display: block; }
      .ftr-btn {
        padding: 9px 14px; background: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.2); color: #fff;
        font-size: 13px; cursor: pointer; font-weight: 600;
      }
      .ftr-btn:hover { background: rgba(255,255,255,0.18); }
      .ftr-btn-red { background: #e52421; border-color: #e52421; }
      .ftr-btn-red:hover { background: #ff3b30; }
      .ftr-room-card {
        display: flex; align-items: center; justify-content: space-between;
        padding: 11px 12px; margin-bottom: 8px;
        background: rgba(255,255,255,0.04);
        border: 1px solid rgba(255,255,255,0.1);
      }
      .ftr-room-name { font-size: 14px; font-weight: 600; color: #fff; }
      .ftr-room-meta { font-size: 11px; color: #8b949e; margin-top: 2px; }
      .ftr-m-foot {
        padding: 10px 18px; border-top: 1px solid rgba(255,255,255,0.1);
        display: flex; justify-content: space-between; align-items: center;
        font-size: 12px; background: #14171d;
      }
      .ftr-empty { text-align:center; padding: 26px 12px; color: #6e7681; font-size: 13px; }
    `;
    document.head.appendChild(css);
  }

  function ensureUI() {
    injectStyles();
    if (!document.getElementById("ftr-esc-online-btn")) {
      const btn = document.createElement("button");
      btn.id = "ftr-esc-online-btn";
      btn.type = "button";
      btn.innerHTML = `<span class="dot"></span><span>Online</span>`;
      btn.onclick = () => {
        ensureAudio();
        initLobby();
        refreshLobby();
        openModal();
      };
      document.body.appendChild(btn);
    }
    if (!document.getElementById("ftr-lobby-overlay")) {
      const ov = document.createElement("div");
      ov.id = "ftr-lobby-overlay";
      ov.innerHTML = `<div class="ftr-modal" id="ftr-modal-box"></div>`;
      ov.onclick = (e) => {
        if (e.target === ov) closeModal();
      };
      document.body.appendChild(ov);
    }
  }

  function openModal() {
    const ov = document.getElementById("ftr-lobby-overlay");
    if (!ov) return;
    ov.classList.add("open");
    renderModal();
  }

  function closeModal() {
    const ov = document.getElementById("ftr-lobby-overlay");
    if (ov) ov.classList.remove("open");
  }

  function renderRoomList() {
    const el = document.getElementById("ftr-room-list-box");
    if (!el) return;
    cleanOldRooms();
    const rooms = Array.from(st.knownRooms.values());
    if (rooms.length === 0) {
      el.innerHTML = `<div class="ftr-empty">${T(
        "Şu an açık oda yok. 'Oda Kur' sekmesinden yeni bir oda oluşturabilirsin.",
        "No open rooms right now. You can create one in the 'Create Room' tab."
      )}</div>`;
      return;
    }
    el.innerHTML = rooms
      .map(
        (r) => `
      <div class="ftr-room-card">
        <div>
          <div class="ftr-room-name">${r.hasPass ? "🔒 " : "🌐 "}${escapeHtml(r.name)}</div>
          <div class="ftr-room-meta">${T("Kurucu:", "Host:")} ${escapeHtml(r.host)} · ${r.count} ${T("Pilot", "Pilots")} · ${escapeHtml(r.code)}</div>
        </div>
        <button class="ftr-btn ftr-btn-red ftr-join-card-btn" data-code="${escapeHtml(r.code)}" data-pass="${r.hasPass ? "1" : "0"}">${T("Katıl", "Join")}</button>
      </div>`
      )
      .join("");
    el.querySelectorAll(".ftr-join-card-btn").forEach((b) => {
      b.onclick = () => {
        const code = b.getAttribute("data-code");
        const hasPass = b.getAttribute("data-pass") === "1";
        if (hasPass) {
          const p = window.prompt(T("Oda şifresini girin:", "Enter room password:"));
          if (p === null) return;
          joinRoomByCode(code, p);
        } else {
          joinRoomByCode(code, "");
        }
      };
    });
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function refreshUI() {
    const l = document.getElementById("ftr-pilot-list");
    if (l) {
      let h = `<div style="color:#3fb950;padding:4px 0;">● ${escapeHtml(st.pilotName)} (${T("Sen", "You")}) <span style="color:#6e7681;">[${escapeHtml(getModelId())}]</span></div>`;
      st.remotePilots.forEach((rp) => {
        const cr = rp.crashed
          ? ` <span style="color:#f85149;">[${T("KIRIM", "CRASH")}]</span>`
          : "";
        h += `<div style="color:#58a6ff;padding:4px 0;">● ${escapeHtml(rp.name)} <span style="color:#6e7681;">[${escapeHtml(rp.modelId)}]</span>${cr}</div>`;
      });
      l.innerHTML = h;
    }
    const eb = document.getElementById("ftr-esc-online-btn");
    if (eb) eb.classList.toggle("connected", !!st.peer);
  }

  function renderModal() {
    const box = document.getElementById("ftr-modal-box");
    if (!box) return;
    let body = "";
    if (st.activeTab === "rooms") {
      body = `
        <div style="display:flex;gap:8px;margin-bottom:10px;">
          <input id="ftr-quick-code" class="ftr-inp" style="margin:0;text-transform:uppercase;font-family:monospace;" placeholder="${T("Oda kodu ile katıl (FTR-1234)", "Join by code (FTR-1234)")}" />
          <button id="ftr-quick-join" class="ftr-btn">${T("Katıl", "Join")}</button>
          <button id="ftr-refresh-rooms" class="ftr-btn">↻</button>
        </div>
        <div id="ftr-room-list-box"></div>
      `;
    } else if (st.activeTab === "create") {
      body = `
        <label class="ftr-lbl">${T("Pilot Adın", "Pilot Name")}</label>
        <input id="ftr-pilot-inp" class="ftr-inp" maxlength="16" value="${escapeHtml(st.pilotName)}" />
        <label class="ftr-lbl">${T("Oda Adı", "Room Name")}</label>
        <input id="ftr-rname-inp" class="ftr-inp" maxlength="28" placeholder="${T("Örn: İstanbul 3D Uçuş", "e.g. Istanbul 3D Flight")}" />
        <label class="ftr-lbl">${T("Şifre (İsteğe bağlı)", "Password (Optional)")}</label>
        <input id="ftr-rpass-inp" class="ftr-inp" type="password" maxlength="20" placeholder="${T("Boş bırakılırsa herkese açık", "Leave empty for public room")}" />
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;margin:6px 0 14px;cursor:pointer;">
          <input id="ftr-col-chk" type="checkbox" ${st.collisionEnabled ? "checked" : ""} style="accent-color:#e52421;" />
          <span>${T("Havada Çarpışma (Kırım)", "Mid-air Collision (Crash)")}</span>
        </label>
        <button id="ftr-create-go" class="ftr-btn ftr-btn-red" style="width:100%;">+ ${T("Odayı Oluştur", "Create Room")}</button>
      `;
    } else {
      body = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);">
          <div>
            <div style="font-weight:700;font-size:14px;">${escapeHtml(st.roomName || st.roomCode || "-")}</div>
            <div style="font-size:12px;color:#58a6ff;font-family:monospace;">${escapeHtml(st.roomCode || "-")} ${st.roomPass ? "· 🔒" : ""}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button id="ftr-copy-code" class="ftr-btn">${T("Kopyala", "Copy")}</button>
            <button id="ftr-leave-btn" class="ftr-btn" style="color:#f85149;border-color:rgba(248,81,73,0.5);">${T("Ayrıl", "Leave")}</button>
          </div>
        </div>
        <div class="ftr-lbl">${T("Odadaki Pilotlar", "Pilots in Room")}</div>
        <div id="ftr-pilot-list" style="font-size:13px;line-height:1.8;"></div>
      `;
    }

    box.innerHTML = `
      <div class="ftr-m-head">
        <div class="ftr-m-title"><span style="color:#e52421;">●</span> ${T("Online Lobi", "Online Lobby")}</div>
        <button class="ftr-m-close" id="ftr-m-close-btn">×</button>
      </div>
      <div class="ftr-tabs">
        <button class="ftr-tab ${st.activeTab === "rooms" ? "active" : ""}" data-tab="rooms">${T("Odalar", "Rooms")}</button>
        <button class="ftr-tab ${st.activeTab === "create" ? "active" : ""}" data-tab="create">${T("Oda Kur", "Create Room")}</button>
        <button class="ftr-tab ${st.activeTab === "flight" ? "active" : ""}" data-tab="flight">${T("Uçuşta", "In Flight")}</button>
      </div>
      <div class="ftr-m-body">${body}</div>
      <div class="ftr-m-foot">
        <span id="ftr-mp-status" style="color:${st.statusColor};">${escapeHtml(st.statusText || T("Çevrimdışı", "Offline"))}</span>
        <span style="color:#6e7681;">${escapeHtml(st.pilotName)}</span>
      </div>
    `;

    document.getElementById("ftr-m-close-btn").onclick = closeModal;
    box.querySelectorAll(".ftr-tab").forEach((t) => {
      t.onclick = () => {
        st.activeTab = t.getAttribute("data-tab");
        if (st.activeTab === "rooms") refreshLobby();
        renderModal();
      };
    });

    if (st.activeTab === "rooms") {
      renderRoomList();
      document.getElementById("ftr-refresh-rooms").onclick = refreshLobby;
      document.getElementById("ftr-quick-join").onclick = () => {
        const c = document.getElementById("ftr-quick-code").value;
        joinRoomByCode(c, "");
      };
    } else if (st.activeTab === "create") {
      document.getElementById("ftr-pilot-inp").onchange = (e) => {
        st.pilotName = e.target.value.trim() || st.pilotName;
        localStorage.setItem("ftr_pilot_name", st.pilotName);
      };
      document.getElementById("ftr-col-chk").onchange = (e) => {
        st.collisionEnabled = !!e.target.checked;
        localStorage.setItem("ftr_mp_col", st.collisionEnabled ? "1" : "0");
      };
      document.getElementById("ftr-create-go").onclick = () => {
        const pn = document.getElementById("ftr-pilot-inp").value.trim();
        if (pn) {
          st.pilotName = pn;
          localStorage.setItem("ftr_pilot_name", st.pilotName);
        }
        const rn = document.getElementById("ftr-rname-inp").value;
        const rp = document.getElementById("ftr-rpass-inp").value;
        createRoomWithOptions(rn, rp);
      };
    } else {
      refreshUI();
      document.getElementById("ftr-copy-code").onclick = () => {
        if (st.roomCode) navigator.clipboard.writeText(st.roomCode);
      };
      document.getElementById("ftr-leave-btn").onclick = () => discRoom(false);
    }
  }

  function isEscMenuVisible() {
    return Boolean(document.querySelector('dialog.hud-dialog[open]'));
  }

  setInterval(() => {
    ensureUI();
    const eb = document.getElementById("ftr-esc-online-btn");
    if (eb) eb.style.display = isEscMenuVisible() ? "inline-flex" : "none";
  }, 300);

  if (document.body) {
    ensureUI();
    setTimeout(initLobby, 800);
  } else {
    window.addEventListener("DOMContentLoaded", () => {
      ensureUI();
      setTimeout(initLobby, 800);
    });
  }

(function(){var st=document.createElement("style");st.textContent='#aircraft-dialog #ftr-esc-online-btn{position:static!important;width:100%!important;flex:1 1 0%!important;min-height:0!important;margin:0!important;padding:0 24px!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:12px!important;background:#121318!important;border:1px solid rgba(255,255,255,0.08)!important;border-radius:6px!important;color:#f1f5f9!important;font-size:17px!important;font-weight:600!important;cursor:pointer!important;box-shadow:none!important;transition:background 0.15s ease,border-color 0.15s ease!important}#aircraft-dialog #ftr-esc-online-btn:hover{background:#1b1d24!important;border-color:rgba(255,255,255,0.18)!important}#aircraft-dialog #ftr-esc-online-btn .dot{width:8px!important;height:8px!important;border-radius:50%!important;flex-shrink:0!important}body>#ftr-esc-online-btn{display:none!important}';document.head.appendChild(st);function hideTopRecord(){var els=document.querySelectorAll("button,div,span");for(var i=0;i<els.length;i++){var el=els[i];if(el.closest&&el.closest("#aircraft-dialog,#ftr-lobby-overlay"))continue;var t=(el.textContent||"").trim();if(t==="Record"||t==="Recordings"){el.style.setProperty("display","none","important");if(el.parentElement&&el.parentElement!==document.body&&(el.parentElement.textContent||"").trim().length<25&&el.parentElement.textContent.indexOf("Menu")===-1){el.parentElement.style.setProperty("display","none","important");}}}}function mount(){hideTopRecord();var d=document.getElementById("aircraft-dialog"),b=document.getElementById("ftr-esc-online-btn");if(!d||!b)return;if(b.parentElement&&d.contains(b))return;var bs=Array.from(d.querySelectorAll("button"));var t=bs.find(function(x){return /ayarlar|settings|uçuş kaydı/i.test(x.textContent||"");});if(t&&t.parentElement)t.parentElement.appendChild(b);else d.appendChild(b);}new MutationObserver(mount).observe(document.documentElement,{childList:true,subtree:true});setInterval(mount,400);})();
})();