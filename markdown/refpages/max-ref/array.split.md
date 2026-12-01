# array.split

**Module:** max · **Category:** Array

> Split an array object into two new array objects at a specified index

The position set as an argument or

## Inlets

- **0**: array in
- **1**: position in array to split

## Outlets

- **0**: array &lt; of split point
- **1**: array &gt;= of split point

## Arguments

### position `int` *(optional)*

Element Position

Element Index position of the array where the split will occur.

## Messages

### `bang`

Trigger output

Reprocess previously received arrays and trigger output.

### `int ARG_NAME_0`

Convert an integer to an array.

Convert an incoming integer to an array from the left inlet, then process as described for the `array` message. Set the index position where to split the array from the left inlet.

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

Split array into two separate arrays at a determined index position

In the left inlet,an array will trigger output of two separate arrays separated by a determined index position. Elements to the left of the position will be sent out the left outlet. Elements to the right of the position will be sent out the right outlet.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 ARG_NAME_0`

TEXT_HERE

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.slice](array.slice.md)
- [array.subarray](array.subarray.md)
- [zl.ecils](zl.ecils.md)
- [zl.slice](zl.slice.md)
