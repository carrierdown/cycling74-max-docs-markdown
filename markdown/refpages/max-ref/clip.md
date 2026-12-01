# clip

**Module:** max · **Category:** Math

> Limit numbers to a range

**Tags:** Max, Math

## Inlets

- **0**: value to be constrained
- **1**: minimum value
- **2**: maximum value

## Outlets

- **0**: output value

## Arguments

### minimum `number` *(optional)*

Minimum value

The minimum value is the lower limit to the range of output values allowed. If only one argument is present, it is used as both the minimum and maximum limit. If no argument is present, the minimum and maximum limit is 0.

### maximum `number` *(optional)*

Maximum value

The maximum value is the upper limit to the range of output values allowed. If only one argument is present, it is used as both the minimum and maximum limit. If no argument is present, the minimum and maximum limit is 0.

## Messages

### `int input`

Constrain value to limits

The number is sent out the outlet, constrained within the minimum and maximum limits specified by the minimum and maximum limits. The `clip` object adapts the clipped output values to its input, so an integer input value will output an integer value regardless of the numeric type specified as an argument.

### `float input`

Constrain value to limits

The number is sent out the outlet, constrained within the minimum and maximum limits. The `clip` object adapts the clipped output values to its input, so a floating point input value will output a floating point value regardless of the numeric type specified as an argument.

### `list input`

Constrain list values to limits

Each number in the list is constrained within the minimum and maximum limits, and the constrained numbers are sent out as a list.

### `set minimum/maximum`

Set minimum and maximum limits

The word `set`, followed by two numbers, resets the minimum and maximum limits.

## Attributes

### mode `(int, get/set)`

*Boundary Mode*

Boundary Mode

When the `mode` attribute is non-zero, `clip` outputs 0 for values above its maximum or below its minimum to 0. When `mode` is disabled, `clip` constrains its input between its minimum and maximum.

Default: `0`

Values:
- `Clip` — Clip input outside minimum and maxmimum
- `Zero` — Zero input outside minimum and maxmimum

## See Also

- [maximum](maximum.md)
- [minimum](minimum.md)
- [split](split.md)
- [<](<.md)
- [<=](<=.md)
- [>](>.md)
- [>=](>=.md)
