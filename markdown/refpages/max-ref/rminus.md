# !-

**Module:** max · **Category:** Math

> Subtraction object (inlets reversed)

Subtracts the input from a specified value The `!-` object functions just like the `-` object, but the inlets' functions are reversed.

**Tags:** Max, math

## Inlets

- **0**: Right Operand in Left Inlet!
- **1**: Left Operand in Right Inlet!

## Outlets

- **0**: Difference Out

## Arguments

### value `int or float` *(optional)*

Initial value

Sets the initial value, to be subtracted from a number received in the left inlet. A `float` argument causes the numbers to be subtracted as floats.

## Messages

### `bang`

Output the last-used calculation

In left inlet: Performs the subtraction with the numbers currently stored. If there is no argument, `!-` initially holds 0.

### `int input`

Subtract from the argument value

In left inlet: The number is stored, and will be subtracted from a number received in the right inlet.

### `float input`

Subtract from the argument value

Converted to `int`, unless `!-` has a float argument.

### `ft1 input`

Set a new subtraction value

Converted to `int`, unless `!-` has a float argument.

### `in1 input`

Set a new subtraction value

In right inlet: The number in the left inlet is subtracted from the number, and the result is sent out the outlet.

## See Also

- [-](-.md)
- [expr](expr.md)
