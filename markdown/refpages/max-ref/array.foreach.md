# array.foreach

**Module:** max · **Category:** Array

> Iterate the elements of an array

Iterate the elements of an array, with index and a done-iterating bang.

**Tags:** TEXT_HERE

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: bang when finished
- **1**: element value
- **2**: element index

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

Iterate the elements of an array.

The array elements are sent out in order, along with the index of each element. A bang is output in the end, to indicate the end of the list.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.iter](array.iter.md)
- [array.stream](array.stream.md)
- [array.tuplewise](array.tuplewise.md)
- [zl.iter](zl.iter.md)
