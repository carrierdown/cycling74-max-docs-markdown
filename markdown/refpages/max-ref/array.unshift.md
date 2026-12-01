# array.unshift

**Module:** max · **Category:** Array

> Add one or more elements to the beginning of an array

The base array is sent to the right inlet, which clears any elements send to the left inlet. Additional elements are sent to the left inlet, and can be repeatedly placed at the front of the output array, without the user needing to update the array in the right inlet. Unlike the JavaScript implementation, the input array is not changed in place.

**Tags:** TEXT_HERE

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: unshifted array out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Trigger output

Reprocess previously received array and trigger output.

### `int value`

Unshift an integer value

In the left inlet, the integer value will be added to the beginning of the base array and the result will be output. In the right inlet, convert an incoming integer to an array and replace the base array.

### `float value`

Unshift a floating-point value

In the left inlet, the floating-point value will be added to the beginning of the base array and the result will be output. In the right inlet, convert an incoming floating-point value to an array and replace the base array.

### `list list-value`

Unshift a list

In the left inlet, the list will be added to the beginning of the base array and the result will be output. In the right inlet, convert an incoming list to an array and replace the base array.

### `anything list-value`

Unshift a list

In the left inlet, the list will be added to the beginning of the base array and the result will be output. In the right inlet, convert an incoming list to an array and replace the base array.

### `array array-value`

Unshift an array

In the left inlet, the array will be added to the beginning of the base array and the result will be output. In the right inlet, replace the base array with the incoming array.

### `clear clear`

Reset the internal state of the object.

All internal arrays will be cleared.

### `dictionary dictionary-value`

Unshift a dictionary

In the left inlet, the dictionary will be added to the beginning of the base array and the result will be output. In the right inlet, wrap the dictionary in an array, and replace the base array.

### `string string-value`

Unshift a string

In the left inlet, the string will be added to the beginning of the base array and the result will be output. In the right inlet, wrap the string in an array, and replace the base array.

## Attributes

### wrapmode `(int, get/set)`

*Wrap elements in array*

Wrap elements in array

When enabled, elements arriving at the left inlet will be wrapped in an array before being unshifted. By default, elements are unshifted unwrapped.

Default: `0`

## See Also

- [array](array.md)
- [array.concat](array.concat.md)
- [array.pop](array.pop.md)
- [array.push](array.push.md)
- [array.shift](array.shift.md)
- [zl.queue](zl.queue.md)
- [zl.stack](zl.stack.md)
