# pow

**Module:** max · **Category:** Math

> Computes input to the nth power

Raises the base value (set in the left inlet) to the power of the exponent (set in the right inlet).

**Tags:** Max, Math

## Inlets

- **0**: Raise X...
- **1**: ...To Y

## Outlets

- **0**: Result of X ^ Y

## Arguments

### exponent `float or int` *(optional)*

Exponent value

Sets the exponent value. The default value is 0.

## Messages

### `bang`

Output most recent calculation

Causes `pow` to output the most recent value it has calculated.

### `int input`

Function depends on inlet

In left inlet: Sets the exponent. In right inlet: Sets the base value.

### `float input`

Function depends on inlet

In left inlet: Sets the exponent. In right inlet: Sets the base value.

### `list base exponent`

Set both base and exponent

A list consisting of the base-value followed by the exponent-value will cause `pow` to output the base-value raised to the power of the exponent.

### `ft1 exponent`

Sets the exponent

Sets the exponent.

## See Also

- [expr](expr.md)
- [>>](>>.md)
- [<<](<<.md)
