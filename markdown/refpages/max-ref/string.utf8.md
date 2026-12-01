# string.utf8

**Module:** max · **Category:** String

> Iterate the UTF-8 characters in a string as integers

Multibyte characters are output as multibyte (> 127) integers.

**Tags:** string

## Inlets

- **0**: string in

## Outlets

- **0**: iterated string characters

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

Convert string to utf8

Convert string to utf8 and trigger output.

## See Also

- [string](string.md)
- [string.bytes](string.bytes.md)
- [string.frombytes](string.frombytes.md)
- [string.fromsymlist](string.fromsymlist.md)
- [string.fromutf8](string.fromutf8.md)
- [string.toarray](string.toarray.md)
- [string.tolist](string.tolist.md)
