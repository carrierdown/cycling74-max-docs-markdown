# string.index

**Module:** max · **Category:** String

> Output the character at an index in a string object (0-based)

Extract a character from an incoming string object, based on the index specified (0-based). Indices can be negative to refer to characters starting from the end of the string (-1 refers to the last character, -2 the next to last character, etc.).

**Tags:** string

## Inlets

- **0**: string in
- **1**: position in string to extract (0-based)

## Outlets

- **0**: nth element of the string
- **1**: string with nth element removed

## Arguments

### index `int` *(optional)*

Index

This index to look up for incoming strings. By default, this is 0 (the first character).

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

### `in1 ARG_NAME_0`

Set index

Set the index used to extract a chacter from an incoming string object. Indices begin at 0 for the first character, or can be negative to count from the end of the string.

### `string ARG_NAME_0`

Extract indexed character

Output the character of the string at the provided index.

## See Also

- [string](string.md)
- [zl.nth](zl.nth.md)
- [zl.mth](zl.mth.md)
