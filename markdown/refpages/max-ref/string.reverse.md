# string.reverse

**Module:** max · **Category:** String

> Reverse a string

The output string will contain the characters of the incoming string, but backward.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: reversed string out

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

Reverse a string

Output the string with characters in reverse order.

## See Also

- [string](string.md)
- [array.reverse](array.reverse.md)
- [zl.rev](zl.rev.md)
