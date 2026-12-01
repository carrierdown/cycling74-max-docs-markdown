# mcs.limi~

**Category:** audio, effects, limiter, compressor, dynamics

> Lookahead peak-limiter

Lookahead peak-limiter.

**Tags:** audio, effects, limiter, compressor, dynamics

## Inlets

- **0** (multi-channel signal): Input

## Outlets

- **0** (multi-channel signal): Output

## Arguments

### channel_count `int` *(optional)*

The number of channels to process

The number of channels to process.

### buffer_size `int` *(optional)*

The size (in samples) of internal buffers

The size (in samples) of internal buffers. This defines the maximum value for the `lookahead` attribute. The default is 512.

## Messages

### `clear`

Reset the limiter history

Reset the limiter history.

### `signal`

Multi-channel audio signal

Multi-channel audio signal to process.

## Attributes

### bypass `(int, get/set)`

*Bypass*

Pass the input straight-through

Pass the input straight-through.

### dcblock `(int, get/set)`

*Block DC offsets*

Filter DC Offsets at the input

Filter DC Offsets at the input.

### lookahead `(int, get/set)`

*Lookahead*

Number of samples to look ahead

Number of samples to look ahead.

### mode `(int, get/set)`

*Response Mode*

Response mode for the limiter

Response mode for the limiter. Choices are linear or exponential.

Values:
- `Linear` — TEXT_HERE
- `Exponential` — TEXT_HERE

### postamp `(float, get/set)`

*Postamp Gain*

Gain (db) applied after to processing

Gain (db) applied after to processing.

### preamp `(float, get/set)`

*Preamp Gain*

Gain (db) applied prior to processing

Gain (db) applied prior to processing.

### release `(float, get/set)`

*Release Time*

Millisecond release time

Millisecond release time.

### threshold `(float, get/set)`

*Threshold Level*

Level (db) above which to apply limiting

Level (db) above which to apply limiting.

## See Also

- [limi~](limi~.md)
- [mc.limi~](mc.limi~.md)
- [omx.peaklim~](omx.peaklim~.md)
