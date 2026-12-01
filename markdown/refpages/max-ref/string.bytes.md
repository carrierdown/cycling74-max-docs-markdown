# string.bytes

**Module:** max · **Category:** String

> Iterate the UTF-8 data in a string as bytes (ints)

Multibyte characters are output as a series of up to 4 bytes.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: iterated string characters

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

Output a string as a list of bytes

The UTF-8 string is decomposed into a list of bytes, and output as a Max list (ints). Multibyte characters are output as a series of up to 4 numbers.

## See Also

- [string](string.md)
- [string.frombytes](string.frombytes.md)
- [string.fromsymlist](string.fromsymlist.md)
- [string.fromutf8](string.fromutf8.md)
- [string.toarray](string.toarray.md)
- [string.tolist](string.tolist.md)
- [string.utf8](string.utf8.md)
