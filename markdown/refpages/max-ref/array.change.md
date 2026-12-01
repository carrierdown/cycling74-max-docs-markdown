# array.change

**Module:** max · **Category:** Array

> Detect array changes

Output an array if the order or value of the elements if different from the previous.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: 1 if different, 0 if identical
- **1**: 1 if different, 0 if equivalent

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Trigger output

Reprocess previously received arrays and trigger output.

### `int value`

Convert an integer to an array.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float value`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `array array-value`

Compare an array.

Compare an array. In the right inlet, the array is stored and no output is generated. In the left inlet, the array is compared to the previous array received in the left inlet, or to any array received in the right inlet since any previous array was received in the left inlet. If the arrays are different, the incoming array will be output from the left inlet. A result (0/1) is sent to the right outlet, depending on whether the two arrays were the same or different.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### unordered `(int, get/set)`

*Ignore Order*

Ignore Order

When comparing arrays, the order of elements is normally taken into account. When enabled, comparison will be performed without regard for the element order, such that [ 1, 2, 3 ] and [ 2, 3, 1 ] are considered equivalent.

Default: `0`

## See Also

- [array](array.md)
- [array.compare](array.compare.md)
- [dict.compare](dict.compare.md)
- [zl.change](zl.change.md)
