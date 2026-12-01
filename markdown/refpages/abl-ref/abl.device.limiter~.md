# abl.device.limiter~

> Limiter

A mastering-quality dynamic range processor that ensures that the output does not exceed a specified level.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): gain

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel
- **2** (signal): Envelope

## Arguments

### gain `number` *(optional)*

Gain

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

### autorelease `(int, get/set)`

*Autorelease*

Autorelease

Enable or disable whether to analyze the incoming signal and set the release time automatically.

### ceiling `(float, get/set)`

*Ceiling*

Ceiling

Sets the limiter ceiling in dB. [-24., 0.]

### gain `(float, get/set)`

*Gain*

Gain

Input gain in dB. [-24., 24.]

### link `(float, get/set)`

*Link*

Link

Sets how much of the gain reduction is shared across the two channels. When fully linked (1.0), limiting is applied to both channels whenever either requires compression. [0., 1.]

### lookahead `(int, get/set)`

*Lookahead*

Lookahead

Sets the lookahead time in milliseconds, determining how quickly Limiter responds to peaks. Shorter lookahead times result in more compression but can also increase distortion.

Values:
- `1.5 ms` — TEXT_HERE
- `3 ms` — TEXT_HERE
- `6 ms` — TEXT_HERE

### maximize `(int, get/set)`

*Maximize*

Maximize

Enables/disables maximizer mode. When on, lowering the threshold will reduce the dynamic range and increase the loudness of the signal. This is achieved by amplifying the limiter stage output by the inverse of the threshold value.

### mode `(int, get/set)`

*Mode*

Mode

Sets the limiter mode.

Values:
- `Standard` — TEXT_HERE
- `Soft clip` — TEXT_HERE
- `True peak` — TEXT_HERE

### output `(float, get/set)`

*Output*

Output

Sets the target maximum output level in decibels when maximize mode is enabled. [-24., 0.]

### release `(float, get/set)`

*Release*

Release

Sets the release time in seconds. [.00001, 3.]

### routing `(int, get/set)`

*Routing*

Routing

Sets the routing mode.

Values:
- `Left/Right` — TEXT_HERE
- `Mid/Side` — TEXT_HERE

### threshold `(float, get/set)`

*Threshold*

Threshold

In maximizer mode, set the level the input signal must reach for gain reduction to be applied. [-24., 24.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.compressor~](abl.device.compressor~.md)
