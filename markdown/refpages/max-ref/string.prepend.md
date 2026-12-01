# string.prepend

**Module:** max · **Category:** String

> Prepend a string to another string object, with an optional separator

TEXT_HERE

**Tags:** string

## Inlets

- **0**: left string in will be concatenated with the right string
- **1**: set right string
- **2**: set separator string (or 'emptystring')

## Outlets

- **0**: string out

## Arguments

### initial-string `list` *(optional)*

Initial string

An initial string to prepend to incoming strings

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

Prepend string

In the left inlet, the prepend string will be applied to an incoming string, as well as any separator placed between them, and the result will be sent to the outlet. In the middle inlet, a string can be set to be prepended to another string without triggering output. In the right inlet, an optional string separator between the string and prepend string can be set without triggering output.

## Attributes

### separator `(atom, get/set)`

TEXT_HERE

## See Also

- [string](string.md)
- [string.append](string.append.md)
- [string.concat](string.concat.md)
- [append](append.md)
- [prepend](prepend.md)
