# array.pop

**Module:** max · **Category:** Array

> Remove an element from the end of an array

A bang sent to the left inlet will shift elements from the end of the output array (the remaining array from the right outlet and the popped element is sent via the middle outlet) until the array is empty, at which point a bang is sent from the left outlet. Unlike the JavaScript implementation, the input array is not changed in place.

**Tags:** array

## Inlets

- **0**: bang to pop off last element
- **1**: array in

## Outlets

- **0**: array is empty bang
- **1**: popped element
- **2**: popped array out

## Messages

### `bang`

Pop off the last element in an array

Pop off the last element in an array from the right inlet. The updated array will appear out the right outlet. The popped element will print out the middle outlet. If no elements are remaining in the array, a bang will be sent out the leftmost outlet.

### `int value`

Convert an integer to an array from the right inlet.

Convert an integer to an array from the right inlet, then process as described for the `array` message.

### `float value`

Convert a floating-point to an array from the right inlet.

Convert an incoming floating-point number to an array from the right inlet, then process as described for the `array` message.

### `list list-value`

Convert a list to an array from the right inlet.

Convert an incoming list to an array from the right inlet, then process as described for the `array` message.

### `anything list-value`

Convert a list to an array from the right inlet.

Convert an incoming list to an array from the right inlet, then process as described for the `array` message.

### `array array-value`

Set the internal array from the right inlet.

Set the internal array to pop from the right inlet.

### `clear`

Reset the internal state of the object.

All internal arrays will be cleared when the `clear` message is sent to the left inlet.

### `dictionary dictionary-value`

Wrap a dictionary object in an array from the right inlet.

Wrap an incoming dictionary object in an array from the right inlet, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array from the right inlet.

Wrap a string object in an array from the right inlet, then process as described for the `array` message.

## Attributes

### wrapmode `(int, get/set)`

*Wrap elements in array*

Wrap elements in array

TEXT_HERE

Default: `0`

## See Also

- [array](array.md)
- [array.concat](array.concat.md)
- [array.push](array.push.md)
- [array.shift](array.shift.md)
- [array.unshift](array.unshift.md)
- [zl.queue](zl.queue.md)
- [zl.stack](zl.stack.md)
