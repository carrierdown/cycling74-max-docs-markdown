# abl.dsp.alternate~

> Alternating modulator

Outputs a signal that alternates between two values.

**Tags:** generator

## Inlets

- **0**: frequency
- **1**: phase
- **2**: l1
- **3**: l2

## Outlets

- **0** (signal): alternate
- **1** (signal): transformed alternate

## Arguments

### frequency `number` *(optional)*

Frequency

### phase `number` *(optional)*

Phase

### l1 `number` *(optional)*

L1

### l2 `number` *(optional)*

L2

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

Sets the frequency of the modulator in Hz. [0.01, 200.]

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

### l1 `(float, get/set)`

*L1*

L1

Value 1 [-1., 1.]

### l2 `(float, get/set)`

*L2*

L2

Value 2 [-1., 1.]

### phase `(float, get/set)`

*Phase*

Phase

Sets the normalized phase. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.euclid~](abl.dsp.euclid~.md)
- [abl.dsp.modulator~](abl.dsp.modulator~.md)
- [abl.dsp.pulsate~](abl.dsp.pulsate~.md)
- [abl.dsp.ramp~](abl.dsp.ramp~.md)
- [abl.dsp.transform~](abl.dsp.transform~.md)
- [abl.dsp.wander~](abl.dsp.wander~.md)
