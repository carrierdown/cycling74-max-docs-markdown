# /

**Module:** max · **Category:** Math

> Divide two numbers

Divides two numbers (according to the specified divisor assignment), and then outputs the result.

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left / Right

## Arguments

### initial `int or float` *(optional)*

Initial divisor

Sets an initial value for the divisor. If there is no argument, the divisor is set to `1` initially. A float argument causes the numbers to be divided as floats. (Division by 0 is not allowed. Int division by 0 will have the same result as dividing by 1. Float division by 0 will always cause an output of -2 ^ 31.)

## Messages

### `bang`

Output most recent calculation

In left inlet: Performs the division with the numbers currently stored.

### `int input`

Divide and output results

In left inlet: The number is divided by the number in the right inlet, and the result is sent out the outlet.

### `float input`

Divide and output results

Converted to `int`, unless `/` has a float argument.

### `in1 divisor`

Set the divisor

In right inlet: The number is stored as the divisor (the number to be divided into the number in the left inlet).

### `set input`

Divide with no output

Sets the number to be divided without causing output (`bang` will output it).

### `list input and divisor`

Set both values, output calculation

In left inlet: The first number is divided by the second number, and the result is sent out the outlet.

## See Also

- [rdiv](rdiv.md)
- [expr](expr.md)
- [%](%.md)
