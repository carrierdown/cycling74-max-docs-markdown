# abl.device.delay~

**Category:** effect

> Stereo delay

Stereo delay

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): feedback

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### feedback `number` *(optional)*

Feedback

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `clear ARG_NAME_0`

Clear

Clear delay lines

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

## Attributes

### delay `(float, size 2, get/set)`

*Delay Time*

Delay Time

Sets the left and right delay time in seconds. [0.001, 5.]

### eco `(int, get/set)`

*Eco Processing*

Eco Processing

Enables/disables eco mode for cheaper processing.

### feedback `(float, get/set)`

*Feedback*

Feedback

Sets the gain of the feedback loops. [0., 0.95]

### filter `(int, get/set)`

*Filter*

Filter

Enables/disables the internal bandpass filter.

### filter_frequency `(float, get/set)`

*Filter Frequency*

Filter Frequency

Sets the frequency of the internal bandpass filter. [50., 18000.]

### filter_width `(float, get/set)`

*Filter Width*

Filter Width

Sets the width of the internal bandpass filter. [0.5, 9.]

### freeze `(int, get/set)`

*Freeze Delay*

Freeze Delay

Enables/disables delay freeze.

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### modfilter `(float, get/set)`

*Filter Modulation*

Filter Modulation

Sets the amplitude of the internal filter modulation. [0., 1.]

### modfreq `(float, get/set)`

*Modulation Frequency*

Modulation Frequency

Sets the internal modulation oscillator frequency which can control the filter and delay times. [0.01, 40.]

### modtime `(float, get/set)`

*Time Modulation*

Time Modulation

Sets the amplitude of the internal delay time modulation. [0., 1.]

### pingpong `(int, get/set)`

*Ping-pong Mode*

Ping-pong Mode

Enables/disables ping-pong delay mode.

### smoothmode `(int, get/set)`

*Smoothing Mode*

Smoothing Mode

Sets the behavior of the delay when delay time is changed.

Values:
- `Repitch` — Repitch
- `Fade` — Fade
- `Jump` — Jump

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.echo~](abl.device.echo~.md)
