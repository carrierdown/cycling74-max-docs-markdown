# array.tobuffer

**Module:** max · **Category:** Array

> Write array object values to an audio buffer

Values are assumed to be between `-1` and `1`. If the array contains multichannel data, each channel should be wrapped inside of a subarray (e.g. `[ [ -1, 0, 1 ], [ -1, 0, -1 ] ]`).

**Tags:** TEXT_HERE

## Inlets

- **0**: array, messages in
- **1**: array, messages in

## Outlets

- **0**: bang on successful buffer write

## Arguments

### buffer-name `symbol`

Buffer name

The name of the target `buffer~` object

## Messages

### `bang`

Trigger output

Reprocess previously received array and trigger output.

### `int ARG_NAME_0`

Convert an integer to an array.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float ARG_NAME_0`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list ARG_NAME_0`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything ARG_NAME_0`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `array ARG_NAME_0`

Write array values into a buffer and trigger output.

The `buffer~` object expects floating-point values between `-1` and `1`.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### buffername `(symbol, get/set)`

*Buffer Name*

Buffer Name

The name of the target `buffer~` object

### channelstart `(int, get/set)`

*First Channel in Buffer To Write*

First Channel in Buffer To Write

The 0-based channel index to which to write array values.

Default: `0`

### framelength `(int, get/set)`

*Number of Frames to Write To Buffer*

Number of Frames to Write To Buffer

The number of samples (per channel) to write from the array values.

Default: `-1`

### frameoffset `(int, get/set)`

*Frame Offset into Buffer*

Frame Offset into Buffer

The 0-based frame offset to which to write array values.

Default: `0`

### resize `(int, get/set)`

*Resize Buffer To Fit Data*

Resize Buffer To Fit Data

When enabled, the buffer will be resized to accommodate the incoming data.

Default: `0`

## See Also

- [array](array.md)
- [array.frombuffer](array.frombuffer.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
