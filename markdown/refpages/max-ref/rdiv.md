# !/

**Module:** max · **Category:** Math

> Divide input from a number

Divides a number by the incoming value. Functions like the `/` object, but the inlets' functions are reversed.

**Tags:** Max, math

## Inlets

- **0**: Right Operand in Left Inlet!
- **1**: Left Operand in Right Inlet!

## Outlets

- **0**: Quotient Out

## Arguments

### divisor `number` *(optional)*

The initial divisor value

Sets an initial value for the divisor. If there is no argument, the divisor is set to 1 initially. A float argument causes the numbers to be divided as floats.

Division by 0 is not allowed. Int division by 0 will have the same result as dividing by 1. Float division by 0 will always cause an output of -2^31.

## Messages

### `bang`

Performs the division with current values

In left inlet: Performs the division with the numbers currently stored.

### `int input`

Divide the stored value with divisor input

Stores the value as the divisor (the number to be divided into the number in the right inlet) and produces output.

### `float input`

See the `int` message

Converted to `int`, unless `!/` has a float argument.

### `ft1 input`

See the `in1` message

Converted to `int`, unless `!/` has a float argument.

### `in1 input`

Store a dividend

Numbers received in the right inlet are divided by numbers received in the number in the left inlet.

## See Also

- [/](/.md)
- [expr](expr.md)
