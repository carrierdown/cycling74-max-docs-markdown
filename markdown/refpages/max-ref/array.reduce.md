# array.reduce

**Module:** max · **Category:** Array

> Combine array elements based on a custom function

Perform an operation on every element of an array object, outputting the accumulated response.

Two of the most useful, flexible operations on an array are map (see `array.map`) and reduce. The map function performs an operation on each element of the array, returning a new array as a result. For example, a function "double" when mapped to an array might double each element. A reduce function applies some operation across the whole array, accumulating the result. A typical reduce operation would be "sum", a function that adds together all the elements of the array. In Max, the `array.reduce` object iterates over each element of the array, and you generate a result by sending the accumulated value to the right inlet.

**Tags:** array

## Inlets

- **0**: array in
- **1**: reduce response

## Outlets

- **0**: reduced value out
- **1**: accumulated value
- **2**: element value
- **3**: element index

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

Reduce to a single value with a custom function.

The object will iterate over the array, outputting each element, the index of each element, and the accumulated value. Send a value back to the rightmost inlet to accumulate the result. After iterating through each element, the object will output the final accumulated value.

### `cancel`

TEXT_HERE

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### initial `(atom, get/set)`

*Initial Accumulator Value*

Initial Accumulator Value

The value of the accumulator for the first iteration of the array (default = 0).

Default: `0`

## See Also

- [array](array.md)
- [array.filter](array.filter.md)
- [array.map](array.map.md)
- [zl.median](zl.median.md)
- [zl.sum](zl.sum.md)
