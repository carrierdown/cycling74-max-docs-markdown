# array.fill

**Module:** max · **Category:** Array

> Generate an array of a specified length

Creates a new array object of a specified length, pre-filled with elements.

**Tags:** Max, Array

## Inlets

- **0**: array in
- **1**: new array length

## Outlets

- **0**: filled array

## Arguments

### length `int`

Array length

The length of the generated array.

### initial-contents `list` *(optional)*

Initial contents

Any data to be used to populate the array (without any initial data, the array will be filled with `0` s).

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

Create and fill an array

A new array object will be created at the length specified by the object's first argument, or by a number received in the rightmost inlet. The object will then be filled with (by default) `0`, or by the contents specifed by additional arguments to the `array.fill` object, or an incoming array in the left inlet. If the initial contents are not the same length as the output array, the `mode` will be used to determine how to handle the length discrepancy.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 length`

Array length

The length of the generated array.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### mode `(int, get/set)`

*Fill Mode*

Fill Mode

The `mode` determines how to resize data which doesn't match the length of the output array. Several options are available.

Default: `0`

Values:
- `Repeat` — Repeat elements
- `Repeat Last` — Repeat the last element
- `Repeat Zero` — Repeat zero
- `Interpolate (Linear)` — Linear-interpolate

### range `(atom, get/set)`

*Range of Generated Values*

Range of Generated Values

TEXT_HERE

Default: `0 1`

### seed `(int, get/set)`

*Random Seed*

Random Seed

TEXT_HERE

### urn `(int, get/set)`

*Urn Mode*

Urn Mode

TEXT_HERE

Default: `0`

## See Also

- [array](array.md)
- [array.expr](array.expr.md)
