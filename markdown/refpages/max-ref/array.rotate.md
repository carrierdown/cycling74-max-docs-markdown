# array.rotate

**Module:** max · **Category:** Array

> Rotate the elements in any array object

Move elements forward or backwards in the array. Values will wrap around.

Positive values rotate forwards, pushing values towards the end of the array. Values pushed past the last index will wrap around to the beginning of the array. Negative values rotate backwards, moving values towards the start of the array. A value of 0 will perform no rotation.

**Tags:** array

## Inlets

- **0**: array to rotate
- **1**: positions to rotate (negative to rotate left)

## Outlets

- **0**: array out

## Arguments

### rotation amount `int`

Initial rotation.

Number of positions to rotate. Negative to rotate left.

## Messages

### `bang`

Trigger output

Reprocess previously received arrays and trigger output.

### `int value`

Convert an integer to an array.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float value`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `array ARG_NAME_0`

Rotate the array a given number of positions.

Use the second inlet or an initial argument to set the number of positions to rotate. Positive values rotate forwards, pushing values towards the end of the array. Values pushed past the last index will wrap around to the beginning of the array. Negative values rotate backwards, moving values towards the start of the array. A value of 0 will perform no rotation.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 ARG_NAME_0`

Set the amount to rotate.

Positive values rotate forwards, pushing values towards the end of the array. Values pushed past the last index will wrap around to the beginning of the array. Negative values rotate backwards, moving values towards the start of the array. A value of 0 will perform no rotation.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [zl.rot](zl.rot.md)
