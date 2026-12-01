# array.index

**Module:** max · **Category:** Array

> Output the indexed element of an array object

Extract an element from an incoming array object, based on the index specified (0-based).

**Tags:** array

## Inlets

- **0**: array in
- **1**: position in array to extract

## Outlets

- **0**: indexed element of the array
- **1**: array with indexed element removed

## Arguments

### index `int` *(optional)*

Index

The index to look up for incoming arrays. By default, this is 0 (the first element).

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

Extract indexed element

Output the element of the array at the provided index.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 ARG_NAME_0`

Set index

Set the index used to extract an element from an incoming array object. Indices begin at 0 for the first element.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### remainder `(int, get/set)`

*Output remainder array*

Output remainder array

TEXT_HERE

Default: `1`

## See Also

- [array](array.md)
- [zl.mth](zl.mth.md)
- [zl.nth](zl.nth.md)
