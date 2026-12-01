# string.replace

**Module:** max · **Category:** String

> Replace the first instance of a substring with a substitution string

Will only replace the first instance of the substring, if any. To replace all occurences of a given string, use `string.replaceall`.

**Tags:** string

## Inlets

- **0**: string in
- **1**: search string
- **2**: replacement string

## Outlets

- **0**: string out

## Arguments

### search string `anything` *(optional)*

look for this string

### replacement `anything` *(optional)*

replace with this string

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

### `string ARG_NAME_0`

Search and substitute within this string

Search this string for a given substring and, when found, replace it with the given substitution. Stop after the first substring. To replace all occurences of a given string, use `string.replaceall`.

## See Also

- [string](string.md)
- [string.replaceall](string.replaceall.md)
