# array.indexof

**Module:** max · **Category:** Array

> Search for the index of an array element

Output the position of an array element within a longer array as an integer index (0-based). Output `-1` if the element cannot be found.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: index out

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

Set the array to search in.

This search is case-sensitive. Will output the position of the provided element (left inlet) in the larger array (right inlet) if found, otherwise will output `-1`. A multiple-element input in the left inlet will match an array (e.g. `a b c` will find index 2 of `[ 1, 2, [ a, b, c ], 4]`), but does not match a sequence of individual elements (that is, `a b c` will not find anything in `[ 1, 2, a, b, c, 4 ]`).

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### all `(int, get/set)`

*Output all matching indices*

Output all matching indices

All matching indices will be output as a list. If there are no matches, a single `-1` will be output.

Default: `0`

### offset `(int, get/set)`

*Offset in array to begin search*

Offset in array to begin search

Offsets are 0-based. If you want to sequentially search an array for an element, pass the (previous match + 1) as the offset and send a `bang` to get the next match. A `-1` will be output when there are no more matches.

Default: `0`

## See Also

- [array](array.md)
- [array.foreach](array.foreach.md)
- [zl.sub](zl.sub.md)
