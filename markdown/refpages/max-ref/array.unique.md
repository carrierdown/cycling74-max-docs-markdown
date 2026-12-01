# array.unique

**Module:** max · **Category:** Array

> Filtering duplicates and subtract arrays

Combine two arrays into a new array object containing non-duplicate entries of the first array which do not appear in the second array.

The object combines two operations: removing duplicates and filtering. Duplicate entries from the first array are removed, and then any entries in the first array that appear in the second are also removed. For instance, the arrays [ 0, 1, 1, 2, 8 ] and [ 2, 2, 3, 3, 5 ] would become a new array [ 0, 1, 8 ].

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: array out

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

### `array ARG_NAME_0`

Process the array, removing duplicates and filtering entries.

The output will be a new array containing non-duplicate entries of the first array which do not appear in the second array.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.sect](array.sect.md)
- [array.union](array.union.md)
- [zl.sect](zl.sect.md)
- [zl.union](zl.union.md)
- [zl.unique](zl.unique.md)
