# array.shift

**Module:** max · **Category:** Array

> Remove an element from the beginning of an array

Set the array to shift, then send bangs repeatedly to output the elements of the array one at a time. The remainder of the array is sent out the right outlet, and a bang is sent out the leftmost outlet when the array is empty.

Send an array to the right inlet to set the array to shift. Then, as you send bangs to the first inlet, the object will output the first element of the array, removing the element each time, until the array is empty. Unlike the JavaScript implementation, the input array is not changed in place.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: array is empty bang
- **1**: shifted element
- **2**: shifted array out

## Messages

### `bang`

Trigger output

Remove the first element from the stored array and output it, sending the remainder out the rightmost outlet.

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

TEXT_HERE

### `clear`

TEXT_HERE

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### wrapmode `(int, get/set)`

*Wrap elements in array*

Wrap elements in array

TEXT_HERE

Default: `0`

## See Also

- [array](array.md)
- [array.concat](array.concat.md)
- [array.pop](array.pop.md)
- [array.push](array.push.md)
- [array.unshift](array.unshift.md)
- [zl.queue](zl.queue.md)
- [zl.stack](zl.stack.md)
