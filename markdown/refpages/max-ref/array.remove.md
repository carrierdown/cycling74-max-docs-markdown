# array.remove

**Module:** max · **Category:** Array

> Remove a range of elements from an array object

TEXT_HERE

**Tags:** array

## Inlets

- **0**: array in
- **1**: remove start index (0-based)
- **2**: remove end index (0-based)

## Outlets

- **0**: array out

## Arguments

### index-range `list` *(optional)*

Index-range

The index range for removal includes the start index value and the end index value (0-based).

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

### `array array-value`

Remove a range of elements

In the middle inlet, set the start index for removal. In the right inlet, set the end index for removal. The index range for removal includes the start index value and the end index value (0-based). In the left inlet, setting an array will trigger output of the array with the specified range of elements removed.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 ARG_NAME_0`

TEXT_HERE

### `in2 ARG_NAME_0`

TEXT_HERE

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.slice](array.slice.md)
- [array.subarray](array.subarray.md)
- [zl.ecils](zl.ecils.md)
- [zl.slice](zl.slice.md)
