# array.slice

**Module:** max · **Category:** Array

> Output a range of elements of an array object as a new array object

`array.slice` is similar to `array.subarray`, but attempts to conform to the JavaScript Array.slice() behavior.

In particular, the slice is from `slice-start` to `slice-end - 1` ( `array.subarray` slices from `slice-start` to `slice-end` inclusively). Unlike `array.subarray`, reverse slices are not permitted. ******** Unlike the JS Array.slice(), `array.slice` will accept an optional `0` as a 2nd range argument to indicate that the slice should extend to the end of the array.

**Tags:** array

## Inlets

- **0**: array in
- **1**: slice indices (0-based)

## Outlets

- **0**: sliced array out

## Arguments

### slice-indeces `list` *(optional)*

Slice indeces

Set the range to slice when an array is received in the leftmost inlet. Negative values index from the end of the array, and a single value on its own implicitly stretches to the end of the array. If the end of the range is before the start, then the elements of the range will be reversed.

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

### `anything ARG_NAME_0`

TEXT_HERE

### `array ARG_NAME_0`

Output a sliced array in a new array

Set the range of values to output using the second inlet or the object arguments.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.subarray](array.subarray.md)
- [zl.ecils](zl.ecils.md)
- [zl.slice](zl.slice.md)
