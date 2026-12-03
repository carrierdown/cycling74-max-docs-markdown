# abl.dsp.waveshaper~

> Waveshaper

A saturation effect with control over the waveshaping transfer function.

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

### curve `(float, get/set)`

*Waveshaper Curve*

Waveshaper Curve

Adds mostly third-order harmonics to the input signal. [0., 1.]

### damping `(float, get/set)`

*Waveshaper Damping*

Waveshaper Damping

Flattens signals near the origin of the waveshaper transfer curve. Damping behaves like an ultra-fast noise gate. [0., 1.]

### dcblock `(int, get/set)`

*DC Blocking*

DC Blocking

Enable or disable DC blocking.

### depth `(float, get/set)`

*Waveshaper Depth*

Waveshaper Depth

Superimposes a sine wave onto the waveshaper transfer function curve and sets its amplitude. [0., 1.]

### drive `(float, get/set)`

*Input Drive*

Input Drive

Sets the gain in dB of the input signal before saturation. [-36., 36.]

### gain `(float, get/set)`

*Output Gain*

Output Gain

Sets the output gain in dB after waveshaping. [-70.6, 0.]

### linearity `(float, get/set)`

*Waveshaper Linearity*

Waveshaper Linearity

Linearity works with the curve and depth parameters to alter the linear portion of the waveshaper transfer function curve. [0., 1.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal [0., 1.]

### oversample `(int, get/set)`

*Oversample*

Oversample

Enable or disable oversampling.

### period `(float, get/set)`

*Waveshaper Period*

Waveshaper Period

Determines the number of ripples in the sine wave created by the depth attributes for the waveshaper transfer function. [0., 1.]

### post_clip `(int, get/set)`

*Post-clipping*

Post-clipping

Sets the post-waveshaping clipping mode.

Values:
- `No Clip` — TEXT_HERE
- `Soft Clip` — TEXT_HERE
- `Hard Clip` — TEXT_HERE

### shaper_drive `(float, get/set)`

*Waveshaper Drive*

Waveshaper Drive

Determines how much the input signal will be influence by the other waveshaper parameters: linearity, curve, damping, period, and depth. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.saturator~](abl.dsp.saturator~.md)
