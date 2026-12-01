# string.trim

**Module:** max · **Category:** String

> Trim whitespace from the beginning and end of a string object

TEXT_HERE

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: trimmed string out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Trigger output

Reprocess previously received string and trigger output.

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

Trim the whitespace at the beginning and end of a string.

Trim the whitespace at the beginning and end of a string when thsat string is sent to the left inlet.

## See Also

- [string](string.md)
- [string.trimstart](string.trimstart.md)
- [string.trimend](string.trimend.md)
