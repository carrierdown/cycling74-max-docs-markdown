# abl.dsp.euclid~

> Euclidean rhythm ramp generator

Outputs a sequence of decreasing ramps with onsets distributed according to the Euclidean rhythm algorithm.

**Tags:** generator

## Inlets

- **0**: frequency
- **1**: phase
- **2**: steps
- **3**: pulses

## Outlets

- **0** (signal): euclid
- **1** (signal): transformed euclid
- **2** (signal):

## Arguments

### frequency `number` *(optional)*

Frequency

### phase `number` *(optional)*

Phase

### steps `number` *(optional)*

Steps

### pulses `number` *(optional)*

Pulses

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `pattern ARG_NAME_0`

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

Apply a transformer to the modulator. [0., 1.]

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

### pulses `(float, get/set)`

*Pulses*

Pulses

Pulses [0., 1.]

### steps `(float, get/set)`

*Steps*

Steps

Steps [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.alternate~](abl.dsp.alternate~.md)
- [abl.dsp.modulator~](abl.dsp.modulator~.md)
- [abl.dsp.pulsate~](abl.dsp.pulsate~.md)
- [abl.dsp.ramp~](abl.dsp.ramp~.md)
- [abl.dsp.transform~](abl.dsp.transform~.md)
- [abl.dsp.wander~](abl.dsp.wander~.md)
