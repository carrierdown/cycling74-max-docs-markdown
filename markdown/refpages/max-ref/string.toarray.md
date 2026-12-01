# string.toarray

**Module:** max · **Category:** String

> Construct a new array object from a string object

Construct a new array object from a string object. An optional separator string can be used to determine how the string is split into individual array entries (default = <space>).

**Tags:** string

## Inlets

- **0**: string in
- **1**: separator string in

## Outlets

- **0**: array out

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

Clear the separator string

Clear the separator string, so that the array will contain one element: the entire string. This is not the same as setting the separator to "emptystring".

### `string ARG_NAME_0`

Create an array object from the string

In the right inlet, a string will be stored as the separator string. In the left inlet, the string will be stored and then split into array elements, using the separator string to determine the splits (the separator characters are excluded from the resulting elements). Finally, a new array containing individual string elements will be sent to the outlet. For instance, the string "peas porridge in the pot", with a separator string of " ", will generate the array `[ "peas", "porridge", "in", "the", "pot" ]`, while a separator string of ";po" would result in the array `[ "peas", "rridge in the", "t" ]`. The special separator value "emptystring" will separate on every character, resulting in an array where every element in a single character of the initial string.

## See Also

- [string](string.md)
- [string.bytes](string.bytes.md)
- [string.frombytes](string.frombytes.md)
- [string.fromsymlist](string.fromsymlist.md)
- [string.fromutf8](string.fromutf8.md)
- [string.tolist](string.tolist.md)
- [string.utf8](string.utf8.md)
