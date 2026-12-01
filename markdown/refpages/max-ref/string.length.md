# string.length

**Module:** max · **Category:** String

> Determine the length of a string object

The length is the number of UTF-8 characters in the string, and might be different from the count of bytes in the string.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: length out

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

### `clear`

Clear the string

The previously stored string will be cleared, and the length reset to 0.

### `string ARG_NAME_0`

Calculate the length

The number of characters in the UTF-8 string will be sent to the outlet. As a UTF-8 character can require up to 4 bytes, the length may differ from the count of bytes in the string.

## See Also

- [string](string.md)
- [zl.len](zl.len.md)
