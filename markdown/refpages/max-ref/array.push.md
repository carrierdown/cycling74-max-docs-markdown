# array.push

**Module:** max · **Category:** Array

> Add one or more elements to the end of an array

The base array is sent to the right inlet, which clears any elements sent to the left inlet. Additional elements are sent to the left inlet, and can be repeatedly placed at the end of the output array, without the user needing to update the array in the right inlet. Unlike the JavaScript implementation, the input array is not changed in place.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: pushed array out

## Messages

### `bang`

Trigger output

Reprocess previously received array and trigger output.

### `int ARG_NAME_0`

Push an integer value

In the left inlet, the integer value will be added to the end of the base array and the result will be output. In the right inlet, convert an incoming integer to an array and replace the base array.

### `float ARG_NAME_0`

Push a floating-point value

In the left inlet, the floating-point value will be added to the end of the base array and the result will be output. In the right inlet, convert an incoming floating-point value to an array and replace the base array.

### `list ARG_NAME_0`

Push a list

In the left inlet, the list will be added to the end of the base array and the result will be output. In the right inlet, convert an incoming list to an array and replace the base array.

### `anything ARG_NAME_0`

Push a list

In the left inlet, the list will be added to the end of the base array and the result will be output. In the right inlet, convert an incoming list to an array and replace the base array.

### `array ARG_NAME_0`

Push an array

In the left inlet, the array will be added to the end of the base array and the result will be output. In the right inlet, replace the base array with the incoming array.

### `clear`

Reset the internal state of the object.

All internal arrays will be cleared.

### `dictionary ARG_NAME_0`

Push a dictionary

In the left inlet, the dictionary will be added to the end of the base array and the result will be output. In the right inlet, wrap the dictionary in an array, and replace the base array.

### `string ARG_NAME_0`

Push a string

In the left inlet, the string will be added to the end of the base array and the result will be output. In the right inlet, wrap the string in an array, and replace the base array.

## Attributes

### wrapmode `(int, get/set)`

*Wrap elements in array*

Wrap elements in array

When enabled, elements arriving at the left inlet will be wrapped in an array before being pushed. By default, elements are pushed unwrapped.

Default: `0`

## See Also

- [array](array.md)
- [array.concat](array.concat.md)
- [array.pop](array.pop.md)
- [array.shift](array.shift.md)
- [array.unshift](array.unshift.md)
- [zl.queue](zl.queue.md)
- [zl.stack](zl.stack.md)
