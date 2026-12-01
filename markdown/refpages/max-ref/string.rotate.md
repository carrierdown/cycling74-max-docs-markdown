# string.rotate

**Module:** max · **Category:** String

> Rotate the characters within a string object

Positive values rotate right, negative rotate left.

**Tags:** string

## Inlets

- **0**: string to rotate
- **1**: positions to rotate (negative to rotate left)

## Outlets

- **0**: string out

## Arguments

### rotations `int` *(optional)*

positions to rotate

## Messages

### `bang`

Trigger output

Reprocess previously received values and trigger output.

### `int value`

Convert an integer to a string.

Convert an incoming integer to a string, then process as described for the `string` message.

### `float value`

Convert a floating-point number to a string.

Convert an incoming floating-point number to a string, then process as described for the `string` message.

### `list list-value`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `anything list-value`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `in1 ARG_NAME_0`

Positions to rotate

Positive numbers rotate right, negative numbers rotate left.

### `string ARG_NAME_0`

Rotate the characters in this string.

Characters will wrap back around, so rotating "string" by 2 will result in "ngstri".

## See Also

- [string](string.md)
- [array.rotate](array.rotate.md)
- [zl.rot](zl.rot.md)
