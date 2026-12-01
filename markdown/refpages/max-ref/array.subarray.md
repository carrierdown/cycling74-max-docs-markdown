# array.subarray

**Module:** max · **Category:** Array

> Output a range of elements of an array object as a new array object

`array.subarray` is similar to `array.slice`, but doesn't conform to the JavaScript Array.slice() behavior.

In particular, the subarray is extracted from `subarray-start` to `subarray-end` inclusively (`array.slice` slices from `slice-start` to `slice-end - 1` exclusively). Unlike `array.slice`, reverse slices are permitted. ********

**Tags:** array

## Inlets

- **0**: array in
- **1**: subarray indices (0-based)

## Outlets

- **0**: subarray out

## Arguments

### subarray-indexes `list` *(optional)*

Subarray indexes

Set the range to extract when an array is received in the leftmost inlet. Negative values index from the end of the array, and a single value on its own implicitly stretches to the end of the array. If the end of the range is before the start, then the elements of the range will be reversed.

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

Output a subarray of this array.

Set the range of values to output using the second inlet or the object arguments.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.slice](array.slice.md)
- [zl.ecils](zl.ecils.md)
- [zl.slice](zl.slice.md)
