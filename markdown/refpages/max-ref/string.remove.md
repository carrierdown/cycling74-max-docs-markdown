# string.remove

**Module:** max · **Category:** String

> Remove a range of characters from a string object

The range is 0-based and inclusive (a range of 2 4 removes character 2, 3 and 4 of the incoming string).

**Tags:** string

## Inlets

- **0**: string in
- **1**: remove start index (0-based)
- **2**: remove end index (0-based)

## Outlets

- **0**: string out

## Arguments

### remove-start `int` *(optional)*

The first index to remove

The range is from 0 to (the number of characters in the string - 1)

### remove-end `int` *(optional)*

The last index to remove

The range is from 0 to (the number of characters in the string - 1)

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

### `in1 remove-start`

The first index to remove

The range is from 0 to (the number of characters in the string - 1)

### `in2 remove-end`

The last index to remove

The range is from 0 to (the number of characters in the string - 1)

### `string ARG_NAME_0`

Remove a range of characters

The specified range of characters is removed, and the resulting string is sent to the outlet.

## See Also

- [string](string.md)
- [string.slice](string.slice.md)
