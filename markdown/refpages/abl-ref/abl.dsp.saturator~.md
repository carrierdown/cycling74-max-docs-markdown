# abl.dsp.saturator~

> Saturator

A waveshaping saturation effect.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): drive
- **3** (signal): gain

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### drive `number` *(optional)*

Input drive

### gain `number` *(optional)*

Output gain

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

### curve `(int, get/set)`

*Curve Type*

Curve Type

Select the fixed curve mode. In the Analog Clip and Digital Clip modes, the signal is clipped completely and immediately. Soft Sine, Medium Curve, and Hard Curve modes soften clipping to varying degrees. Sinoid Fold mode can be good for special effects.

Values:
- `Analog Clip` — TEXT_HERE
- `Soft Sine` — TEXT_HERE
- `Medium Curve` — TEXT_HERE
- `Hard Curve` — TEXT_HERE
- `Sinoid Fold` — TEXT_HERE
- `Digital Clip` — TEXT_HERE

### dcblock `(int, get/set)`

*DC Blocking*

DC Blocking

Enable or disable DC blocking.

### drive `(float, get/set)`

*Input Drive*

Input Drive

Sets the gain in dB of the input signal before saturation. [-36., 36.]

### gain `(float, get/set)`

*Output Gain*

Output Gain

Sets the output gain in dB after waveshaping. [-70.6, 0.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal

### oversample `(int, get/set)`

*Oversample*

Oversample

Enable or disable oversampling.

### post_clip `(int, get/set)`

*Post-clipping*

Post-clipping

Sets the post-waveshaping clipping mode.

Values:
- `No Clip` — TEXT_HERE
- `Soft Clip` — TEXT_HERE
- `Hard Clip` — TEXT_HERE

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.waveshaper~](abl.dsp.waveshaper~.md)
