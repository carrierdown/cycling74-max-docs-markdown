# string.trimend

**Module:** max · **Category:** String

> Trim whitespace from the end of a string object

Whitespace at the beginning of the string is ignored. Whitespace includes space, tab and newline characters.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: trimmed string out

## Messages

### `bang`

Trigger output

Reprocess previously received string and trigger output.

### `int ARG_NAME_0`

Convert an integer to a string.

Convert an incoming integer to a string, then process as described for the `string` message.

### `float ARG_NAME_0`

Convert a floating-point number to a string.

Convert an incoming floating-point number to a string, then process as described for the `string` message.

### `list ARG_NAME_0`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `anything ARG_NAME_0`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `string ARG_NAME_0`

Trim trailing whitespace

Whitespace at the beginning of the string is ignored (see `string.trimstart` and `string.trim`). Whitespace includes space, tab and newline characters.

## See Also

- [string](string.md)
- [string.trim](string.trim.md)
- [string.trimstart](string.trimstart.md)
