# string.fromsymlist

**Module:** max · **Category:** String

> Construct a new string from a list of symbols

The individual symbols are concatenated together to create a new string, without any separator.

**Tags:** string

## Inlets

- **0**: symbol list in

## Outlets

- **0**: string out

## Messages

### `bang`

Trigger output

Reprocess previously received values and trigger output.

### `int value`

Not processed.

The `string.fromsymlist` object works on lists and will not handle ints.

### `float value`

Not processed.

The `string.fromsymlist` object works on lists and will not handle floats.

### `list list-value`

Convert a list to a string.

Treat each element of the list as a symbol, concatenating these symbols together to form a new string.

### `anything list-value`

Convert a list to a string.

Treat each element of the list as a symbol, concatenating these symbols together to form a new string.

## See Also

- [string](string.md)
- [string.bytes](string.bytes.md)
- [string.frombytes](string.frombytes.md)
- [string.fromutf8](string.fromutf8.md)
- [string.toarray](string.toarray.md)
- [string.tolist](string.tolist.md)
- [string.utf8](string.utf8.md)
