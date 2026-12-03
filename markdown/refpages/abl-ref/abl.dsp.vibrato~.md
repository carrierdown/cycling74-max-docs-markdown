# abl.dsp.vibrato~

> Stereo vibrato effect

Stereo vibrato effect

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): rate
- **3** (signal): mod
- **4** (signal): feedback

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### rate `number` *(optional)*

Modulation rate

### mod `number` *(optional)*

Modulation amount

### feedback `number` *(optional)*

Feedback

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

### feedback `(float, get/set)`

*Feedback*

Feedback

Sets the amount of feedback from the output to the input. [0., 1.]

### gain `(float, get/set)`

*Gain*

Gain

Sets the gain in dB. [-70.6, 6.]

### invert `(int, get/set)`

*Invert Feedback Polarity*

Invert Feedback Polarity

Invert the feedback polarity.

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal [0., 1.]

### mod `(float, get/set)`

*Modulation Amount*

Modulation Amount

Sets the modulation depth. [0., 1.]

### offset `(float, get/set)`

*Vibrato Offset*

Vibrato Offset

Sets the phase offset between the left and right modulators. [0., 1.]

### rate `(float, get/set)`

*Modulation Rate*

Modulation Rate

Sets the frequency of modulation in Hz. [0.1, 15.]

### shaping `(float, get/set)`

*LFO Shaping*

LFO Shaping

Sets the LFO shaping, morphing from sine to triangle. [0., 1.]

### warmth `(float, get/set)`

*Warmth*

Warmth

Sets the amount of distortion and filtering. [0., 1.]

### width `(float, get/set)`

*Stereo Width*

Stereo Width

Sets the stereo width where 0 is mono, 0.5 is unchanged, and 1 is the maximum increased width. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.doubler~](abl.dsp.doubler~.md)
- [abl.dsp.vibrato~](abl.dsp.vibrato~.md)
