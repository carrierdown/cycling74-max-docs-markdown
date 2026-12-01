# string.slice

**Module:** max · **Category:** String

> Generate a new string from a range of characters in an incoming string

`string.slice` is similar to `string.substring`, but attempts to conform to the JavaScript String.slice() behavior.

In particular, the slice is from `slice-start` to `slice-end - 1` ( `string.substring` slices from `slice-start` to `slice-end` inclusively). Unlike `string.substring`, reverse slices are not permitted. ******** Unlike the JS String.slice(), `string.slice` will accept an optional `0` as a 2nd range argument to indicate that the slice should extend to the end of the array.

**Tags:** TEXT_HERE

## Inlets

- **0**: string in
- **1**: slice indices (0-based)

## Outlets

- **0**: sliced string out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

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

Output a sliced Array in a new array

Set the range of values to output using the second inlet or the object arguments.

## See Also

- [string](string.md)
- [string.substring](string.substring.md)
