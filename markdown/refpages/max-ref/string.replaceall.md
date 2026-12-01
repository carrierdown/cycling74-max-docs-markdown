# string.replaceall

**Module:** max · **Category:** String

> Replace all instances of a substring with a substitution string

**Tags:** string

## Inlets

- **0**: string in
- **1**: search string
- **2**: replacement string

## Outlets

- **0**: string out

## Arguments

### substitution-string `list` *(optional)*

Substitution-string

Substitution string to replace substrings.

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

Substitute string

In the left inlet, a string can be set for replacement and trigger output. In the right inlet, a replacement string can be set without triggering output. In the middle inlet, the string to be replaced can be set without triggering output.

## See Also

- [string](string.md)
- [string.replace](string.replace.md)
