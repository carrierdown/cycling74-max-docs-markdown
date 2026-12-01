# array.random

**Module:** max · **Category:** Array

> Generate a random array of a specified length

Creates a new array object of a specified length, pre-filled with random numbers.

**Tags:** Max, Array

## Inlets

- **0**: range in (array)
- **1**: new array length

## Outlets

- **0**: filled array

## Arguments

### length `int`

Array length

The length of the generated array.

### initial-range `list` *(optional)*

Initial range

The range of random values to generate. If both values are integers, random integers will be generated, otherwise random floating-point numbers will be generated.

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

Generate a random array

A new array object will be created at the length specified by the object's first argument, or by a number received in the rightmost inlet. The object will then be filled with random values, as specified by the `range` and `seed`. An incoming array will be used as a new range. As such, only the first two integer and floating-point numbers will be used -- all other data will be interpreted as `0`.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 length`

Array length

The length of the generated array.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### mode `(int, get/set)`

*Fill Mode*

Fill Mode

TEXT_HERE

Default: `0`

Values:
- `Repeat` — TEXT_HERE
- `Repeat Last` — TEXT_HERE
- `Repeat Zero` — TEXT_HERE
- `Interpolate (Linear)` — TEXT_HERE

### range `(atom, get/set)`

*Range of Generated Values*

Range of Generated Values

The `range` can be any two numerical values, including negative values. If the `range` contains a floating-point value, the object will generate floating-point output. Otherwise, it will generate integers. A single value specifies a range between `0` and the supplied value (or `0 1` if the supplied value is also `0`).

Default: `0 1`

### seed `(int, get/set)`

*Random Seed*

Random Seed

A seed value for the random number generation. Reseeding the object with the same value will cause the same series of random numbers to be generated. A seed value of `0` will cause a new random seed to be generated.

### urn `(int, get/set)`

*Urn Mode*

Urn Mode

When generating integers (only), generate all numbers in the specified range before repeating a number. For instance, with a range of `0 5` and a length of 10, a possible result would be `[ 3, 4, 0, 1, 2, 1, 3, 2, 0, 4 ]`. Note that enabling `urn` does not automatically cause the object to generate integers -- an integer range also needs to be supplied.

Default: `0`

## See Also

- [array](array.md)
- [array.fill](array.fill.md)
- [random](random.md)
- [urn](urn.md)
