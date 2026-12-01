# string.indexof

**Module:** max · **Category:** String

> Search for the index of a string

Output the position of a substring within a longer string as an integer index. Output -1 if the substring cannot be found.

**Tags:** string

## Inlets

- **0**: string to search for
- **1**: string to search in

## Outlets

- **0**: index out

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

Search for this substring in a larger string.

This search is case-insensitive. Will output the position of the substring in the larger string if found, otherwise will output -1.

## See Also

- [string](string.md)
- [array.indexof](array.indexof.md)
