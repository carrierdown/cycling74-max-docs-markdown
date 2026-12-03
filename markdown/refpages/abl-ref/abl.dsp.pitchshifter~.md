# abl.dsp.pitchshifter~

> Pitch shifter

Stereo pitch shifter effect

**Tags:** effect, pitch

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): shift

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### shift `number` *(optional)*

Pitch shift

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

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### shift `(float, get/set)`

*Pitch Shift*

Pitch Shift

Sets the pitch shift in semitones. [-24., 24.]

### wide `(int, get/set)`

*Wide*

Wide

Inverts the polarity of the spread value for the right channel, creating a stereo effect.

### window `(float, get/set)`

*Window Size*

Window Size

Sets the window size (in ms) used by the pitch shifting algorithm. [10., 350.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.ringmod~](abl.dsp.ringmod~.md)
