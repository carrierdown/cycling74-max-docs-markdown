# array

**Module:** max · **Category:** Array

> Create or duplicate an array object

Create or duplicate a named array object.

**Tags:** array

## Inlets

- **0**: messages in
- **1**: set array value, messages in

## Outlets

- **0**: arrayobj out
- **1**: atoms out
- **2**: dumpout

## Arguments

### value `atoms` *(optional)*

Array contents

The initial contents of the array can be supplied as a Max list.

## Messages

### `bang`

Trigger output

Output the current array.

### `int value`

Convert an integer to an array

Convert an integer to an array. The integer will be placed inside of an array, which will be sent to the outlet.

### `float value`

Convert a floating-point number to an array

Convert a floating-point number to an array. The floating-point number will be placed inside of an array, which will be sent to the outlet.

### `list list-value`

Convert a list to an array

Convert a list to an array. The contents of the list will be placed inside the array, which will be sent to the outlet.

### `anything list-value`

Convert a list to an array

Convert a list to an array. The contents of the list will be placed inside the array, which will be sent to the outlet.

### `append value`

Append a value to the end of the current array

Append a value to the end of the current array. The array will not be output in response to this message. Use `bang` to force output.

### `array ARG_NAME_0`

Make a copy of an array

Make a copy of an array. The incoming array will be cloned and passed to the outlet.

### `atoms`

Output the current array as a list

Output the current array as a list out of the `array` objects middle outlet. The elements of the array will be output as a Max list.

### `clear`

Clear the current array

Clear the current array. The (now empty) array will not be output in response to this message. Use `bang` to force output.

### `delete index`

Delete an entry in the array

Delete an entry in the array. The indexed element will be removed from the array (indices are 0-based). The array will not be output in response to this message. Use `bang` to force output.

### `dictionary dictionary-value`

Wrap a dictionary in an array

Wrap a dictionary in an array. The dictionary will be placed inside of an array, which will be sent to the outlet.

### `get index`

Get an array element

Get an array element. The element will be passed to the rightmost outlet in the form `get [index] [value]`.

### `insert index value`

Insert a value into the current array

Insert a value into the current array. A new array element will be created at the index provided, with the supplied value. Any existing array elements will be shifted to make room for the new element. The array will not be output in response to this message. Use `bang` to force output.

### `prepend value`

Place a new entry at the start of the current array

Place a new entry at the start of the current array. The array will not be output in response to this message. Use `bang` to force output.

### `replace index value`

Replace a value in the current array

Replace a value in the current array at an existing index. The array will not be output in response to this message. Use `bang` to force output.

### `reserve number-of-entries`

Reserve memory for a provided number of entries (doesn't resize array)

Reserve memory for a provided number of entries (doesn't resize array). This is rarely needed, as the object manages its own memory and grows as necessary. If the desired array size is known, and re-allocation of the array needs to be avoided, this message can be used to ensure that the `array` object is pre-allocated to the desired size.

### `shrink`

Reduce memory usage to the current array object length

Reduce memory usage to the current array object length. This is rarely needed. The `array` object does not automatically shrink if its contents are removed or cleared, this message can be used to ensure that the object doesn't use more resources than necessary.

### `string string-value`

Wrap a string in an array

Wrap a string in an array. The string will be placed inside of an array, which will be sent to the outlet.

## Attributes

### name `(symbol, get/set)`

*Array Name*

The name of the output array

Like dictionary and string objects, or like Jitter matrices, `array` objects can have names. These can be used to reference them from Javascript or from another `array` object.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

TEXT_HERE

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

TEXT_HERE

Default: `1`

### size `(int, get)`

The size of the current array (read-only)

The size refers to the number of elements in the array.

## See Also

- [dict](dict.md)
- [string](string.md)
- [array.change](array.change.md)
- [array.compare](array.compare.md)
- [array.concat](array.concat.md)
- [array.every](array.every.md)
- [array.filter](array.filter.md)
- [array.flatten](array.flatten.md)
- [array.foreach](array.foreach.md)
- [array.frombuffer](array.frombuffer.md)
- [array.group](array.group.md)
- [array.index](array.index.md)
- [array.indexmap](array.indexmap.md)
- [array.indexof](array.indexof.md)
- [array.iter](array.iter.md)
- [array.join](array.join.md)
- [array.length](array.length.md)
- [array.map](array.map.md)
- [array.pop](array.pop.md)
- [array.push](array.push.md)
- [array.reduce](array.reduce.md)
- [array.remove](array.remove.md)
- [array.reverse](array.reverse.md)
- [array.rotate](array.rotate.md)
- [array.routepass](array.routepass.md)
- [array.scramble](array.scramble.md)
- [array.sect](array.sect.md)
- [array.shift](array.shift.md)
- [array.slice](array.slice.md)
- [array.some](array.some.md)
- [array.sort](array.sort.md)
- [array.split](array.split.md)
- [array.stream](array.stream.md)
- [array.subarray](array.subarray.md)
- [array.thin](array.thin.md)
- [array.tobuffer](array.tobuffer.md)
- [array.tolist](array.tolist.md)
- [array.tostring](array.tostring.md)
- [array.tosymbol](array.tosymbol.md)
- [array.tuplewise](array.tuplewise.md)
- [array.union](array.union.md)
- [array.unique](array.unique.md)
- [array.unshift](array.unshift.md)
- [array.wrap](array.wrap.md)
