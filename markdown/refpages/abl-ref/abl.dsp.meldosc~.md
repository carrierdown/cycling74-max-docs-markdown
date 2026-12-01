# abl.dsp.meldosc~

> Meta-oscillator

The `abl.dsp.meldosc~` object wraps oscillators used in Live's Meld synthesizer.

**Tags:** oscillator

## Inlets

- **0** (signal): frequency
  Oscillator frequency in Hz.
- **1** (signal): macro1
  Macro 1
- **2** (signal): macro2
  Macro 2

## Outlets

- **0** (signal): Signal out
  Oscillator signal

## Arguments

### frequency `number` *(optional)*

Frequency

Sets the oscillator frequency. Range: [0.0, 22050.0]

### macro1 `number` *(optional)*

Macro 1

Sets the value of Macro 1. Range: [0.0, 1.0]

### macro2 `number` *(optional)*

Macro 2

Sets the value of Macro 2. Range: [0.0, 1.0]

## Messages

### `float ARG_NAME_0`

Function depends on inlet.

First inlet: sets frequency. Second inlet: sets macro 1. Third inlet: sets macro 2.

### `reset ARG_NAME_0`

Reset

Resets the oscillator.

### `signal`

Function depends on inlet.

First inlet: sets frequency. Second inlet: sets macro 1. Third inlet: sets macro 2.

## Attributes

### frequency `(float, get/set)`

*Oscillator frequency*

Oscillator frequency

Sets the oscillator frequency in Hz. Range: [0.0, 20500.0]

### macro1 `(float, get/set)`

*Macro 1*

Macro 1

Sets Macro 1. Function depends on `type`. Range: [0.0, 1.0] Basic shapes: shape. Bitgrunge: frequency. Bubble: density. Chip: tone. Crackle: density. Dual basic shapes: shape. Extratone: pitch. Filtered noise: frequency. FM bass (squelch): FM amount. Fold FM: FM amount. Harmonic FM: FM amount. Noiseloop: rate. Noisy shapes: shape. Rain: tone. Shepard's Pi: rate. Simple FM: FM amount. Square 5th: 5th amount. Square sync: freq 1. Subosc: tone. Swarm oscillators: motion. Tarp: decay.

### macro2 `(float, get/set)`

*Macro 2*

Macro 2

Sets Macro 2. Function depends on `type`. Range: [0.0, 1.0] Basic shapes: tone. Bitgrunge: mult. Bubble: spread. Chip: rate. Crackle: intensity. Dual basic shapes: detune. Extratone: env amount. Filtered noise: narrowness. FM bass (squelch): feedback. Fold FM: shape. Harmonic FM: FM ratio. Noiseloop: fade. Noisy shapes: rough. Rain: rate. Shepard's Pi: width. Simple FM: FM ratio. Square 5th: pulse width. Square sync: freq 2. Sub: aux. Swarm oscillators: spacing. Tarp: tone.

### type `(int, get/set)`

*Oscillator type*

Oscillator type

TEXT_HERE

Values:
- `Basic Shapes` — Basic Shapes
- `Bitgrunge` — Bitgrunge
- `Bubble` — Bubble
- `Chip` — Chip
- `Crackle` — Crackle
- `Dual Basic Shapes` — Dual Basic Shapes
- `Extratone` — Extratone
- `Filtered Noise` — Filtered Noise
- `Fold Fm` — Fold FM
- `Harmonic Fm` — Harmonic FM
- `Noise Loop` — Noise Loop
- `Noisy Shapes` — Noisy Shapes
- `Rain` — Rain
- `Shepard's Pi` — Shepard's Pi
- `Simple Fm` — Simple FM
- `Square 5th` — Square 5th
- `Square Sync` — Square Sync
- `Squelch` — FM Bass
- `Sub` — Sub
- `Swarm Saw` — Swarm Saw
- `Swarm Sine` — Swarm Sine
- `Swarm Square` — Swarm Square
- `Swarm Triangle` — Swarm Triangle
- `Tarp` — Tarp

## See Also

- [abl.dsp.basicshapes~](abl.dsp.basicshapes~.md)
- [abl.dsp.bitgrunge~](abl.dsp.bitgrunge~.md)
- [abl.dsp.bubble~](abl.dsp.bubble~.md)
- [abl.dsp.chip~](abl.dsp.chip~.md)
- [abl.dsp.crackle~](abl.dsp.crackle~.md)
- [abl.dsp.dualbasicshapes~](abl.dsp.dualbasicshapes~.md)
- [abl.dsp.filterednoise~](abl.dsp.filterednoise~.md)
- [abl.dsp.fmbass~](abl.dsp.fmbass~.md)
- [abl.dsp.foldfm~](abl.dsp.foldfm~.md)
- [abl.dsp.harmonicfm~](abl.dsp.harmonicfm~.md)
- [abl.dsp.noiseloop~](abl.dsp.noiseloop~.md)
- [abl.dsp.noisyshapes~](abl.dsp.noisyshapes~.md)
- [abl.dsp.rain~](abl.dsp.rain~.md)
- [abl.dsp.shepard~](abl.dsp.shepard~.md)
- [abl.dsp.simplefm~](abl.dsp.simplefm~.md)
- [abl.dsp.squarefifth~](abl.dsp.squarefifth~.md)
- [abl.dsp.squaresync~](abl.dsp.squaresync~.md)
- [abl.dsp.subosc~](abl.dsp.subosc~.md)
- [abl.dsp.swarm~](abl.dsp.swarm~.md)
- [abl.dsp.tarp~](abl.dsp.tarp~.md)
