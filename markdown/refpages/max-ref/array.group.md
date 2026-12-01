# array.group

**Module:** max · **Category:** Array

> Output an array when it reaches a certain size

Outputs an array after the number of elements specified by the group size are received. Incoming arrays larger than the group size are split into multiple output arrays.

**Tags:** array

## Inlets

- **0**: array in
- **1**: number of elements to group (currently 0)

## Outlets

- **0**: grouped array

## Arguments

### initial-size `int` *(optional)*

Size of grouped array

Specifies a number of elements from incoming arrays to be grouped and output.

## Messages

### `bang`

Trigger output

Immediately outputs current array (even if it hasn't reached the maximum size).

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

Store and output elements

Append elements to the output array. When the output array reaches the size specified as an argument (or as an `int` in the right inlet), it will be sent from the outlet. Upon output, the output array is reset to length 0.

### `clear`

Clear output array

Resets the length of the output array to 0

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 array-size`

Size of grouped array

Specifies a number of elements from incoming arrays to be grouped and output.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.iter](array.iter.md)
- [array.stream](array.stream.md)
- [array.tuplewise](array.tuplewise.md)
- [zl.group](zl.group.md)
- [zl.iter](zl.iter.md)
