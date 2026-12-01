# string.concat

**Module:** max · **Category:** String

> Concatenate two string objects

The string received in the right inlet will be appended to the string received in the left inlet, and a new string will be set to the outlet. The original string objects are not modified.

**Tags:** string

## Inlets

- **0**: left string in will be concatenated with the right string
- **1**: set right string

## Outlets

- **0**: string out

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

Concatenate two strings

In the right inlet, the string is stored and no output is generated. In the left inlet, the string is concatenated with any string received in the right inlet and a new string is sent to the outlet.

## See Also

- [string](string.md)
- [string.append](string.append.md)
- [string.prepend](string.prepend.md)
