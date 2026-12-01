# string.frombytes

**Module:** max · **Category:** String

> Construct a new string object from bytes (ints)

Construct a new string object from bytes (ints). Similar to `itoa`.

**Tags:** string

## Inlets

- **0**: chars (list) in
- **1**: chars (list) in

## Outlets

- **0**: string out

## Messages

### `bang`

Trigger output

Output the previously composed string

### `int ARG_NAME_0`

Convert a byte (int) to a string

The byte received will be interpreted as a (one-byte long) UTF-8 string.

### `float ARG_NAME_0`

Convert a byte to a string

The floating-point number received will be truncated, and then interpreted as a (one-byte long) UTF-8 string.

### `list ARG_NAME_0`

Convert a list to a string

The list will be interpreted as a series of bytes comprising a UTF-8 string.

### `anything ARG_NAME_0`

Convert a list to a string

The list will be interpreted as a series of bytes comprising a UTF-8 string.

## See Also

- [string](string.md)
- [string.bytes](string.bytes.md)
- [string.fromsymlist](string.fromsymlist.md)
- [string.fromutf8](string.fromutf8.md)
- [string.toarray](string.toarray.md)
- [string.tolist](string.tolist.md)
- [string.utf8](string.utf8.md)
