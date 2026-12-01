# array.indexmap

**Module:** max · **Category:** Array

> Reorder the elements of an array object based on an indexed map

Use an array of integers (an index map) to reorder the elements of another array.

**Tags:** array

## Inlets

- **0**: array in
- **1**: indices list

## Outlets

- **0**: array out

## Arguments

### index-map `list` *(optional)*

initial index map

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

Apply the given index map to this array.

Outputs the given array, but with the elements reordered according to the given index map. Indexes start at 0, and duplicates are allowed. For example, applying the index map [2, 1, 1, 0] to the array [A, B, C] would result in the array [C, B, B, A].

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [zl.indexmap](zl.indexmap.md)
