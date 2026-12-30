# Xenolab — Microtonal, Quantum & Relativistic Scale Explorer

Interactive microtonal synthesizer and mathematical scale explorer with decoupled alternate-tuning additive timbres, a 3D orbitable isomorphic lattice keyboard, 2D hex isomorphic grid, proportional scale ribbon, Plomp–Levelt sensory dissonance visualizer, and default **Alesis VI49** Web MIDI / SysEx support.

* **Live Web App:** https://xenolab-synth.cloud.run

## Download Standalone macOS App
Download the latest macOS `.dmg` or `.zip` from the [GitHub Releases](https://github.com/nathanscott7/xenolab/releases) page (built automatically on Apple Silicon macOS via GitHub Actions).

After dragging `Xenolab.app` to `/Applications`, if macOS Gatekeeper warns about an unsigned app, run once in Terminal:
```bash
xattr -cr /Applications/Xenolab.app
```

## Build Locally on macOS
```bash
cd mac
npm install
npm run build:mac-dmg
```

## Alesis VI49 Default MIDI Map
* **Knobs K1–K12 (`CC 20–31`):** Scale Params 1 & 2, Base Pitch `f₀`, Note Count `N`, Period `P`, Timbre Warp, Warmth (LPF), Partials, Roll-off, Env Attack, Env Release, Master Volume.
* **Switches S1–S12 (`CC 48–59`):** Drone, Latch, Play Scale, Silence, Prev/Next Scale, Prev/Next Timbre, Mapping Mode, Surface View, 3D Mode, 3D Auto-Orbit.
* **Transport (MMC SysEx & `CC 114–119`):** Play Scale, Silence, Latch, Drone, Prev/Next Combo Preset.
* **Expression:** Pitch Bend Wheel, Mod Wheel (`CC 1`), Channel Aftertouch, Sustain Pedal (`CC 64`), and Ch 10 RGB Pads.
