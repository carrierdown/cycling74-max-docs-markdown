# array.median

**Module:** max · **Category:** Array

> Calculate the median of the numerical elements of an array

The median is the value halfway between the minimum and maximum of the set of numerical elements. Non-numerical elements (symbols, arrays, strings, dictionaries) are ignored.

**Tags:** array

## Inlets

- **0**: array in
- **1**: array in

## Outlets

- **0**: result out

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

Calculate the median

A single floating-point number will be sent from the object's outlet. Non-numerical elements are ignored in the calculation.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### evenmode `(int, get/set)`

*Even Length Behavior*

Even Length Behavior

Determines how the `array.median` object behaves When the incoming array has an even number of entries.

Default: `0`

Values:
- `Average` — Average value (default)
- `Low` — Lower value
- `High` — Higher value

## See Also

- [array](array.md)
- [array.min](array.min.md)
- [array.max](array.max.md)
- [array.mean](array.mean.md)
- [array.mode](array.mode.md)
- [array.stddev](array.stddev.md)
- [zl.median](zl.median.md)
