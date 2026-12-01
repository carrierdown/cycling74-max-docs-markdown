# string.substring

**Module:** max · **Category:** String

> Generate a new string from a range of characters in an incoming string

`string.substring` is similar to `string.slice`, but doesn't conform to the JavaScript String.slice() behavior.

In particular, the subarray is extracted from `subarray-start` to `subarray-end` inclusively (`string.slice` slices from `slice-start` to `slice-end - 1` exclusively). Unlike `string.slice`, reverse slices are permitted. ********

**Tags:** string

## Inlets

- **0**: string in
- **1**: substring indices (0-based)

## Outlets

- **0**: substring out

## Arguments

### substring-indexes `list` *(optional)*

Substring indexes

Set the range to extract when a string is received in the leftmost inlet. Negative values index from the end of the string, and a single value on its own implicitly stretches to the end of the string. If the end of the range is before the start, then the elements of the range will be reversed.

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

### `string ARG_NAME_0`

Output a substring of this string.

Set the range of values to output using the second inlet or the object arguments.

## See Also

- [string](string.md)
- [string.slice](string.slice.md)
