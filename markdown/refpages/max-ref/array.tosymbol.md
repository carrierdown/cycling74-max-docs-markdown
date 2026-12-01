# array.tosymbol

**Module:** max · **Category:** Array

> Convert an array object to a symbol

This object is particularly useful for visualization of an array object's contents.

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

Convert an array to a symbol.

A single symbol is output containing a serialized version of the entire array.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.tostring](array.tostring.md)
- [dict.view](dict.view.md)
- [tosymbol](tosymbol.md)
