# abs

**Module:** max · **Category:** Math

> Calculate an absolute value

Outputs the absolute (non-negative) value of any given number. Floats will be output only if the argument to `abs` is a float.

**Tags:** Max, Math

## Inlets

- **0**: Input for Absolute Value

## Outlets

- **0**: Absolute Value of Input

## Arguments

### format `number` *(optional)*

Output format

Float argument forces a float output.

## Messages

### `int input`

Output the absolute value

The absolute (non-negative) value of the input is sent out the output.

### `float input`

Output the absolute value

Converted to `int`, unless `abs` has a float argument.

## See Also

- [expr](expr.md)
