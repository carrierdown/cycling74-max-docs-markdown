# sqrt

**Module:** max · **Category:** Math

> Square root function

Calculates and outputs the square-root of any given number.

**Tags:** Max, math

## Inlets

- **0**: Input Value X

## Outlets

- **0**: Sqrt (x)

## Arguments

### initial `int or float` *(optional)*

Initial value for calculation

An optional argument specifies the value whose square root is to be output.

## Messages

### `bang`

Output most recent calculation

Outputs the currently stored square root value.

### `int input`

Calculate square root

A given number will cause the object to output the square root of that number. A negative input has no real solution, so it causes an output of `NaN` (Not a Number).

### `float input`

Calculate square root

A given number will cause the object to output the square root of that number. A negative input has no real solution, so it causes an output of `NaN` (Not a Number).

## See Also

- [expr](expr.md)
