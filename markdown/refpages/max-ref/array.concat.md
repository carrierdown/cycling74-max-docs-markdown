# array.concat

**Module:** max · **Category:** Array

> Concatenate two array objects

The data in the array received in the right inlet will be appended to the data in the array received in the left inlet and a new array will be output. The original array objects are not modified.

**Tags:** array

## Inlets

- **0**: left array in will be concatenated with the right array
- **1**: set right array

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

### `array array-value`

Concatenate an array.

In the right inlet, the array is stored and no output is generated. In the left inlet, the contents of the array are concatenated with the contents of any array received in the right inlet, and a new array is sent to the outlet.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.push](array.push.md)
- [array.unshift](array.unshift.md)
- [append](append.md)
- [prepend](prepend.md)
