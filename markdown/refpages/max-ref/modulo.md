# %

**Module:** max · **Category:** Math

> Divide two numbers, output the remainder

`%` takes two numbers, divides one by the other and outputs the remainder of the division.

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left % Right

## Arguments

### initial-value `int` *(optional)*

Initial value

Sets an initial value for the divisor. If there is no argument, the divisor is set to `1` initially.

## Messages

### `bang`

In left inlet: Performs the operation with the numbers currently stored.

### `int input`

In left inlet: The number is divided by the number in the right inlet, and the remainder is sent out the outlet.

### `float input`

Converted to `int`.

### `in1 divisor`

In right inlet: The number is stored as the divisor (the number to be divided into the number in the left inlet)

In right inlet: The number is stored as the divisor (the number to be divided into the number in the left inlet) for calculating the remainder.

### `set set-input`

Sets the number to be divided without causing output (`bang` will output it).

### `list number-divided and divisor`

In left inlet: The first number is divided by the second number, and the remainder is sent out the outlet.

## See Also

- [expr](expr.md)
- [!/](!/.md)
- [/](/.md)
