// FlighTR Aeroacoustic Rotor DSP Engine (AudioWorkletProcessor + Pure ES Module Export)
// Synthesizes physically-grounded 3D RC helicopter acoustics at sample rate:
//   Output 0: body (torque-driven brushless motor, helical main gear, belt drive)
//   Output 1: main (phase-locked woody loading thump, BVI/dynamic-stall blade slap,
//                   blade-chopped turbulent air shear, 1P carbon vibration, optional real punch DNA)
//   Output 2: tail (tail-BPF chopped turbulent bark, main-rotor downwash wake modulation,
//                   asymmetric left/right pitch-reversal snap)

const TWO_PI = Math.PI * 2;
const clamp = (x, min, max) => (x < min ? min : x > max ? max : x);
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const softGuard = (x) => {
  const a = Math.abs(x);
  return a <= 0.80 ? x : Math.sign(x) * (0.80 + 0.18 * Math.tanh((a - 0.80) / 0.18));
};

/** Cytomic two-pole state-variable filter: unconditionally stable under rapid modulation. */
class Svf {
  constructor() {
    this.ic1 = 0;
    this.ic2 = 0;
    this.a1 = 0;
    this.a2 = 0;
    this.a3 = 0;
    this.k = 1;
  }
  reset() {
    this.ic1 = 0;
    this.ic2 = 0;
  }
  set(fc, q, sr) {
    const f = clamp(fc, 14, sr * 0.43);
    const g = Math.tan((Math.PI * f) / sr);
    this.k = 1 / Math.max(0.25, q);
    this.a1 = 1 / (1 + g * (g + this.k));
    this.a2 = g * this.a1;
    this.a3 = g * this.a2;
  }
  lp(x) {
    const v3 = x - this.ic2;
    const v1 = this.a1 * this.ic1 + this.a2 * v3;
    const v2 = this.ic2 + this.a2 * this.ic1 + this.a3 * v3;
    this.ic1 = 2 * v1 - this.ic1;
    this.ic2 = 2 * v2 - this.ic2;
    return v2;
  }
  bp(x) {
    const v3 = x - this.ic2;
    const v1 = this.a1 * this.ic1 + this.a2 * v3;
    const v2 = this.ic2 + this.a2 * this.ic1 + this.a3 * v3;
    this.ic1 = 2 * v1 - this.ic1;
    this.ic2 = 2 * v2 - this.ic2;
    return v1;
  }
  hp(x) {
    const v3 = x - this.ic2;
    const v1 = this.a1 * this.ic1 + this.a2 * v3;
    const v2 = this.ic2 + this.a2 * this.ic1 + this.a3 * v3;
    this.ic1 = 2 * v1 - this.ic1;
    this.ic2 = 2 * v2 - this.ic2;
    return x - this.k * v1 - v2;
  }
}

export const WORKLET_PARAMS = [
  { name: 'rpm', defaultValue: 0, minValue: 0, maxValue: 6000, automationRate: 'k-rate' },
  { name: 'collective', defaultValue: 0, minValue: -1, maxValue: 1, automationRate: 'k-rate' },
  { name: 'cyclicPitch', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'inflow', defaultValue: 0, minValue: -60, maxValue: 60, automationRate: 'k-rate' },
  { name: 'axialAir', defaultValue: 0, minValue: -120, maxValue: 120, automationRate: 'k-rate' },
  { name: 'inplaneAir', defaultValue: 0, minValue: 0, maxValue: 120, automationRate: 'k-rate' },
  { name: 'motorLoad', defaultValue: 0, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'gearLoad', defaultValue: 0, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'tailTravel', defaultValue: 0, minValue: -2, maxValue: 2, automationRate: 'k-rate' },
  { name: 'tailTrim', defaultValue: 0, minValue: -2, maxValue: 2, automationRate: 'k-rate' },
  { name: 'tailRatio', defaultValue: 5.6, minValue: 1, maxValue: 12, automationRate: 'k-rate' },
  { name: 'yawRate', defaultValue: 0, minValue: -40, maxValue: 40, automationRate: 'k-rate' },
  { name: 'separation', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'wakeTurbulence', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'choke', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'bladeScrape', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'bladeScrapeSteepness', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'tailScrape', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'tailDamage', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'mainFacing', defaultValue: 1, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'doppler', defaultValue: 1, minValue: 0.75, maxValue: 1.3, automationRate: 'k-rate' },
  { name: 'trainingPitch', defaultValue: 1, minValue: 0.7, maxValue: 1, automationRate: 'k-rate' },
  { name: 'rotorRadius', defaultValue: 0.785, minValue: 0.15, maxValue: 2, automationRate: 'k-rate' },
  { name: 'tailRadius', defaultValue: 0.141, minValue: 0.04, maxValue: 0.5, automationRate: 'k-rate' },
  { name: 'blades', defaultValue: 2, minValue: 2, maxValue: 6, automationRate: 'k-rate' },
  { name: 'swashSpeed', defaultValue: 0, minValue: 0, maxValue: 40, automationRate: 'k-rate' },
  // User profile controls
  { name: 'gainMotor', defaultValue: 0.87, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'gainGear', defaultValue: 0.65, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'gainBelt', defaultValue: 0.55, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'gainMain', defaultValue: 1.2, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'gainTail', defaultValue: 1.15, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'mainImpact', defaultValue: 0.88, minValue: 0, maxValue: 1.5, automationRate: 'k-rate' },
  { name: 'mainCrisp', defaultValue: 0.62, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'tailImpact', defaultValue: 1.00, minValue: 0, maxValue: 2, automationRate: 'k-rate' },
  { name: 'tailDynamic', defaultValue: 0.39, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'tailPitchShift', defaultValue: 0.6, minValue: -2, maxValue: 2, automationRate: 'k-rate' },
  { name: 'tailBurstPitch', defaultValue: -1.5, minValue: -4, maxValue: 12, automationRate: 'k-rate' },
  { name: 'tailDecay', defaultValue: 0.20, minValue: 0.1, maxValue: 2, automationRate: 'k-rate' },
  { name: 'mainTransients', defaultValue: 1, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'tailTransients', defaultValue: 1, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
  { name: 'tailVoiceMode', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
];

export const DEFAULT_DSP_TUNE = {
  // Main clarity & output EQ
  mainHpHz: 38,
  mainMudFreq: 330,
  mainMudQ: 0.88,
  mainMudCut: 0.38,
  mainAirLpHz: 5200,
  mainGateSharp: 1.0,
  mainOutGain: 1.28,
  // Main layer gains & filter trims
  mainLowGain: 0.90,
  mainLowGateDepth: 0.42,
  mainLowLpMul: 1.0,
  mainChestGain: 2.16,
  mainChestQ: 1.36,
  mainWoodGain: 1.0,
  mainSlapBodyGain: 1.26,
  mainSlapBarkGain: 1.0,
  mainSlapBarkFreqMul: 1.0,
  mainSlapCrackGain: 2.24,
  mainSlapCrackFreqMul: 1.23,
  mainPunchDnaGain: 1.0,
  mainAirWhooshGain: 1.0,
  mainAirSliceGain: 1.04,
  mainAirSliceFreqMul: 1.0,
  mainAirSliceQ: 1.04,
  mainAirTipGain: 1.04,
  mainAirTipFreqMul: 1.0,
  mainVibGain: 1.06,
  // Main transient envelopes & curves
  mainImpulseMs: 90,
  mainCrackMs: 38,
  mainBoomPow: 2.30,
  mainCrackPow: 1.70,
  mainDnaThreshold: 0.44,
  mainOverspeedGain: 1.0,
  // Tail layer gains & voicing
  tailToneGain: 0.20,
  tailThroatGain: 0.64,
  tailBodyGain: 1.84,
  tailMidGain: 1.38,
  tailSwishGain: 1.82,
  tailWarmLpMul: 1.36,
  tailAttackMs: 21.5,
  tailOutGain: 1.04,
  tailSnapPunchGain: 0.42,
  tailRightPiroGain: 1.40,
  tailLoadGritGain: 0.66,
  // Drivetrain trims
  motorToneGain: 1.0,
  motorFanGain: 1.0,
  gearWhineGain: 1.0,
  beltGain: 1.0,
};

export class RotorAeroDsp {
  constructor(sampleRate = 48000) {
    this.sr = sampleRate;
    this.rngState = 0x51a7c3d9;
    this.tune = { ...DEFAULT_DSP_TUNE };

    // Rotor shaft phases (0..1 per shaft revolution)
    this.mainRevPhase = 0;
    this.tailRevPhase = 0;
    this.prevMainSlot = 0;
    this.prevTailSlot = 0;

    // Per-blade-pass stochastic variations (organic real-world blade turbulence)
    this.mAmpJit = 1;
    this.mSlapJit = 1;
    this.mBladeIdx = 0;
    this.mPhaseJit = 0;
    this.mDropJit = 1;
    this.tAmpJit = 1;
    this.sTAmpJit = 1;
    this.tFreqJit = 1;
    this.breezePhase1 = 0;
    this.breezePhase2 = 0.37;

    // Drivetrain phases
    this.motPhase1 = 0;
    this.motPhaseGrowl = 0;
    this.motWander = 0;
    this.gearPhase = 0;

    // Main rotor filters
    this.mLowLp = new Svf();
    this.mDcHp = new Svf();
    this.mMudDip = new Svf();
    this.mAirCleanLp = new Svf();
    this.mChestRes = new Svf();
    this.mWoodRes = new Svf();
    this.mSubVib = new Svf();
    this.mSlapBody = new Svf();
    this.mSlapBark = new Svf();
    this.mSlapCrack = new Svf();
    this.mAirWhoosh = new Svf();
    this.mAirSlice = new Svf();
    this.mAirTip = new Svf();
    this.mHsiBody = new Svf();
    this.mHsiRoar = new Svf();
    this.tOverHowl = new Svf();
    this.mScrapeGrit = new Svf();
    this.mScrapeSizzle = new Svf();
    this.tScrapeBuzz = new Svf();
    this.skidThumpLp = new Svf();

    // Tail rotor filters (muscular phase-locked switch whip-punch + right-piro vortex roar + clean body)
    this.tFundLp = new Svf();
    this.tThroatRes = new Svf();
    this.tBarkBody = new Svf();
    this.tBarkMid = new Svf();
    this.tAirSwish = new Svf();
    this.tPunchRes = new Svf();
    this.tSnapRes = new Svf();
    this.tPiroRoar = new Svf();
    this.tPiroShear = new Svf();
    this.tWarmLp = new Svf();
    this.tRoughLp = new Svf();

    // Drivetrain filters
    this.motFan = new Svf();
    this.gearWhirr = new Svf();
    this.beltAir = new Svf();

    // Independent pink-noise filter states for main & tail (zero cross-correlation!)
    this.mp0 = 0; this.mp1 = 0; this.mp2 = 0;
    this.tp0 = 0; this.tp1 = 0; this.tp2 = 0;

    // Edge-triggered transient envelopes (fired ONLY via triggerMainStrike / triggerTailStrike!)
    this.mainImpulse = 0;
    this.mainCrack = 0;
    this.lastWakeBvi = 0;
    this.tailBark = 0;
    this.tailBarkTarget = 0;
    this.tailSnap = 0;
    this.tailSnapEnv = 0;
    this.tailPitchSweep = 0;
    this.tailDir = 1;
    this.tailPitchSag = 0;
    this.skidThumpEnv = 0;
    this.skidThumpPhase = 0;
    this.skidThumpFreq = 86;

    // Pre-allocated pool for cleaned real-recording main punch DNA (zero GC!)
    this.punchBuffer = null;
    this.punchVoices = [
      { active: false, pos: 0, rate: 1, gain: 0 },
      { active: false, pos: 0, rate: 1, gain: 0 },
      { active: false, pos: 0, rate: 1, gain: 0 },
      { active: false, pos: 0, rate: 1, gain: 0 },
    ];
    this.nextPunchVoice = 0;

    // Smoothed block state to prevent zipper clicks
    this.sRpm = 0;
    this.sMainWorldRpm = 0;
    this.sGainMotor = 0.87;
    this.sGainGear = 0.65;
    this.sGainBelt = 0.55;
    this.sGainMain = 1.2;
    this.sGainTail = 1.50;
  }

  nextNoise() {
    let x = this.rngState;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.rngState = x >>> 0;
    return (this.rngState / 4294967296) * 2 - 1;
  }

  pinkMain() {
    const w = this.nextNoise();
    this.mp0 = 0.99765 * this.mp0 + w * 0.099046;
    this.mp1 = 0.96300 * this.mp1 + w * 0.2965164;
    this.mp2 = 0.57000 * this.mp2 + w * 1.0526913;
    return (this.mp0 + this.mp1 + this.mp2 + w * 0.1848) * 0.23;
  }

  pinkTail() {
    const w = this.nextNoise();
    this.tp0 = 0.99765 * this.tp0 + w * 0.099046;
    this.tp1 = 0.96300 * this.tp1 + w * 0.2965164;
    this.tp2 = 0.57000 * this.tp2 + w * 1.0526913;
    return (this.tp0 + this.tp1 + this.tp2 + w * 0.1848) * 0.23;
  }

  setPunchBuffer(samples) {
    this.punchBuffer = samples && samples.length > 32 ? samples : null;
  }

  setTune(values) {
    if (!values || typeof values !== 'object') return;
    for (const key in values) {
      if (Object.prototype.hasOwnProperty.call(DEFAULT_DSP_TUNE, key)) {
        const v = values[key];
        if (typeof v === 'number' && Number.isFinite(v)) this.tune[key] = v;
      }
    }
  }

  resetTune() {
    this.tune = { ...DEFAULT_DSP_TUNE };
  }

  resetTransients() {
    this.mainImpulse = 0;
    this.mainCrack = 0;
    this.lastWakeBvi = 0;
    this.tailBark = 0;
    this.tailBarkTarget = 0;
    this.tailSnap = 0;
    this.tailSnapEnv = 0;
    this.tailPitchSweep = 0;
    this.tailPitchSag = 0;
    this.skidThumpEnv = 0;
    for (let i = 0; i < this.punchVoices.length; i++) this.punchVoices[i].active = false;
  }

  triggerSkidThump(strength) {
    const s = clamp(strength, 0, 1);
    if (s < 0.04) return;
    this.skidThumpEnv = Math.max(this.skidThumpEnv, 0.42 + 0.58 * s);
    this.skidThumpFreq = 72 + 44 * s;
    this.skidThumpPhase = 0;
  }

  resetAll() {
    this.resetTransients();
    this.mLowLp.reset();
    this.mDcHp.reset();
    this.mMudDip.reset();
    this.mAirCleanLp.reset();
    this.mChestRes.reset();
    this.mWoodRes.reset();
    this.mSubVib.reset();
    this.mSlapBody.reset();
    this.mSlapBark.reset();
    this.mSlapCrack.reset();
    this.mAirWhoosh.reset();
    this.mAirSlice.reset();
    this.mAirTip.reset();
    this.mHsiBody.reset();
    this.mHsiRoar.reset();
    this.tOverHowl.reset();
    this.mScrapeGrit.reset();
    this.mScrapeSizzle.reset();
    this.tScrapeBuzz.reset();
    this.skidThumpLp.reset();
    this.tFundLp.reset();
    this.tThroatRes.reset();
    this.tBarkBody.reset();
    this.tBarkMid.reset();
    this.tAirSwish.reset();
    this.tPunchRes.reset();
    this.tSnapRes.reset();
    this.tPiroRoar.reset();
    this.tPiroShear.reset();
    this.tWarmLp.reset();
    this.tRoughLp.reset();
    this.motFan.reset();
    this.gearWhirr.reset();
    this.beltAir.reset();
  }

  spawnPunchVoice(strength, rpm, doppler) {
    if (!this.punchBuffer) return;
    const v = this.punchVoices[this.nextPunchVoice];
    this.nextPunchVoice = (this.nextPunchVoice + 1) & 3;
    const rateJit = 1 + 0.03 * this.nextNoise();
    v.active = true;
    v.pos = 0;
    v.rate = clamp((rpm / 2000) * doppler * rateJit, 0.72, 1.38);
    v.gain = clamp(strength, 0.02, 1.35) * 0.95;
  }

  triggerMainStrike(severity, snap, rpm, doppler, smack) {
    const sev = clamp(severity, 0, 1.3);
    const snp = clamp(snap, 0, 1.2);
    if (sev < 0.04) return;
    const T = this.tune;
    // Two physically distinct blade-slap regimes:
    //  - Pure collective / low-cyclic Tic-Toc (smack ≈ 0): crisp, tight carbon air-slap & restrained wooden bite,
    //    WITHOUT heavy chest-rattling deep-stall boom or real-recording smack DNA.
    //  - Combined hard collective + cyclic slam/stop (smack → 1): full deep hollow chest boom + crisp crack + punch DNA!
    const smk = (typeof smack === 'number' && Number.isFinite(smack)) ? clamp(smack, 0, 1) : clamp(sev, 0, 1);
    const shaped = Math.pow(sev, clamp(T.mainCrackPow, 0.5, 3.0));
    const boomCurve = Math.pow(sev, clamp(T.mainBoomPow, 0.5, 3.0));
    const bviBoost = 1 + 0.42 * clamp(this.lastWakeBvi, 0, 1);
    const boomGate = 0.14 + 0.86 * Math.pow(smk, 1.15);
    const crackGate = 0.46 + 0.54 * Math.pow(smk, 0.85);
    const punch = clamp(shaped * crackGate * bviBoost, 0, 1.45);
    const boom = clamp(boomCurve * boomGate * bviBoost, 0, 1.45);
    this.mainImpulse = Math.max(this.mainImpulse, boom * 1.22);
    this.mainCrack = Math.max(this.mainCrack, punch * (0.65 + 0.55 * snp));
    const dnaThresh = clamp(T.mainDnaThreshold, 0.02, 0.92);
    const dnaDrive = Math.min(sev, smk);
    if (dnaDrive > dnaThresh) {
      const dnaFade = smoothstep(dnaThresh, Math.min(0.99, dnaThresh + 0.24), dnaDrive);
      this.spawnPunchVoice(clamp(boom * 0.95 * dnaFade, 0.02, 1.25), rpm, doppler);
    }
  }

  triggerTailStrike(strength, rising) {
    const s = clamp(strength, 0, 1.35);
    if (s < 0.025) return;
    // Authoritative, loaded Left & Right tail cuts:
    // Right kick (rising=true) bites deeper against CW torque with strong pitch-load sag;
    // Left kick (rising=false) snaps with equally fierce 2x/3x harmonic carbon vortex bark!
    const weighted = s * (rising ? 1.18 : 1.14);
    this.tailSnap = Math.max(this.tailSnap, weighted * 1.38);
    this.tailPitchSweep = Math.max(this.tailPitchSweep, weighted * 1.15);
    if (weighted >= this.tailBark * 0.35) {
      this.tailBarkTarget = Math.max(this.tailBarkTarget, weighted * 1.32);
      this.tailDir = rising ? 1 : -1;
      this.tailPitchSag = Math.max(this.tailPitchSag, weighted * (rising ? 1.10 : 0.62));
    }
  }

  /**
   * Process one audio block into separate spatial bus buffers (bodyOut, mainOut, tailOut).
   * All parameters passed as plain numeric values in `p`.
   */
  processBlock(p, bodyOut, mainOut, tailOut, count) {
    const sr = this.sr;
    const dt = 1 / sr;
    const blockDt = count * dt;

    const targetRpm = Math.max(0, p.rpm);
    const yawRate = clamp(p.yawRate || 0, -30, 30);
    // Rotating reference frame physics:
    // Governor holds body-relative shaft RPM (targetRpm) for motor, gear, belt, and tail rotor,
    // while the CW main rotor cuts inertial world air at Omega_world = Omega_shaft + yawRate_CW!
    // Right Piro (yawRate > 0) speeds up main blades in world air (+pitch & +radiation);
    // Left Piro (yawRate < 0) slows main blades in world air (-pitch & -radiation).
    const targetMainWorldRpm = targetRpm > 15 ? Math.max(15, targetRpm + yawRate * (30 / Math.PI)) : targetRpm;
    const rpmStep = (targetRpm - this.sRpm) / count;
    const mainWorldRpmStep = (targetMainWorldRpm - this.sMainWorldRpm) / count;
    const gMotStep = (p.gainMotor - this.sGainMotor) / count;
    const gGearStep = (p.gainGear - this.sGainGear) / count;
    const gBeltStep = (p.gainBelt - this.sGainBelt) / count;
    const gMainStep = (p.gainMain - this.sGainMain) / count;
    const gTailStep = (p.gainTail - this.sGainTail) / count;

    if (targetRpm < 1 && this.sRpm < 1 && this.skidThumpEnv <= 1e-4) {
      this.sRpm = 0;
      this.sMainWorldRpm = 0;
      for (let i = 0; i < count; i++) {
        if (bodyOut) bodyOut[i] = 0;
        if (mainOut) mainOut[i] = 0;
        if (tailOut) tailOut[i] = 0;
      }
      return;
    }

    const rpm = Math.max(1, targetRpm);
    const mainWorldRpm = Math.max(1, targetMainWorldRpm);
    const shaftRev = rpm / 60;
    const mainWorldRev = mainWorldRpm / 60;
    const speed = clamp(mainWorldRpm / 2100, 0, 1.6);
    const shaftSpeed = clamp(rpm / 2100, 0, 1.5);
    const choke = clamp(p.choke, 0, 1);
    const bog = 1 - 0.055 * choke;
    const doppler = clamp(p.doppler, 0.75, 1.3);
    // Independent acoustic pitch multiplier: physical RPM and radiation loads stay intact.
    const trainingPitch = Number.isFinite(p.trainingPitch) ? clamp(p.trainingPitch, 0.7, 1) : 1;
    const blades = Math.max(2, Math.round(p.blades || 2));
    const shaftRevHz = shaftRev * doppler * bog * trainingPitch;
    const mainRevHz = mainWorldRev * doppler * bog * trainingPitch;
    const mainBpf = blades * mainRevHz;

    // --- 1. MAIN ROTOR PHYSICAL AEROACOUSTICS ---
    const radius = clamp(p.rotorRadius || 0.785, 0.2, 1.8);
    const tailRadius = clamp(p.tailRadius || 0.141, 0.04, 0.45);
    const radiusRatio = clamp(radius / 0.785, 0.35, 1.6);
    const tailRadiusRatio = clamp(tailRadius / 0.141, 0.35, 1.6);
    // Physical rotor size & transonic advancing-tip Mach acoustics (strictly 1.0 / 0.0 at 700-class 2100 RPM hover)
    const sizeRadiation = Math.pow(radiusRatio, 0.42);
    const chestSizeScale = Math.pow(radiusRatio, 0.55);
    const airBrightShift = Math.pow(radiusRatio, -0.22);
    const driveSizeScale = Math.pow(radiusRatio, 0.35);
    const rotTipSpeed = (mainWorldRpm * Math.PI / 30) * radius;
    const advTipSpeed = rotTipSpeed + Math.max(0, p.inplaneAir || 0) + 0.35 * Math.abs(p.axialAir || 0);
    const advMach = advTipSpeed / 343;
    const tipSpeed75 = Math.max(rotTipSpeed * 0.75, 25);
    const inflowAngle = Math.atan2(p.axialAir + p.inflow, tipSpeed75);
    const steadyAlpha = p.collective - inflowAngle;
    const peakAlpha = Math.abs(steadyAlpha) + p.cyclicPitch * 0.65;

    // Opposing flow deepens edge-triggered reversals/flares and adds gentle continuous wake roughness,
    // NEVER re-triggering discrete pops continuously during steady flight or descents.
    const wakeOppose = Math.max(0, -Math.sign(p.collective) * (p.axialAir + p.inflow));
    const wakeBvi = clamp((wakeOppose / 9.5) * smoothstep(0.070, 0.192, Math.abs(p.collective)), 0, 1.2);
    this.lastWakeBvi = wakeBvi;

    const alphaLoad = smoothstep(0.026, 0.270, peakAlpha);
    const cyclicLoad = smoothstep(0.088, 0.215, p.cyclicPitch);
    const inplaneLoad = smoothstep(8, 28, p.inplaneAir);
    const highSpeedLoad = smoothstep(16, 32, p.inplaneAir);
    const swashSpeed = smoothstep(0.9, 10.5, p.swashSpeed || 0);
    const sep = clamp(p.separation, 0, 1);
    const dirty = clamp(p.wakeTurbulence, 0, 1);
    const mainTransOn = p.mainTransients > 0.5 ? 1 : 0;
    const mainImpactScale = clamp(p.mainImpact, 0, 1.5) * mainTransOn;
    const crisp = clamp(p.mainCrisp, 0, 1);

    // Continuous heavy-load blade roar (rich, muscular air chop & carbon vibration — NEVER nonstop booming!)
    const heavyLoad = clamp(
      smoothstep(0.185, 0.350, peakAlpha) * 0.55 +
      smoothstep(0.140, 0.215, p.cyclicPitch) * (0.20 + 0.35 * alphaLoad) +
      highSpeedLoad * 0.35 +
      sep * 0.32 +
      choke * 0.45 +
      wakeBvi * 0.20 +
      dirty * 0.14,
      0, 0.90
    );

    // Decay edge-triggered discrete envelopes: tight chest thump (58ms) + crisp air-crack (38ms) stay cleanly separated!
    const T = this.tune;
    const hsiRaw = smoothstep(0.57, 0.73, advMach);
    const gOver = clamp(T.mainOverspeedGain, 0, 2.5);
    const hsiLoad = Math.pow(hsiRaw, 1.35) * gOver;
    const hsiPeak = Math.pow(hsiRaw, 2.35) * gOver;
    const tailAdvTip = (rpm * p.tailRatio * Math.PI / 30) * tailRadius + 0.55 * Math.max(0, p.inplaneAir || 0);
    const tailOverRaw = smoothstep(0.57, 0.73, tailAdvTip / 343);
    const tailOverDriver = Math.max(hsiRaw, tailOverRaw);
    const tailOverLoad = Math.pow(tailOverDriver, 1.35) * gOver;
    const tailOverPeak = Math.pow(tailOverDriver, 2.40) * gOver;
    this.mainImpulse *= Math.exp(-blockDt / clamp(T.mainImpulseMs * 0.001, 0.015, 0.25));
    this.mainCrack *= Math.exp(-blockDt / clamp(T.mainCrackMs * 0.001, 0.010, 0.18));
    if (!mainTransOn) {
      this.mainImpulse = 0;
      this.mainCrack = 0;
    }

    // --- 2. TAIL ROTOR PHYSICAL AEROACOUSTICS (GROUND-TRUTH RAW700 TAIL-BPF PULSE + PIRO LOADING) ---
    const tailTravel = clamp(p.tailTravel, -1.3, 1.3);
    const tailExcess = tailTravel - p.tailTrim;
    const tailLoadAbs = clamp(Math.abs(tailTravel), 0, 1.15);
    const tailExcessAbs = clamp(Math.abs(tailExcess), 0, 1.2);
    const tailTransOn = p.tailTransients > 0.5 ? 1 : 0;
    const tailImpactScale = clamp(p.tailImpact, 0, 2) * tailTransOn;
    // Ground friction releases on clearance, but damaged blades keep their rough voice
    // until aircraft reset. Both controls are smoothed by the engine; saved tuning is unchanged.
    const tailScrape = clamp(p.tailScrape || 0, 0, 1);
    const tailDamage = clamp(p.tailDamage || 0, 0, 1);
    const tailMorph = Math.max(tailScrape, tailDamage);
    const tailDyn = (1 - tailMorph) * clamp(p.tailDynamic, 0, 1) + tailMorph * 0.80;
    // Audible damage cue at the actual tail blade-pass frequency, independent of useful
    // aerodynamic thrust. A failed tail must not become quiet just because tailTravel is zero.
    const damagedTone = .60 * tailDamage ** 2;

    // Physical Right-Piro vs Left-Piro aerodynamic state (CW main rotor):
    // In real RAW700 recordings, Right Piro's big loudness/pitch jump comes primarily from inertial main-rotor
    // speed-up (Omega_world = Omega_shaft + yawRate) plus a clean, taut loaded tail-blade pressure body,
    // while Left Piro unloads the tail cleanly (quieter tail) and slows the main rotor in world air.
    const gTSnapPunch = clamp(T.tailSnapPunchGain, 0, 3.0);
    const gTRightPiro = clamp(T.tailRightPiroGain, 0, 3.5);
    const gTLoadGrit = (1 - tailMorph) * clamp(T.tailLoadGritGain, 0, 3.0) + tailMorph * 1.8;
    const rightPiroRaw = smoothstep(1.0, 9.0, yawRate);
    const leftPiroRaw = smoothstep(1.2, 9.0, -yawRate);
    const rightPiroLoad = rightPiroRaw * (0.75 + 0.35 * alphaLoad + 0.20 * heavyLoad) * (0.35 + 0.65 * tailDyn) * gTRightPiro;
    const tailUnloadDip = 1 - 0.45 * leftPiroRaw * (0.35 + 0.65 * tailDyn);

    // Ground-truth RAW700 tail switch envelope: snappy ~7ms bite rise + ~55ms taut loaded tail-BPF pressure pulse!
    const tailDecayTau = clamp(p.tailDecay * 0.58, 0.052, 0.95);
    const tailAttackSec = clamp(T.tailAttackMs * 0.001, 0.0015, 0.040);
    if (!tailTransOn) {
      this.tailBark = 0;
      this.tailBarkTarget = 0;
      this.tailSnap = 0;
      this.tailSnapEnv = 0;
      this.tailPitchSweep = 0;
      this.tailPitchSag = 0;
    } else {
      if (this.tailBarkTarget > this.tailBark) {
        this.tailBark += (this.tailBarkTarget - this.tailBark) * (1 - Math.exp(-blockDt / tailAttackSec));
      } else {
        this.tailBark *= Math.exp(-blockDt / tailDecayTau);
      }
      // Crisp 7 ms attack into ~54 ms pressurized loaded tail-BPF decay -> fierce, unmistakable RAW700 switch bite!
      if (this.tailSnap > this.tailSnapEnv) {
        this.tailSnapEnv += (this.tailSnap - this.tailSnapEnv) * (1 - Math.exp(-blockDt / 0.007));
      } else {
        this.tailSnapEnv *= Math.exp(-blockDt / 0.054);
      }
      this.tailSnap *= Math.exp(-blockDt / 0.022);
      this.tailPitchSweep *= Math.exp(-blockDt / 0.055);
    }
    this.tailBarkTarget *= Math.exp(-blockDt / 0.028);
    this.tailPitchSag *= Math.exp(-blockDt / Math.max(0.070, tailDecayTau * 0.90));

    const tailSteadyLoad = clamp(smoothstep(0.12, 0.82, tailExcessAbs) * tailDyn, 0, 1.25);
    // Continuous aerodynamic tail blade loading (anti-torque pitch spikes, yaw acceleration, Right Piro)
    const tailBladeLoad = clamp(
      smoothstep(0.12, 0.72, tailLoadAbs) * 0.60 +
      smoothstep(0.08, 0.62, tailExcessAbs) * 0.85 +
      0.42 * rightPiroRaw,
      0, 1.40
    ) * (0.40 + 0.60 * tailDyn);
    // Real RAW700 switches dip tail BPF (~ -1.1 st Right, -0.5 st Left) as tail blades bite hard into reversed wake!
    const loadSagSemi = -(this.tailDir > 0 ? 1.15 : 0.48) * this.tailPitchSag;
    const tailPitchShift = Math.pow(2, (p.tailPitchShift * 0.45 * clamp(tailExcess, -1, 1) * tailDyn + 0.28 * rightPiroLoad + loadSagSemi) / 12);
    const tailBurstShift = Math.pow(2, clamp(p.tailBurstPitch, -4, 12) / 12);
    // Tail rotor is mechanically geared to the body-relative shaft speed (shaftRevHz), NOT main world speed!
    const tailBpf = 2 * p.tailRatio * shaftRevHz * tailPitchShift;
    const voiceSnapBias = p.tailVoiceMode > 0.5 ? 1.15 : 1.0;

    // --- 3. DRIVETRAIN ---
    const motorLoad = clamp(p.motorLoad, 0, 1.4);
    const gearLoad = clamp(p.gearLoad, 0, 1.4);

    // --- 4. FILTER UPDATES (ONCE PER 128-SAMPLE BLOCK) ---
    const faceNorm = clamp((p.mainFacing - 0.55) / 0.45, 0, 1);
    const crispTilt = 0.78 + 0.46 * crisp;
    const effImpulse = this.mainImpulse * mainImpactScale;
    const effCrack = this.mainCrack * mainImpactScale * crispTilt;
    const effTailBark = this.tailBark * tailImpactScale;
    const effTailSnap = this.tailSnapEnv * Math.min(1.65, tailImpactScale * 0.85) * gTSnapPunch;
    const tailStrain = clamp(tailBladeLoad + 1.05 * effTailSnap + 0.65 * effTailBark, 0, 2.2);

    const lowLpMul = clamp(T.mainLowLpMul, 0.5, 2.0);
    const barkFreqMul = clamp(T.mainSlapBarkFreqMul, 0.5, 1.8);
    const crackFreqMul = clamp(T.mainSlapCrackFreqMul, 0.5, 1.8);
    const sliceFreqMul = clamp(T.mainAirSliceFreqMul, 0.5, 1.8);
    const tipFreqMul = clamp(T.mainAirTipFreqMul, 0.5, 1.8);
    const tailLpMul = clamp(T.tailWarmLpMul, 0.5, 1.8);

    this.mLowLp.set(clamp(mainBpf * (2.42 + 0.80 * heavyLoad + 1.22 * effImpulse + 1.65 * hsiLoad + 0.35 * faceNorm) * lowLpMul, 65, 720), 0.78, sr);
    this.mDcHp.set(clamp(T.mainHpHz, 16, 140), 0.707, sr);
    this.mMudDip.set(clamp(T.mainMudFreq, 140, 700), clamp(T.mainMudQ, 0.4, 2.5), sr);
    this.mAirCleanLp.set(clamp(T.mainAirLpHz, 2200, 16000), 0.62, sr);
    this.mChestRes.set(clamp(mainBpf * (1.96 + 0.12 * effCrack), 65, 260), clamp(T.mainChestQ, 0.5, 3.0), sr);
    this.mWoodRes.set(clamp(mainBpf * (4.45 + 0.45 * effCrack) * (0.90 + 0.20 * crisp), 185, 580), 1.22, sr);
    this.mSubVib.set(clamp(mainRevHz * 1.20, 28, 76), 1.42, sr);

    this.mSlapBody.set(clamp((260 + 170 * heavyLoad + 200 * effImpulse + 65 * faceNorm) * (0.90 + 0.20 * crisp), 165, 540), 1.12, sr);
    this.mSlapBark.set(clamp((1060 + 680 * heavyLoad + 760 * effImpulse + 600 * effCrack + 260 * sep) * crispTilt * barkFreqMul, 420, 4800), 1.02, sr);
    this.mSlapCrack.set(clamp((2150 + 1220 * effCrack + 440 * speed) * crispTilt * crackFreqMul, 900, 7200), 1.02, sr);
    this.mAirWhoosh.set(clamp((560 + 480 * speed + 380 * alphaLoad + 240 * inplaneLoad) * airBrightShift, 300, 1750), 1.12, sr);
    this.mAirSlice.set(clamp((1350 + 940 * speed + 650 * alphaLoad + 550 * swashSpeed) * crispTilt * sliceFreqMul * airBrightShift, 550, 5800), clamp(T.mainAirSliceQ, 0.5, 2.4), sr);
    this.mAirTip.set(clamp((2650 + 1400 * speed + 680 * alphaLoad) * crispTilt * tipFreqMul * airBrightShift, 1100, 8600), 1.10, sr);
    this.mHsiBody.set(clamp(mainBpf * (2.4 + 2.4 * hsiRaw), 150, 520), 0.78, sr);
    this.mHsiRoar.set(clamp((280 + 420 * hsiRaw + 120 * speed) * airBrightShift, 220, 960), 0.62, sr);
    this.tOverHowl.set(clamp(tailBpf * (1.20 + 2.75 * Math.pow(tailOverDriver, 1.60)), 420, 3200), 1.25, sr);
    const scrape = clamp(p.bladeScrape || 0, 0, 1);
    const scrapeSteep = clamp(p.bladeScrapeSteepness || 0, 0, 1);
    this.mScrapeGrit.set(clamp(1850 + 1350 * scrape + 700 * scrapeSteep + 350 * speed, 1200, 4400), 0.78, sr);
    this.mScrapeSizzle.set(clamp(4100 + 1800 * scrapeSteep + 900 * scrape, 2800, 7200), 0.75, sr);
    this.tScrapeBuzz.set(clamp(2800 + 1800 * tailScrape + 500 * speed, 1800, 5800), 0.80, sr);
    this.skidThumpLp.set(220, 0.85, sr);
    const thumpDecay = Math.exp(-dt / 0.052);

    // Tail: calibrated to real RAW700 flight audio — relaxed light hover transitioning into heavy,
    // strained 1x+2x+3x tail-BPF pressure & fierce 1.0-3.8 kHz carbon vortex bark on load & switches!
    this.tFundLp.set(clamp(tailBpf * (2.20 + 0.95 * Math.min(1.6, tailStrain) + 0.25 * rightPiroLoad), 240, 1950), 0.74, sr);
    const burstMild = Math.pow(tailBurstShift, 0.30);
    const burstMid = Math.pow(tailBurstShift, 0.42);
    const throatBase = this.tailDir > 0
      ? tailBpf * (1.18 + 0.20 * this.tailBark + 0.14 * tailBladeLoad)
      : tailBpf * (1.40 + 0.24 * this.tailBark + 0.16 * tailBladeLoad);
    this.tThroatRes.set(clamp(throatBase * burstMild * voiceSnapBias, 280, 1250), 0.82, sr);
    this.tBarkBody.set(clamp((this.tailDir > 0 ? (420 + 180 * this.tailBark + 110 * tailBladeLoad) : (520 + 210 * this.tailBark + 120 * tailBladeLoad)) * burstMild, 280, 1150), 0.76, sr);
    this.tBarkMid.set(clamp((this.tailDir > 0 ? (1120 + 520 * this.tailBark + 280 * tailBladeLoad) : (1360 + 580 * this.tailBark + 300 * tailBladeLoad)) * burstMid * voiceSnapBias, 800, 2800), 0.78, sr);
    this.tAirSwish.set(clamp(2100 + 850 * shaftSpeed + 580 * tailLoadAbs + 500 * this.tailSnapEnv, 1200, 4200), 0.72, sr);
    // Dedicated RAW700 tail-BPF switch resonator + aggressive loaded carbon-vortex bark resonator
    this.tPunchRes.set(clamp(tailBpf * (1.06 + 0.10 * (this.tailDir < 0 ? 1 : 0)), 260, 660), 0.90, sr);
    this.tSnapRes.set(clamp(tailBpf * (2.65 + 0.55 * (this.tailDir < 0 ? 1 : 0) + 0.35 * this.tailSnapEnv) * burstMild * voiceSnapBias, 900, 3100), 0.80, sr);
    // Loaded Right-Piro tail presence (rich 1x/2x/3x harmonic bite + warm turbulent air wash)
    this.tPiroRoar.set(clamp(tailBpf * 2.55, 560, 1380), 0.70, sr);
    this.tPiroShear.set(clamp(560 + 360 * rightPiroLoad + 180 * shaftSpeed, 360, 1450), 0.68, sr);
    // Open upper air cleanly on switches & heavy load (RAW700 Bark 1-2.2k + Crisp 2.2-4.5k!) while keeping hover silky
    this.tWarmLp.set(clamp((2650 + 480 * shaftSpeed + 1500 * Math.min(1.4, this.tailSnapEnv + 0.55 * this.tailBark + 0.45 * tailBladeLoad)) * voiceSnapBias * tailLpMul, 1500, 5800), 0.64, sr);
    this.tRoughLp.set(20, 0.7, sr);

    this.motFan.set(clamp(580 + 720 * shaftSpeed + 300 * motorLoad, 220, 2500), 0.85, sr);
    this.gearWhirr.set(clamp(shaftRevHz * 110, 450, 5600), 4.0, sr);
    this.beltAir.set(clamp(780 + 850 * shaftSpeed, 260, 2700), 0.85, sr);

    // Realistic subtle blade-to-blade tracking/turbulence variance (3%-12%); symmetric 2-blade cyclic
    // loads BOTH blades 180 deg apart at 2P instead of artificially skipping every second blade at 1P.
    const asymAmt = clamp(0.03 + 0.04 * cyclicLoad + 0.03 * inplaneLoad + 0.04 * sep, 0, 0.12);
    const chopSharpness = 2.4 + 3.4 * alphaLoad + 2.4 * heavyLoad + 1.4 * cyclicLoad + 8.5 * Math.min(1, effImpulse + 0.45 * effCrack);
    const tailChopSharp = 1.35 + 0.75 * tailSteadyLoad + 1.55 * Math.min(1, this.tailBark + 0.5 * this.tailSnap);

    const lowGateDepth = clamp(T.mainLowGateDepth, 0, 0.90);
    const lowGateBase = 1 - lowGateDepth;
    const gateSharp = clamp(T.mainGateSharp, 0.4, 2.2);
    const useFastGate = Math.abs(gateSharp - 1.0) < 1e-4;
    const whooshFloor = useFastGate ? 0.05 : clamp(0.05 / gateSharp, 0.01, 0.25);
    const sliceFloor = useFastGate ? 0.03 : clamp(0.03 / gateSharp, 0.005, 0.20);
    const mudCutGain = clamp(T.mainMudCut, 0, 0.85);
    const mOutGain = clamp(T.mainOutGain, 0.2, 2.5);
    const tOutGain = clamp(T.tailOutGain, 0.2, 2.5);
    const gMLow = clamp(T.mainLowGain, 0, 2.5);
    const gMChest = clamp(T.mainChestGain, 0, 2.5);
    const gMWood = clamp(T.mainWoodGain, 0, 2.5);
    const gMSlapBody = clamp(T.mainSlapBodyGain, 0, 2.5);
    const gMSlapBark = clamp(T.mainSlapBarkGain, 0, 3.0);
    const gMSlapCrack = clamp(T.mainSlapCrackGain, 0, 3.0);
    const gMAirWhoosh = clamp(T.mainAirWhooshGain, 0, 2.5);
    const gMAirSlice = clamp(T.mainAirSliceGain, 0, 3.0);
    const gMAirTip = clamp(T.mainAirTipGain, 0, 3.0);
    const gMVib = clamp(T.mainVibGain, 0, 2.5);
    const gMDna = clamp(T.mainPunchDnaGain, 0, 2.5);
    const gTTone = (1 - tailMorph) * clamp(T.tailToneGain, 0, 2.5) + tailMorph * 1.3;
    const gTThroat = clamp(T.tailThroatGain, 0, 2.5);
    const gTBody = clamp(T.tailBodyGain, 0, 2.5);
    const gTMid = clamp(T.tailMidGain, 0, 2.5);
    const gTSwish = clamp(T.tailSwishGain, 0, 2.5);
    const gMotTone = clamp(T.motorToneGain, 0, 2.5);
    const gMotFan = clamp(T.motorFanGain, 0, 2.5);
    const gGearWhine = clamp(T.gearWhineGain, 0, 2.5);
    const gBelt = clamp(T.beltGain, 0, 2.5);

    // --- 5. SAMPLE LOOP ---
    for (let i = 0; i < count; i++) {
      this.sRpm += rpmStep;
      this.sMainWorldRpm += mainWorldRpmStep;
      this.sGainMotor += gMotStep;
      this.sGainGear += gGearStep;
      this.sGainBelt += gBeltStep;
      this.sGainMain += gMainStep;
      this.sGainTail += gTailStep;

      // Smooth fade near 0 RPM -> click-free cold spool-up & coast-down stop!
      const curRpm = Math.max(0, this.sRpm);
      const curMainWorldRpm = Math.max(0, this.sMainWorldRpm);
      const lowRpmFade = smoothstep(15, 180, curRpm);
      const rpmScale = Math.pow(curRpm / 2100, 1.35) * lowRpmFade;
      // Physical tip-speed & rotor-radius scaling anchored at exact 1.000 for 700-class (R=0.785m, tR=0.141m, 2100 RPM).
      // Smaller 380-class helis spin faster RPM yet have lower tip speed and smaller disc area -> authentically quieter/lighter.
      // In fast Right Piro, mainWorldRpm rises -> louder, higher, fiercer main rotor; in Left Piro -> deeper & softer!
      const worldRatio = curRpm > 80 ? clamp(curMainWorldRpm / curRpm, 0.72, 1.35) : 1;
      const tipSpeedRatio = ((curMainWorldRpm * Math.PI / 30) * radius) / 172.630516;
      const mainRpmScale = Math.pow(tipSpeedRatio, 1.45) * sizeRadiation * Math.pow(worldRatio, 2.35) * lowRpmFade;
      const tailTipRatio = (curRpm / 2100) * tailRadiusRatio;
      const tailRpmScale = Math.pow(tailTipRatio, 1.35) * Math.pow(tailRadiusRatio, 0.20) * lowRpmFade;
      if (rpmScale <= 1e-6) {
        let thump = 0;
        if (this.skidThumpEnv > 1e-4) {
          this.skidThumpPhase += this.skidThumpFreq * dt;
          if (this.skidThumpPhase >= 1) this.skidThumpPhase -= 1;
          thump = (Math.sin(TWO_PI * this.skidThumpPhase) * 0.65 + this.skidThumpLp.lp(this.nextNoise()) * 0.55) * this.skidThumpEnv * 0.55;
          this.skidThumpEnv *= thumpDecay;
        }
        if (bodyOut) bodyOut[i] = softGuard(thump);
        if (mainOut) mainOut[i] = 0;
        if (tailOut) tailOut[i] = 0;
        continue;
      }

      // Subtle slow outdoor breeze drift so hover breathes organically
      this.breezePhase1 += 0.43 * dt; if (this.breezePhase1 >= 1) this.breezePhase1 -= 1;
      this.breezePhase2 += 1.17 * dt; if (this.breezePhase2 >= 1) this.breezePhase2 -= 1;
      const breeze = 1 + 0.065 * Math.sin(TWO_PI * this.breezePhase1) + 0.035 * Math.sin(TWO_PI * this.breezePhase2);

      // ================================================================
      // A. MAIN ROTOR
      // ================================================================
      this.mainRevPhase += mainRevHz * dt;
      if (this.mainRevPhase >= 1) this.mainRevPhase -= 1;
      const mSlot = Math.floor(this.mainRevPhase * blades);
      if (mSlot !== this.prevMainSlot) {
        this.prevMainSlot = mSlot;
        this.mBladeIdx = mSlot & 1;
        const jit = 0.09 + 0.20 * heavyLoad + 0.26 * Math.min(1, effImpulse) + 0.25 * sep + 0.16 * dirty;
        this.mAmpJit = 1 + jit * this.nextNoise();
        this.mSlapJit = 1 + (0.14 + 0.30 * Math.min(1, effImpulse)) * this.nextNoise();
        this.mPhaseJit = (0.014 + 0.036 * (dirty + sep + Math.min(1, effImpulse) * 0.5)) * this.nextNoise();
        this.mDropJit = 1 - (0.32 * sep + 0.28 * choke) * (0.5 + 0.5 * this.nextNoise());
      }
      const mBladePhase = (this.mainRevPhase * blades) % 1;
      const th = TWO_PI * (mBladePhase + this.mPhaseJit);
      const revTh = TWO_PI * this.mainRevPhase;
      const bladeAsym = this.mBladeIdx === 0 ? (1 + asymAmt) : (1 - asymAmt * 0.68);

      const c = 0.5 + 0.5 * Math.cos(th - 1.2);
      const c2 = 0.5 + 0.5 * Math.cos(2 * th - 2.2);
      const cSq = c * c;
      const c4 = cSq * cSq;
      const c8 = c4 * c4;
      const c16 = c8 * c8;
      const lowGate = lowGateBase + lowGateDepth * cSq;
      const whooshGate = useFastGate ? (0.05 + 0.95 * c4) : (whooshFloor + (1 - whooshFloor) * Math.pow(c, 4 * gateSharp));
      const sliceGate = useFastGate ? (0.03 + 0.97 * (c4 * c)) : (sliceFloor + (1 - sliceFloor) * Math.pow(c, 5 * gateSharp));
      const slapGate = Math.pow(c, chopSharpness) * 0.94 + Math.pow(c2, 5.5) * 0.22 * Math.min(1, effImpulse);

      const pnM = this.pinkMain();
      const wnM = this.nextNoise();

      // 1. Tight, Pulse-Shaped Low-Harmonic Pressure Wave (clean fundamental punch without continuous drone)
      const h1Amp = 0.14 + 0.18 * alphaLoad + 0.15 * heavyLoad + 0.38 * effImpulse;
      const h2Amp = 0.15 + 0.26 * alphaLoad + 0.24 * heavyLoad + 0.78 * effImpulse;
      const h3Amp = 0.02 + 0.05 * alphaLoad + 0.07 * heavyLoad + 0.22 * effImpulse;
      const h4Amp = 0.01 + 0.03 * alphaLoad + 0.04 * heavyLoad + 0.18 * effImpulse;
      const lowWave = (
        h1Amp * Math.sin(th) +
        h2Amp * Math.sin(2 * th - 0.55) +
        h3Amp * Math.sin(3 * th - 1.10) +
        h4Amp * Math.sin(4 * th - 1.55)
      ) * lowGate * bladeAsym * this.mAmpJit * this.mDropJit * breeze;
      const mWoodyLow = this.mLowLp.lp(lowWave);

      // 2. Tight Hollow Chest-Thump + Clean Slap Cavity (lean 300Hz so slaps stay dry & articulate)
      const c2Sq = c2 * c2;
      const c2_10 = c2Sq * c2Sq * c2Sq * c2Sq * c2Sq;
      const sharpPulse = (c16 - 0.12) + 0.36 * (c2_10 - 0.16);
      const chestExcite = sharpPulse * (0.68 + 0.44 * pnM) * bladeAsym * this.mSlapJit * this.mDropJit;
      const chestPunch = this.mChestRes.bp(chestExcite) * (0.06 * sep + 2.25 * effImpulse + 0.12 * hsiLoad) * chestSizeScale;
      const woodPop = this.mWoodRes.bp(chestExcite) * (0.05 * sep + 1.32 * effImpulse + 0.58 * effCrack + 0.08 * hsiLoad) * chestSizeScale;

      // 2b. Warm Low-Mid Main-Rotor Overspeed Foundation (zero competing high tone -> fuses cleanly with single soaring voice!)
      let hsiShock = 0;
      let hsiRoar = 0;
      if (hsiLoad > 1e-4) {
        const peakAmt = Math.min(1.4, hsiPeak);
        const mHarm = (
          0.56 * Math.sin(th) +
          0.44 * Math.sin(2 * th - 0.45) +
          (0.20 + 0.14 * peakAmt) * Math.sin(3 * th - 0.90) +
          (0.08 + 0.12 * peakAmt) * Math.sin(4 * th - 1.35)
        ) * (0.64 + 0.36 * c) * breeze;
        hsiShock = this.mHsiBody.lp(Math.tanh(mHarm * (1.02 + 0.38 * peakAmt))) * hsiLoad * chestSizeScale;
        hsiRoar = this.mHsiRoar.bp(pnM * 0.80 + wnM * 0.20) * (0.68 + 0.32 * c) * hsiLoad * breeze;
      }

      // 3. Crystal-Clean Carbon-Blade Air-Slicing & Slap Articulation (tight Q, dark inter-blade gaps, zero fizz)
      const slapNoise = pnM * 0.45 + wnM * 0.55;
      const airWhoosh = this.mAirWhoosh.bp(pnM * 0.48 + wnM * 0.52) * (0.44 + 0.65 * alphaLoad + 0.45 * heavyLoad + 0.56 * inplaneLoad + 0.28 * hsiLoad) * whooshGate * bladeAsym * breeze;
      const airSlice = this.mAirSlice.bp(pnM * 0.38 + wnM * 0.62) * (0.50 + 0.76 * alphaLoad + 0.52 * heavyLoad + 0.32 * cyclicLoad + 0.68 * swashSpeed + 0.50 * inplaneLoad + 0.32 * hsiLoad) * sliceGate * bladeAsym * breeze;
      const airTip = this.mAirTip.bp(wnM) * (0.24 + 0.34 * alphaLoad + 0.18 * cyclicLoad + 0.28 * swashSpeed + 0.34 * inplaneLoad + 0.22 * hsiLoad) * sliceGate * breeze;
      const slapBody = this.mSlapBody.bp(slapNoise) * (0.04 + 0.38 * heavyLoad + 1.75 * effImpulse) * (0.03 + 0.97 * slapGate) * this.mSlapJit * bladeAsym * this.mDropJit;
      const slapBark = this.mSlapBark.bp(slapNoise) * (0.05 + 0.76 * heavyLoad + 2.05 * effImpulse + 2.45 * effCrack + 0.92 * sep + 0.70 * choke) * (0.03 + 0.97 * slapGate) * this.mSlapJit;
      const slapCrack = this.mSlapCrack.bp(wnM * 0.68 + pnM * 0.32) * (3.05 * effCrack + 0.68 * swashSpeed * alphaLoad) * (0.02 + 0.98 * (c8 * 0.6 + c16 * 0.6)) * this.mSlapJit;

      // 4. Subtle 1P Carbon Blade Texture (restrained so high-cyclic Piro Tic-Tocs never thump at half-frequency!)
      const vibSrc = (
        Math.sin(revTh) * (0.08 * alphaLoad + 0.14 * cyclicLoad + 0.18 * sep + 0.14 * inplaneLoad) +
        pnM * 0.14 * (0.04 + 0.42 * (heavyLoad + sep + choke))
      ) * (0.55 + 0.45 * Math.sin(revTh));
      const mVib = this.mSubVib.bp(vibSrc) * (0.30 + 0.26 * faceNorm);

      // 5. Cleaned Real-Recording Punch DNA Overlay (ONLY fired on strong edge-triggered mainStrike!)
      let punchDna = 0;
      if (this.punchBuffer && mainImpactScale > 0) {
        const buf = this.punchBuffer;
        const maxIdx = buf.length - 1;
        for (let vi = 0; vi < 4; vi++) {
          const v = this.punchVoices[vi];
          if (!v.active) continue;
          const idx = v.pos | 0;
          if (idx >= maxIdx) {
            v.active = false;
            continue;
          }
          const frac = v.pos - idx;
          punchDna += (buf[idx] + (buf[idx + 1] - buf[idx]) * frac) * v.gain;
          v.pos += v.rate * trainingPitch;
        }
        punchDna *= mainImpactScale;
      }

      // 6. Clean, continuous high-frequency abrasive friction for blade-tip ground scraping (zero artificial "da-da-da" tapping!)
      let scrapeAirSig = 0;
      if (scrape > 0.001) {
        const scrapeDrive = Math.pow(scrape, 0.55);
        // Gentle continuous blade-pass shimmer (never choppy stuttering)
        const scrapeShimmer = 0.78 + 0.22 * c2;
        const scrapeSrc = (wnM * 0.82 + pnM * 0.18) * scrapeShimmer;
        scrapeAirSig = (
          this.mScrapeGrit.bp(scrapeSrc) * 1.45 +
          this.mScrapeSizzle.bp(wnM * scrapeShimmer) * (1.75 + 0.65 * scrapeSteep)
        ) * scrapeDrive;
      }

      const mainSum = this.mDcHp.hp((
        mWoodyLow * (0.18 + 0.12 * faceNorm) * gMLow +
        chestPunch * (0.38 + 0.25 * faceNorm) * gMChest +
        woodPop * (0.21 + 0.13 * faceNorm) * gMWood +
        slapBody * (0.19 + 0.11 * faceNorm) * gMSlapBody +
        slapBark * (0.52 + 0.18 * faceNorm) * gMSlapBark +
        slapCrack * 0.50 * gMSlapCrack +
        airWhoosh * 0.21 * gMAirWhoosh +
        airSlice * 0.56 * gMAirSlice +
        airTip * 0.22 * gMAirTip +
        mVib * 0.23 * gMVib +
        punchDna * (0.58 + 0.26 * faceNorm) * gMDna * chestSizeScale +
        hsiShock * (0.22 + 0.06 * faceNorm) +
        hsiRoar * (0.14 + 0.04 * faceNorm)
      ) * mainRpmScale);
      // Gentle -3.5 dB parametric dip at 300 Hz (clears cardboard mud) + silky 5.2 kHz air ceiling (zero static haze).
      // High-frequency ground friction bypasses the 5.2 kHz ceiling so grass/turf scraping stays crisp and clear!
      const mainClean = this.mAirCleanLp.lp(mainSum - mudCutGain * this.mMudDip.bp(mainSum)) + scrapeAirSig * mainRpmScale * 0.95;
      const hsiHeadroom = 1 + 0.10 * Math.min(1.4, hsiLoad) + 0.12 * Math.min(1.4, hsiPeak);
      if (mainOut) mainOut[i] = softGuard(mainClean * 0.65) * hsiHeadroom * mOutGain * this.sGainMain;

      // ================================================================
      // B. TAIL ROTOR (SMOOTH AERODYNAMIC WHIP-SLAM + WARM RIGHT-PIRO ROAR)
      // ================================================================
      this.tailRevPhase += (tailBpf * this.tFreqJit * 0.5) * dt;
      if (this.tailRevPhase >= 1) this.tailRevPhase -= 1;
      const tSlot = this.tailRevPhase < 0.5 ? 0 : 1;
      if (tSlot !== this.prevTailSlot) {
        this.prevTailSlot = tSlot;
        const tJitAmt = Math.min(1.0, this.tailBark + 0.55 * this.tailSnap + 0.45 * rightPiroLoad);
        this.tAmpJit = 1 + (0.04 + 0.08 * tJitAmt) * this.nextNoise();
        this.tFreqJit = 1 + (0.004 + 0.008 * tJitAmt) * this.nextNoise();
      }
      // Smooth per-sample jitter interpolation -> ZERO step-click / zipper static!
      this.sTAmpJit += (this.tAmpJit - this.sTAmpJit) * 0.018;
      const tBladePhase = (this.tailRevPhase * 2) % 1;
      const thT = TWO_PI * tBladePhase;
      const ct = 0.5 + 0.5 * Math.cos(thT);
      const ctSq = ct * ct;
      const tGate = 0.28 + 0.72 * Math.pow(ct, tailChopSharp);
      // Smooth, natural main-rotor wake breathing across the tail disc (never stuttery electric buzz!)
      const wakeDepth = 0.14 + 0.26 * Math.min(1.0, this.tailBark + 0.5 * this.tailSnap) + 0.14 * tailSteadyLoad + 0.24 * Math.min(1.1, rightPiroLoad);
      const wakeMod = 1 + wakeDepth * (c - 0.5);

      const pnT = this.pinkTail();
      const wnT = this.nextNoise();
      // Smooth, natural outdoor airflow textures (pink-dominant -> warm wind rush, zero electric static!)
      const tNoiseDeep = pnT * 0.90 + wnT * 0.10;
      const tNoiseSolid = pnT * 0.76 + wnT * 0.24;
      const tNoiseCrisp = pnT * 0.54 + wnT * 0.46;
      const tDrift = 0.88 + 0.16 * this.tRoughLp.lp(wnT);

      // 1. Real RAW700 Loaded Tail-Blade Pressure Wave (1x + 2x + 3x tail BPF with aerodynamic pressure sharpening):
      //    Light & airy in hover; under heavy pitch load & L/R switches, 2x/3x harmonics & 70Hz downwash
      //    sidebands surge strongly for unmistakable loaded tail-blade bite ("尾桨负载感") without buzzy clipping!
      const swWakeMod = 0.60 + 0.80 * c; // strong f_tail +- 70Hz main-rotor downwash sidebands seen in RAW700 DFT!
      const swH2Weight = (this.tailDir > 0 ? 0.38 : 0.54) * gTLoadGrit;
      const swH3Weight = (this.tailDir > 0 ? 0.15 : 0.24) * gTLoadGrit;
      const loadDrive = 1.0 + 0.58 * Math.min(1.4, tailStrain) * gTLoadGrit;
      const tWaveRaw = (
        Math.sin(thT) * ((0.15 + 0.34 * tailLoadAbs + 0.16 * tailBladeLoad) * tailUnloadDip + damagedTone + 0.72 * effTailSnap * swWakeMod + 0.24 * effTailBark) +
        Math.sin(2 * thT - 0.45) * ((0.04 + 0.17 * tailLoadAbs + 0.22 * tailBladeLoad * gTLoadGrit) * tailUnloadDip + swH2Weight * 0.72 * effTailSnap * swWakeMod + 0.18 * effTailBark * gTLoadGrit) +
        Math.sin(3 * thT - 0.95) * ((0.01 + 0.10 * tailBladeLoad * gTLoadGrit) * tailUnloadDip + swH3Weight * 0.72 * effTailSnap * swWakeMod + 0.09 * effTailBark * gTLoadGrit)
      ) * wakeMod * tDrift * this.sTAmpJit;
      // Smooth aerodynamic pressure saturation (sharpens heavily loaded blade pulses without harsh square-wave buzz!)
      const tToneRaw = loadDrive > 1.05 ? (Math.tanh(tWaveRaw * loadDrive) / Math.pow(loadDrive, 0.65)) : tWaveRaw;
      const tTone = this.tFundLp.lp(tToneRaw);

      // 2. Fierce Loaded RAW700 Tail-Switch Pressurized Air Body + Aggressive Carbon Blade-Vortex Bark
      //    Balanced Left vs Right authority with rich 950-3800Hz blade-vortex bite matching real RAW700 switch spectra!
      const dirPunchBias = this.tailDir > 0 ? 1.12 : 1.06;
      const dirSnapBias = this.tailDir > 0 ? 1.14 : 1.32;
      const tSwitchExcite = (Math.sin(thT) * 0.40 + Math.sin(2 * thT - 0.4) * 0.18 * gTLoadGrit + tNoiseDeep * 0.88 * (0.42 + 0.58 * ct)) * swWakeMod * this.sTAmpJit;
      const tWhipPunch = this.tPunchRes.bp(tSwitchExcite) * (1.02 * effTailSnap + 0.34 * effTailBark + 0.18 * tailBladeLoad) * dirPunchBias * tDrift;
      const tBarkVortex = (tNoiseCrisp * (0.28 + 0.72 * ctSq) + Math.sin(2 * thT - 0.3) * 0.16 + Math.sin(3 * thT) * 0.09) * swWakeMod * this.sTAmpJit;
      const tWhipSnap = this.tSnapRes.bp(tBarkVortex) * ((2.05 * effTailSnap + 0.72 * effTailBark + 0.52 * tailBladeLoad) * gTLoadGrit) * dirSnapBias;

      // 3. Loaded Right-Piro Tail Presence (strained 1x+2x+3x rotor load + rich low-mid vortex wash)
      const piroBladeSrc = (Math.sin(thT) * 0.80 + Math.sin(2 * thT - 0.50) * 0.34 * gTLoadGrit + Math.sin(3 * thT - 1.0) * 0.12 * gTLoadGrit) * (0.76 + 0.24 * c) * tDrift * this.sTAmpJit;
      const tPiroBlade = this.tPiroRoar.lp(piroBladeSrc) * (0.19 * rightPiroLoad);
      const tNoiseSilky = pnT * 0.88 + wnT * 0.12;
      const tPiroAir = this.tPiroShear.bp(tNoiseSilky * (0.62 + 0.38 * ct) * (0.76 + 0.24 * c) * this.sTAmpJit) * (0.78 * rightPiroLoad) * tDrift;

      // 4. Aerodynamic throat/body/mid/swish wrap: light in hover -> fierce loaded carbon bite on load & switches!
      const tThroatIn = (tNoiseSolid * 0.76 + tToneRaw * 0.28) * tGate * wakeMod * this.sTAmpJit;
      const tThroat = this.tThroatRes.bp(tThroatIn) * (0.14 * tailUnloadDip + 0.52 * tailSteadyLoad + 0.34 * tailBladeLoad + 0.62 * effTailBark);
      const tBody = this.tBarkBody.bp(tNoiseSolid * tGate * wakeMod * this.sTAmpJit) * (0.11 * tailUnloadDip + 0.42 * tailSteadyLoad + 0.28 * tailBladeLoad + 0.54 * effTailBark);
      const tMid = this.tBarkMid.bp((pnT * 0.50 + wnT * 0.50) * tGate * wakeMod * this.sTAmpJit) * (0.09 * tailUnloadDip + 0.42 * tailSteadyLoad + 0.42 * tailBladeLoad * gTLoadGrit + 0.74 * effTailBark * gTLoadGrit + 0.62 * effTailSnap * gTLoadGrit);
      const tSwish = this.tAirSwish.bp((pnT * 0.46 + wnT * 0.54) * (0.34 + 0.66 * ctSq) * swWakeMod * this.sTAmpJit) * (0.09 * tailUnloadDip + 0.26 * tailLoadAbs + 0.30 * tailBladeLoad + 0.42 * effTailBark + 0.96 * effTailSnap * gTLoadGrit);

      // 5. Single Unified Soaring Overspeed Voice (1x/2x/3x exact tailBpf through ONE smooth opening filter -> zero dual-layer split!)
      let tOverSing = 0;
      if (tailOverLoad > 1e-4) {
        const tPeak = Math.min(1.4, tailOverPeak);
        const overWake = (0.86 + 0.28 * c) * breeze;
        // One cohesive harmonic spectrum: warm 1x entry smoothly blooms into soaring 2x (~1.15kHz) & 3x (~1.75kHz) at peak RPM!
        const tOverHarm = (
          (0.76 - 0.18 * Math.min(1, tPeak)) * Math.sin(thT) +
          (0.10 + 0.62 * tPeak) * Math.sin(2 * thT - 0.36) +
          (0.01 + 0.34 * tPeak * tailOverDriver) * Math.sin(3 * thT - 0.78) +
          (wnT * 0.14 + pnT * 0.20) * (0.76 + 0.24 * Math.cos(thT))
        ) * overWake;
        tOverSing = this.tOverHowl.lp(Math.tanh(tOverHarm * (0.95 + 0.38 * tPeak))) * (0.48 * tailOverLoad + 0.22 * tailOverPeak) * tDrift;
      }

      const tailRaw = (
        tTone * 0.50 * gTTone +
        tThroat * 0.28 * gTThroat +
        tBody * 0.26 * gTBody +
        tMid * 0.30 * gTMid +
        tSwish * 0.24 * gTSwish +
        tWhipPunch * 0.74 +
        tWhipSnap * 0.68 +
        tPiroBlade * 0.54 +
        tPiroAir * 0.46 +
        tOverSing
      ) * tailRpmScale;
      // High-frequency continuous tail-rotor ground graze friction
      let tailScrapeSig = 0;
      if (tailScrape > 0.001) {
        const tScrapeShimmer = 0.76 + 0.24 * ct;
        tailScrapeSig = this.tScrapeBuzz.bp(wnT * tScrapeShimmer) * Math.pow(tailScrape, 0.55) * 1.60 * tailRpmScale;
      }
      // Generous pre-limiter headroom preserves authentic RAW700 pressurized tail-BPF & overspeed scream without clipping!
      const tailOverHeadroom = 1 + 0.14 * Math.min(1.4, tailOverLoad) + 0.18 * Math.min(1.4, tailOverPeak);
      if (tailOut) tailOut[i] = softGuard((this.tWarmLp.lp(tailRaw) + tailScrapeSig) * 0.42) * 1.38 * tailOverHeadroom * tOutGain * this.sGainTail;

      // ================================================================
      // C. DRIVETRAIN (Motor + Helical Gear + Belt — body-relative shaft speed!)
      // ================================================================
      const motEnv = 0.025 + 0.975 * smoothstep(0.015, 0.20, motorLoad);
      this.motWander += 2.3 * dt; if (this.motWander >= 1) this.motWander -= 1;
      const wander = 1 + 0.0025 * Math.sin(TWO_PI * this.motWander);
      this.motPhase1 += shaftRevHz * 48 * wander * dt; if (this.motPhase1 >= 1) this.motPhase1 -= 1;
      this.motPhaseGrowl += shaftRevHz * 10 * dt; if (this.motPhaseGrowl >= 1) this.motPhaseGrowl -= 1;

      const motRpmScale = Math.pow(curRpm / 2100, 0.85) * driveSizeScale * lowRpmFade;
      const motSig = (
        (Math.sin(TWO_PI * this.motPhase1) * (0.022 + 0.075 * motorLoad + 0.060 * choke) +
         Math.sin(TWO_PI * this.motPhaseGrowl) * (0.015 + 0.052 * motorLoad)) * gMotTone +
        this.motFan.bp(pnM) * (0.042 + 0.070 * motorLoad) * gMotFan
      ) * motEnv * motRpmScale * 0.40 * this.sGainMotor;

      this.gearPhase += shaftRevHz * 110 * dt; if (this.gearPhase >= 1) this.gearPhase -= 1;
      const gearSig = (
        Math.sin(TWO_PI * this.gearPhase) * (0.007 + 0.016 * gearLoad) +
        this.gearWhirr.bp(wnM) * (0.058 + 0.095 * gearLoad)
      ) * gGearWhine * rpmScale * driveSizeScale * 0.36 * this.sGainGear;

      const beltSig = this.beltAir.bp(pnM) * 0.064 * gBelt * rpmScale * driveSizeScale * 0.32 * this.sGainBelt;

      let thumpSig = 0;
      if (this.skidThumpEnv > 1e-4) {
        this.skidThumpPhase += this.skidThumpFreq * dt;
        if (this.skidThumpPhase >= 1) this.skidThumpPhase -= 1;
        thumpSig = (Math.sin(TWO_PI * this.skidThumpPhase) * 0.24 + this.skidThumpLp.lp(pnM * 1.35 + wnM * 0.45) * 0.98) * this.skidThumpEnv * 0.78;
        this.skidThumpEnv *= thumpDecay;
      }

      if (bodyOut) bodyOut[i] = softGuard(motSig + gearSig + beltSig + thumpSig);
    }
  }
}

if (typeof AudioWorkletProcessor !== 'undefined' && typeof registerProcessor === 'function') {
  class HelicopterRotorProcessor extends AudioWorkletProcessor {
    static get parameterDescriptors() {
      return WORKLET_PARAMS;
    }
    constructor() {
      super();
      this.dsp = new RotorAeroDsp(sampleRate);
      this.p = {};
      for (const desc of WORKLET_PARAMS) this.p[desc.name] = desc.defaultValue;
      this.port.onmessage = (event) => {
        const msg = event.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'reset') this.dsp.resetTransients();
        else if (msg.type === 'punchBuffer') this.dsp.setPunchBuffer(msg.samples);
        else if (msg.type === 'tune') this.dsp.setTune(msg.values);
        else if (msg.type === 'resetTune') this.dsp.resetTune();
        else if (msg.type === 'mainStrike') this.dsp.triggerMainStrike(msg.severity, msg.snap, msg.rpm, msg.doppler, msg.smack);
        else if (msg.type === 'tailStrike') this.dsp.triggerTailStrike(msg.strength, msg.rising);
        else if (msg.type === 'skidThump') this.dsp.triggerSkidThump(msg.strength);
      };
    }
    process(_inputs, outputs, parameters) {
      const bodyOut = outputs[0] && outputs[0][0];
      const mainOut = outputs[1] && outputs[1][0];
      const tailOut = outputs[2] && outputs[2][0];
      const count = (mainOut || bodyOut || tailOut)?.length ?? 128;
      const p = this.p;
      for (const name in parameters) {
        p[name] = parameters[name][0];
      }
      this.dsp.processBlock(p, bodyOut, mainOut, tailOut, count);
      return true;
    }
  }
  registerProcessor('helicopter-rotor-dsp', HelicopterRotorProcessor);
}
