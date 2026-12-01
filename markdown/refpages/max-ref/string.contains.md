# string.contains

**Module:** max · **Category:** String

> Test whether a string object contains another string

The substring can occur at any point inside the test string object.

**Tags:** string

## Inlets

- **0**: string to search in (string1)
- **1**: string to search for (string2)

## Outlets

- **0**: 1 if string1 contains string2, 0 if not

## Arguments

### search string `symbol` *(optional)*

initial string to search for (string2)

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

Search this string for the target string (string2)

Perform a case-sensitive search for the target string. Output a 1 if the string to search for is contained in the larger string, 0 if not.

## See Also

- [string](string.md)
- [string.endswith](string.endswith.md)
- [string.startswith](string.startswith.md)
