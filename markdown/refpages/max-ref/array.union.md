# array.union

**Module:** max · **Category:** Array

> Combine two arrays into a new array object containing non-duplicate entries of both arrays

Combine two arrays into a new array object containing non-duplicate entries of both arrays. For instance, the arrays [ 0, 1, 1, 2, 8 ] and [ 2, 2, 3, 3, 5 ] would become a new array [ 0, 1, 2, 8, 3, 5 ].

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: array out

## Messages

### `bang`

Trigger output

Reprocess previously received array and trigger output.

### `int ARG_NAME_0`

Convert an integer to an array.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float ARG_NAME_0`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list ARG_NAME_0`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything ARG_NAME_0`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `array ARG_NAME_0`

Compute the union of two arrays

In the left inlet, an incoming array will be compared with the right-hand array. A new array will be generated containing non-duplicate entries of both arrays, which will be output. In the right inlet, set the right-hand array.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.sect](array.sect.md)
- [array.unique](array.unique.md)
- [zl.sect](zl.sect.md)
- [zl.union](zl.union.md)
- [zl.unique](zl.unique.md)
