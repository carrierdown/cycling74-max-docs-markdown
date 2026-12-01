# array.mode

**Module:** max · **Category:** Array

> Calculate the mode of the numerical elements of an array

The mode is the element or elements which appear with the highest frequency. Non-numerical elements (symbols, arrays, strings, dictionaries) are ignored.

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

Calculate the mode

One or more atoms (`int` or `float`, depending on the type of the input, will be sent from the object's outlet. Non-numerical elements are ignored in the calculation.

### `dictionary ARG_NAME_0`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string ARG_NAME_0`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.min](array.min.md)
- [array.max](array.max.md)
- [array.mean](array.mean.md)
- [array.median](array.median.md)
- [array.stddev](array.stddev.md)
