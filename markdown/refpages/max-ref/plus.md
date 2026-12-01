# +

**Module:** max · **Category:** Math

> Add two numbers, output the result

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left + Right

## Arguments

### initial `int or float` *(optional)*

Initial value to add

Sets the initial value, to be added to a number received in the left inlet. A float argument causes the numbers to be added as floats.

## Messages

### `bang`

Output most recent calculation

In left inlet: Performs the addition with the numbers currently stored. If there is no argument, `+` initially holds `0`.

### `int input`

Add and cause output

The number is added to the number in the right inlet, and the result is sent out the outlet.

### `float input`

Add and cause output

Converted to `int`, unless `+` has a float argument.

### `in1 value-added-to`

Set value to add

The number is stored for addition to a number received in the left inlet.

### `set set-input`

Add with no output

In left inlet: The word `set`, followed by a number, adds that number to the number in the right inlet but nothing is sent out. A subsequent `bang` sends out the result.

### `list input`

Set values and output sum

In left inlet: The first number is added to the second number, and the result is sent out the outlet.

## See Also

- [expr](expr.md)
