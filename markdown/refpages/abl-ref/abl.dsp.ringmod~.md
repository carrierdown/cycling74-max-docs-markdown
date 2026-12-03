# abl.dsp.ringmod~

> Ring modulator

Stereo ring modulator effect

**Tags:** effect, pitch

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): frequency

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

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

### drive `(float, get/set)`

*Drive Amount*

Drive Amount

Sets the level of drive distortion in dB. [0., 24.]

### enable_drive `(int, get/set)`

*Drive*

Drive

Turns drive distortion on or off.

### frequency `(float, get/set)`

*Ring Modulation Frequency*

Ring Modulation Frequency

Sets the ring modulation frequency in Hz which will be added and subtracted from the input. [1., 10000.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.pitchshifter~](abl.dsp.pitchshifter~.md)
