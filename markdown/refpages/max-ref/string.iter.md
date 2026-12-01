# string.iter

**Module:** max · **Category:** String

> Iterate the UTF-8 characters of a string object as individual symbols

TEXT_HERE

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

Iterate UTF-8 characters

A string sent to the `string.iter` inlet iterates each UTF-8 character in a string and triggers output. Each character is sent out as a separate string.

## See Also

- [string](string.md)
- [string.tolist](string.tolist.md)
- [iter](iter.md)
