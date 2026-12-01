# array.wrap

**Module:** max · **Category:** Array

> Wrap an array inside of an array

Among other things, you can use wrapped arrays in conjunction with `array.concat` to create multidimensional arrays.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: wrapped array out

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

Wrap an array

Wrap an array in an array, then send it to the outlet.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.push](array.push.md)
- [array.unshift](array.unshift.md)
