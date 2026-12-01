# array.deserialize

**Module:** max · **Category:** Array

> Parse a string, symbol or list to an array.

A string/symbol/list representing an array in JSON format (e.g. "[ 25, 50, 75, 100 ]") will be converted into an array object.

**Tags:** array

## Inlets

- **0**: array in

## Outlets

- **0**: deserializeped array out

## Messages

### `bang`

Trigger output

Reprocess previously received data and trigger output.

### `int ARG_NAME_0`

Convert an integer to an array.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float ARG_NAME_0`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list ARG_NAME_0`

Convert or parse a list to an array.

Convert or parse an incoming list to an array, then process as described for the `array` message.

### `anything ARG_NAME_0`

Convert or parse a list to an array.

Convert or parse an incoming list to an array, then process as described for the `array` message.

### `array ARG_NAME_0`

Set the output array.

An incoming array will be copied to the object's output array, which will be sent from the object's outlet.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Parse a string object to an array.

A string object will be parsed to an array of possible, then processed as described for the `array` message.

## See Also

- [array](array.md)
- [array.tolist](array.tolist.md)
- [array.tostring](array.tostring.md)
- [array.tosymbol](array.tosymbol.md)
- [dict.deserialize](dict.deserialize.md)
