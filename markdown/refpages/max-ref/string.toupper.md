# string.toupper

**Module:** max · **Category:** String

> Convert lowercase characters in a string object to uppercase

Note that this only works for ASCII letters, not for complex UTF-8 characters.

**Tags:** string

## Inlets

- **0**: string in

## Outlets

- **0**: uppercase string out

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

Convert lowercase characters in a string object to uppercase.

Convert lowercase characters in a string object to uppercase. Note that this only works for ASCII letters, not for complex UTF-8 characters.

## See Also

- [string](string.md)
- [string.tolower](string.tolower.md)
