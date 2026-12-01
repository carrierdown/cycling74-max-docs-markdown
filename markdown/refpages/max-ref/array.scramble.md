# array.scramble

**Module:** max · **Category:** Array

> Randomize the order of elements in an array object

When triggered, output the scrambled array and the reordered index list.

**Tags:** array

## Inlets

- **0**: array in (trigger output)
- **1**: set array

## Outlets

- **0**: scrambled array out
- **1**: reordered indexes list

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

Scramble an array

In the right inlet, set an internal array without triggering output. In the left inlet, the contents of the array are scrambled and triggers output. The scrambled array is sent out the left outlet, and the scrambled index is sent out the right outlet.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [zl.scramble](zl.scramble.md)
