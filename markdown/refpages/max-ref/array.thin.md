# array.thin

**Module:** max · **Category:** Array

> Remove duplicated entries from an array object

TEXT_HERE

**Tags:** array

## Inlets

- **0**: array in

## Outlets

- **0**: thinned array out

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

Remove duplicates

In the left inlet, the contents of the array are filtered for duplicates and a new array with no duplicates is sent to the outlet.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

TEXT_HERE

## See Also

- [array](array.md)
- [zl.thin](zl.thin.md)
