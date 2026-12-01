# string.tolist

**Module:** max · **Category:** String

> Construct a new list from a string object

An optional separator string can be used to determine how the string is split into individual list entries (default = <space>).

**Tags:** string

## Inlets

- **0**: string in
- **1**: separator string in

## Outlets

- **0**: list out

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

### `clear`

Clear the separator string

Clear the separator string, so that the output list will contain one element: the entire string. This is not the same as setting the separator to "emptystring".

### `string ARG_NAME_0`

Construct a new list from a string object.

An optional separator string can be used to determine how the string is split into individual list entries (default = <space>). The special separator value "emptystring" will separate on every character, resulting in a list where every element in a single character of the initial string.

## See Also

- [string](string.md)
- [string.bytes](string.bytes.md)
- [string.frombytes](string.frombytes.md)
- [string.fromsymlist](string.fromsymlist.md)
- [string.fromutf8](string.fromutf8.md)
- [string.toarray](string.toarray.md)
- [string.utf8](string.utf8.md)
