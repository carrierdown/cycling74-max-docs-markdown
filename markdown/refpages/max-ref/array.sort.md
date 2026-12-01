# array.sort

**Module:** max · **Category:** Array

> Sort the elements of an array object according to a test

Each pair of entries is output, the user compares them and then passes a 1 (left is > right) or a 0 (left is <= right) to determine a final sorted order.

Similar to `array.map` and `array.reduce`, as the object iterates over the elements of the array, send a value to the rightmost inlet to finish processing each pair, until the final result is determined.

**Tags:** array

## Inlets

- **0**: array in
- **1**: sort comparison response (0/1)

## Outlets

- **0**: sorted array out
- **1**: sort comparison output 1
- **2**: sort comparison output 2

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

Sort the elements of the array.

Pairs of array elements will be output from the second and third outlets. Compare them and send the result to the rightmost inlet, sending a 1 if the left is greater than the right, or a 0 if the right is greater than or equal to the left. Finally, the object will output the sorted result. The input array is not modified, but a sorted copy is output.

### `cancel`

TEXT_HERE

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 ARG_NAME_0`

Record the comparison result.

As you compare each two elements of the array, send the comparison result to the rightmost inlet.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### simple `(int, get/set)`

*Simple sorting mode*

Simple sorting mode

TEXT_HERE

Values:
- `Off` — TEXT_HERE
- `Ascending` — TEXT_HERE
- `Descending` — TEXT_HERE

## See Also

- [array](array.md)
- [array.filter](array.filter.md)
- [array.map](array.map.md)
- [array.reverse](array.reverse.md)
- [coll](coll.md)
- [zl.sort](zl.sort.md)
