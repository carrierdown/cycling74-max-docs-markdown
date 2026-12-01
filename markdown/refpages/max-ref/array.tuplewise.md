# array.tuplewise

**Module:** max · **Category:** Array

> Make an array of a certain size (counting iterations)

array.tuplewise accepts a number in the right inlet which specifies the length of the output array. Following the receipt of this number, the object will collect this number of elements input through the left inlet. After the array-length is complete, and with each subsequent input, the array will be output from the left outlet. An index (0-based) will be output from the right outlet along with each array sent from the left outlet, counting upward since the creation of the object, or since the last `clear` was received. Use the `clear` message to reset the index to 0.

**Tags:** array

## Inlets

- **0**: array in
- **1**: length in

## Outlets

- **0**: streamed array out
- **1**: 0-based output index since the last clear message was received

## Arguments

### array-length `int` *(optional)*

Desired array length

## Messages

### `bang`

Trigger output

Reprocess previously received arrays and trigger output

### `int value`

Convert an integer to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `float value`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything array-value`

Add a list of elements sequentially (one element at a time) to the output array.

TEXT_HERE

### `array array-value`

Output array legnth

In the right inlet, a number specifies the length of the output array. Following the receipt of this number, the object will collect this number of elements input through the left inlet. After the array-length is complete, and with each subsequent input, the array will be output from the left outlet. An index (0-based) will be output from the right outlet along with each array sent from the left outlet, counting upward since the creation of the object, or since the last `clear` was received.

### `clear`

Clear the output array.

Use the `clear` message to reset the index to 0.

### `dictionary dictionary-value`

Add a dictionary object to the output array.

TEXT_HERE

### `string string-value`

Add a string object to the output array.

TEXT_HERE

## See Also

- [array](array.md)
- [array.stream](array.stream.md)
- [zl.iter](zl.iter.md)
- [zl.queue](zl.queue.md)
