# array.join

**Module:** max · **Category:** Array

> Convert an array object to a string object with an optional separator string

Join the elements of an array together to form a string. The optional separator string will be placed between each element.

**Tags:** array

## Inlets

- **0**: array in
- **1**: separator string in

## Outlets

- **0**: string out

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

Combines the elements of the array into a single string.

The optional separator string will be placed between each two elements of the array.

### `clear`

Clear the separator string.

Resets the separator string to an empty string.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.tolist](array.tolist.md)
