# array.insert

**Module:** max · **Category:** Array

> Insert elements into an array object

Elements can be inserted at the beginning, the end, or in the middle, based on the index specified (0-based).

**Tags:** array

## Inlets

- **0**: array in
- **1**: position in array to extract
- **2**: position in array to insert

## Outlets

- **0**: inserted element of the array

## Arguments

### index `int` *(optional)*

insert

The index at which to insert elements into incoming arrays. By default, this is 0 (insert before the first element).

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

Insert specified element(s)

In the middle inlet, an element or multiple elements can be specified for insertion. In the left inlet, the provided elements will be inserted into the incoming array at the specified index, and the resulting array sent to the output.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in2 index`

Set index

Set the index at which to insert an element or elements into an incoming array object. Indices begin at 0 for the first element, and elements are inserted *previous* to the specified index. However, negative indices can also be to insert *after* elements, counting from the back of the array -- an index of `-1` will insert elements at the end of the array, a la `array.concat`.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.concat](array.concat.md)
- [array.index](array.index.md)
- [zl.mth](zl.mth.md)
- [zl.nth](zl.nth.md)
