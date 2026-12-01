# array.compare

**Module:** max · **Category:** Array

> Compare two arrays for equality

Arrays are compared for their value and order.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: 1 if identical, 0 if different

## Messages

### `bang`

Compare the left and right inputs again and output the result (0/1).

Compare the left and right inputs again and output the result (0 - Unequal/ 1 - Equal)

### `int value`

Convert an integer to an array for comparison.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float value`

Convert a floating-point number to an array for comparison.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list list-value`

Convert a list to an array for comparison.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything list-value`

Convert a list to an array for comparison.

Convert an incoming list to an array, then process as described for the `array` message.

### `array array-value`

Compare an array.

Compare an array. Set the array to be compared in the right inlet without triggering output. In the left inlet, set the array to compare to and immediately trigger the array out. In the right inlet, the array is stored and no output is generated. In the left inlet, the array is compared to any array received in the right inlet and a result (0/1) is sent to the outlet.

### `dictionary dictionary-value`

Wrap a dictionary object in an array for comparison.

### `string string-value`

Wrap a string object in an array for comparison.

## Attributes

### unordered `(int, get/set)`

*Ignore Order*

Ignore Order

When comparing arrays, the order of elements is normally taken into account. When `@unordered` is set to 1, comparison will be performed without regard for the element order, such that [ 1, 2, 3 ] and [ 2, 3, 1 ] are considered equivalent.

Default: `0`

## See Also

- [array](array.md)
- [array.change](array.change.md)
- [dict.compare](dict.compare.md)
- [zl.change](zl.change.md)
