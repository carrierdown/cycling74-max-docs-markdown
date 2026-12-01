# array.replace

> Replace elements in an array

TEXT_HERE

**Tags:** TEXT_HERE

## Inlets

- **0**: replacement array
- **1**: base array
- **2**: replacement start index (0-based, -1 = bypass)

## Outlets

- **0**: array out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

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

### `array array-value`

Replace elements

In the right inlet, set the start index at which to replace elements (0-based). In the middle inlet, set an array to operate upon (the base array). In the left inlet, an array will trigger output of the base array with elements replaced by the elements of the incoming array (the replacement array), beginning at the start index. An index of -2 will ignore the replacement array and output a copy of the base array. An index of -1 will ignore the base array and output a copy of the replacement array.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in2 ARG_NAME_0`

TEXT_HERE

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.foreach](array.foreach.md)
- [array.map](array.map.md)
- [array.remove](array.remove.md)
