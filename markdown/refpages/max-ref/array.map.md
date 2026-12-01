# array.map

**Module:** max · **Category:** Array

> Perform an operation on every element of an array object, replacing elements in-place

Each element of an incoming array will be output sequentially. After processing the element, it should be passed back into the right inlet of the `array.map` object, replacing the element in the array. When iteration is complete, the substituted array will be output.

**Tags:** array

## Inlets

- **0**: array in
- **1**: map response

## Outlets

- **0**: mapped array out
- **1**: mapping entry output
- **2**: element index

## Messages

### `bang`

Trigger output

Reprocess previously received array and trigger output.

### `int ARG_NAME_0`

Convert an integer to an array.

In the left inlet, convert an incoming integer to an array, then process as described for the `array` message. In the right inlet, the incoming value will replace the last-output array element and either trigger the next phase of the iteration, or, if the iteration is complete, cause output of the mapped array.

### `float ARG_NAME_0`

Convert a floating-point number to an array.

In the left inlet, convert an incoming floating-point number to an array, then process as described for the `array` message. In the right inlet, the incoming value will replace the last-output array element and either trigger the next phase of the iteration, or, if the iteration is complete, cause output of the mapped array.

### `list ARG_NAME_0`

Convert a list to an array.

In the left inlet, convert an incoming list to an array, then process as described for the `array` message. In the right inlet, the incoming value will replace the last-output array element and either trigger the next phase of the iteration, or, if the iteration is complete, cause output of the mapped array.

### `anything ARG_NAME_0`

Convert a list to an array.

In the left inlet, convert an incoming list to an array, then process as described for the `array` message. In the right inlet, the incoming value will replace the last-output array element and either trigger the next phase of the iteration, or, if the iteration is complete, cause output of the mapped array.

### `array ARG_NAME_0`

Iterate elements and perform an operation on each one

In the left inlet, an incoming array will trigger the output of each element sequentially, as a series of individual messages. The element index will be output from the rightmost outlet, and the element value from the middle outlet. Each of these messages can be processed (synchronously or asynchronously) and then returned to the `array.map` object's right inlet. In the right inlet, the incoming value will replace the last-output array element and either trigger the next phase of the iteration, or, if the iteration is complete, cause output of the mapped array.

### `cancel ARG_NAME_0`

Cancel array mapping.

Cancels the currently active mapping operation. The `array.map` object will now be ready to start mapping a new array.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

In the left inlet, wrap an incoming dictionary object in an array, then process as described for the `array` message. In the right inlet, the incoming value will replace the last-output array element and either trigger the next phase of the iteration, or, if the iteration is complete, cause output of the mapped array.

### `string ARG_NAME_0`

Wrap a string object in an array.

In the left inlet, wrap a string object in an array, then process as described for the `array` message. In the right inlet, the incoming value will replace the last-output array element and either trigger the next phase of the iteration, or, if the iteration is complete, cause output of the mapped array.

## See Also

- [array](array.md)
- [array.filter](array.filter.md)
- [array.reduce](array.reduce.md)
