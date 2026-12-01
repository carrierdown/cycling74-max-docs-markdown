# array.iter

**Module:** max · **Category:** Array

> Iterate every element of an array object

Outputs each element in an array object sequentially, as a series of messages.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: iterated array members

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

Iterate elements

Output each element of the array sequentially, as a series of individual messages.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.foreach](array.foreach.md)
- [array.stream](array.stream.md)
- [array.tuplewise](array.tuplewise.md)
- [zl.iter](zl.iter.md)
