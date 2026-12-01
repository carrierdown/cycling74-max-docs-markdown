# array.flatten

**Module:** max · **Category:** Array

> Flatten a multi-dimensional array object to a single dimension

Flattening can be simple sequential, or recursive sequential, depending on `mode`.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: flattened array out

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

Flatten array

Performs array flattening as described for the `mode` attribute, then outputs the flattened array.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### mode `(int, get/set)`

*Flatten Mode*

Flatten Mode

TEXT_HERE

Default: `0`

Values:
- `Recursive Sequential` — Flatten sequentially and recursively
- `Simple Sequential` — Flatten sequentially, only recurse one level

## See Also

- [array](array.md)
