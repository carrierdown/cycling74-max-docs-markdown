# string.change

**Module:** max · **Category:** String

> Detect string changes

Output a string if it is different from the previous string received. Use the right inlet to set the test string without output.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: 1 if different, 0 if identical
- **1**: 1 if different, 0 if identical

## Arguments

### comparison-string `list` *(optional)*

Comparison string

Set the test/comparison string for comparison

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

Output a string if different from the previous string.

If the string has changed, then a 1 will be sent out the right outlet, and the string will be sent out of the left outlet. Otherwise, a 0 is sent out the right outlet only. In either case, the internal value of the previous string will update. Use the right inlet to update the value of the previous string without output.

## See Also

- [string](string.md)
- [string.compare](string.compare.md)
- [dict.compare](dict.compare.md)
- [zl.change](zl.change.md)
