# abl.dsp.ramp~

> Ramp generator

A ramping modulation source.

**Tags:** generator

## Inlets

- **0**: frequency
- **1**: phase
- **2**: shape
- **3**: slope

## Outlets

- **0** (signal): ramp
- **1** (signal): transformed ramp

## Arguments

### frequency `number` *(optional)*

Frequency

### phase `number` *(optional)*

Phase

### shape `number` *(optional)*

Shape

### slope `number` *(optional)*

Slope

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the frequency of the modulator (in Hz). [0.01, 200.]

### fx1 `(float, get/set)`

*FX 1*

FX 1

Applies a transformer to the modulator. [0., 1.]

### fx1_type `(int, get/set)`

*FX 1 Type*

FX 1 Type

Sets the type of the first modulator transformation.

Values:
- `None` — None
- `Offset` — Offset
- `Attenuverter` — Attenuverter
- `Gate` — Gate
- `Skew unipolar` — Skew unipolar
- `Skew bipolar` — Skew bipolar
- `Unipolarizer` — Unipolarizer
- `Quantizer` — Quantizer
- `Sample and hold` — Sample and hold
- `Independent sample and hold` — Independent sample and hold
- `Clipper` — Clipper
- `Fade in` — Fade in
- `Fade out` — Fade out
- `Slew down` — Slew down
- `Slew up` — Slew up
- `Slew up and down` — Slew up and down
- `Triggered envelope` — Triggered envelope
- `Comparator` — Comparator

### fx2 `(float, get/set)`

*FX 2*

FX 2

Apply a second transformer to the modulator. [0., 1.]

### fx2_type `(int, get/set)`

*FX 2 Type*

FX 2 Type

Sets the type of the second modulator transformation.

Values:
- `None` — None
- `Offset` — Offset
- `Attenuverter` — Attenuverter
- `Gate` — Gate
- `Skew unipolar` — Skew unipolar
- `Skew bipolar` — Skew bipolar
- `Unipolarizer` — Unipolarizer
- `Quantizer` — Quantizer
- `Sample and hold` — Sample and hold
- `Independent sample and hold` — Independent sample and hold
- `Clipper` — Clipper
- `Fade in` — Fade in
- `Fade out` — Fade out
- `Slew down` — Slew down
- `Slew up` — Slew up
- `Slew up and down` — Slew up and down
- `Triggered envelope` — Triggered envelope
- `Comparator` — Comparator

### phase `(float, get/set)`

*Phase*

Phase

Sets the normalized phase. [0., 1.]

### shape `(float, get/set)`

*Shape*

Shape

Shape [0., 1.]

### slope `(float, get/set)`

*Slope*

Slope

Slope [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.alternate~](abl.dsp.alternate~.md)
- [abl.dsp.euclid~](abl.dsp.euclid~.md)
- [abl.dsp.modulator~](abl.dsp.modulator~.md)
- [abl.dsp.pulsate~](abl.dsp.pulsate~.md)
- [abl.dsp.transform~](abl.dsp.transform~.md)
- [abl.dsp.wander~](abl.dsp.wander~.md)
