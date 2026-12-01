# -

**Module:** max · **Category:** Math

> Subtract two numbers, output the result

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left - Right

## Arguments

### initial `number` *(optional)*

Initial

Sets the initial value to be subtracted from a number received in the left inlet. A float argument causes the numbers to be subtracted as floats.

## Messages

### `bang`

Output most recent calculation

In left inlet: Performs the subtraction with the numbers currently stored. If there is no argument, `-` initially holds `0`.

### `int input`

Subtract and cause output

The number in the right inlet is subtracted from the number, and the result is sent out the outlet.

### `float input`

Subtract and cause output

Converted to `int`, unless `-` has a float argument.

### `in1 value`

Set subtraction value

The number is stored, to be subtracted from, by a number received in the left inlet.

### `set input`

Subtract with no output

Sets the number to be subtracted without causing output (`bang` will output it).

### `list input`

Set values and output difference

In left inlet: The first number is subtracted from the second number, and the result is sent out the outlet.

## See Also

- [rminus](rminus.md)
- [expr](expr.md)
