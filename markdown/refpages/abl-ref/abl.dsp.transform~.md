# abl.dsp.transform~

> Signal transformer

A collection of common signal modifiers.

**Tags:** modulation

## Inlets

- **0** (signal): input
  Signal to transform
- **1** (signal): macro
  Macro control

## Outlets

- **0** (signal): transformed
  Transformed signal

## Arguments

### macro `number` *(optional)*

Macro

Macro control. Function depends on `type`. Range: [0.0, 1.0]

## Messages

### `float ARG_NAME_0`

Function depends on inlet.

In the second inlet, sets the macro value.

### `reset ARG_NAME_0`

Reset

Resets transformation phase

### `signal`

Function depends on inlet.

Inlet 1: Signal to transform Inlet 2: Macro value

## Attributes

### macro `(float, get/set)`

*Macro*

Macro

Macro control. Function depends on `type`. Range: [0.0, 1.0]

### type `(int, get/set)`

*Transformer type*

Transformer type

Sets the type of signal transformation.

Values:
- `Offset` — Offset
- `Attenuverter` — Attenuverter
- `Gate` — Gate
- `Skew unipolar` — Skew unipolar
- `Skew bipolar` — Skew bipolar
- `Unipolarizer` — Unipolarizer
- `Quantizer` — Quantizer
- `Sample and hold` — Sample and hold
- `Clipper` — Clipper
- `Fade in` — Fade in
- `Fade out` — Fade out
- `Slew down` — Slew down
- `Slew up` — Slew up
- `Slew up and down` — Slew up and down
- `Triggered envelope` — Triggered envelope
- `Comparator` — Comparator
- `Scrambler` — Scrambler

## See Also

- [abl.dsp.alternate~](abl.dsp.alternate~.md)
- [abl.dsp.euclid~](abl.dsp.euclid~.md)
- [abl.dsp.modulator~](abl.dsp.modulator~.md)
- [abl.dsp.pulsate~](abl.dsp.pulsate~.md)
- [abl.dsp.ramp~](abl.dsp.ramp~.md)
- [abl.dsp.wander~](abl.dsp.wander~.md)
