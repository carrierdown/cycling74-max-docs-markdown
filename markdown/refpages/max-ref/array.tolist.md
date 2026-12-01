# array.tolist

**Module:** max · **Category:** Array

> Convert an array object to a list

Nested arrays (arrays within arrays) can be automatically flattened with the `flatten` attribute.

**Tags:** array

## Inlets

- **0**: array in

## Outlets

- **0**: list out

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

Convert an array to a list.

If the `flatten` attribute is enabled, all nested arrays will be collapsed into a single list.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### flatten `(int, get/set)`

*Flatten subarrays*

Flatten subarrays

When enabled (disabled is default), attempt to flatten subarrays in the list output. For instance, `[1, 2, 3], [4, 5, 6]` would become `1 2 3 4 5 6`, rather than a list like `obj:array:u123456789 obj:array:u987654321`.

Default: `0`

### stringmode `(int, get/set)`

*Output strings as symbols or atoms if possible*

Output strings as symbols or atoms if possible

TEXT_HERE

Default: `1`

Values:
- `Strings` — Output string objects
- `Symbols` — Output symbols
- `Atoms` — Output numbers (if the string can be parsed as a number), or symbols.

## See Also

- [array](array.md)
- [array.foreach](array.foreach.md)
- [array.iter](array.iter.md)
- [array.join](array.join.md)
- [iter](iter.md)
