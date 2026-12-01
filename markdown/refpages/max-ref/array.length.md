# array.length

**Module:** max · **Category:** Array

> Determine the length of an array object

Length is determined by sending a message to the left inlet.

**Tags:** array

## Inlets

- **0**: array in

## Outlets

- **0**: length out

## Messages

### `bang`

Trigger output

Reprocess previously received arrays and trigger output

### `int value`

Convert an integer to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `float value`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything array-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `array dictionary-value`

Output array legnth

Output the length of an array when and array is sent to the left inlet.

### `clear clear`

Clear array

Clear the recently stored array from the `array.legnth` object.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [zl.len](zl.len.md)
