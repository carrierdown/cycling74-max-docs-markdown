# array.filter

**Module:** max · **Category:** Array

> Output elements of an array matching a condition

If the condition set for the object is '0' the element is excluded in the filtered array output. In the case the condition is '1' it is included in the array.

**Tags:** array

## Inlets

- **0**: array in
- **1**: filter inclusion response (0/1)

## Outlets

- **0**: filtered array out
- **1**: filter inclusion output
- **2**: element index

## Messages

### `bang`

Trigger output

Reprocess previously received arrays and trigger output.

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

Filter and sequentially output elements

In the left inlet, sending an array will trigger output of the filtered array, element value and the index element. Entries are output sequentially.

### `cancel`

TEXT_HERE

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
- [array.map](array.map.md)
- [array.reduce](array.reduce.md)
- [zl.filter](zl.filter.md)
