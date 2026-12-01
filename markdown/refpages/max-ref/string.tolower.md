# string.tolower

**Module:** max · **Category:** String

> Convert uppercase characters in a string object to lowercase

Note that this only works for ASCII letters, not for complex UTF-8 characters.

**Tags:** string

## Inlets

- **0**: string in

## Outlets

- **0**: lowercase string out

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

Convert string to lowercase.

When sent to the left inlet, a string will be converted to lowercase and sent out the left outlet.

## See Also

- [string](string.md)
- [string.toupper](string.toupper.md)
