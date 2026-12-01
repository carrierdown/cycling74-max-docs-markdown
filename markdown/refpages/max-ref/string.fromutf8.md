# string.fromutf8

**Module:** max · **Category:** String

> Construct a new string object from UTF-8 characters, as integer values

Multibyte characters are expected to arrive as a single large value.

**Tags:** string

## Inlets

- **0**: bytes (list) in
- **1**: bytes (list) in

## Outlets

- **0**: string out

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

## See Also

- [string](string.md)
- [string.bytes](string.bytes.md)
- [string.frombytes](string.frombytes.md)
- [string.fromsymlist](string.fromsymlist.md)
- [string.toarray](string.toarray.md)
- [string.tolist](string.tolist.md)
- [string.utf8](string.utf8.md)
