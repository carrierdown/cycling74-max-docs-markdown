# string.endswith

**Module:** max · **Category:** String

> Test whether a string object ends with a substring

TEXT_HERE

**Tags:** string

## Inlets

- **0**: string in (string1)
- **1**: comparison string in (string2)

## Outlets

- **0**: 1 if string1 ends with string2, 0 if not

## Arguments

### comparison-string `list` *(optional)*

Initial string for comparison (string2)

Comparison string for comparing to the end of the first string.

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

Test whether a string object ends with a substring.

Test whether a string object ends with a substring. In the case that the comparison string matches the end of the string sent to the left inlet, a "1" will be printed out of the left outlet. A '0' will be printed if the end of the string does not match.

## See Also

- [string](string.md)
- [string.contains](string.contains.md)
- [string.startswith](string.startswith.md)
