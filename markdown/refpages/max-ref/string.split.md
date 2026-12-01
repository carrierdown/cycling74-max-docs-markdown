# string.split

**Module:** max · **Category:** String

> Split a string object

Two new string objects will be generated from the characters in the incoming string, one from the beginning up to the split point (0-indexed, but not including the split point character itself), and one from the split point to the end.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: string &lt; of split point
- **1**: string &gt;= of split point

## Arguments

### split-point `int` *(optional)*

Split point

The 0-based index of the first character of the right-hand output string.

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

Split point

The 0-based index of the first character of the right-hand output string.

### `string ARG_NAME_0`

Reverse a string

Output the string with characters in reverse order.

## See Also

- [string](string.md)
- [zl.slice](zl.slice.md)
