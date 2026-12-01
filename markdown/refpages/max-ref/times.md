# *

**Module:** max · **Category:** Math

> Multiply two numbers

Multiplies two numbers together, and outputs the result upon receiving input in the left inlet.

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left * Right

## Arguments

### initial `int or float` *(optional)*

Initial multiplier

Sets the initial value, to be multiplied by a number received in the left inlet. A float argument causes the numbers to be multiplied as floats.

## Messages

### `bang`

Output most recent calculation

Performs the multiplication with the numbers currently stored. If there is no argument, `*` initially holds `0` as a multiplier.

### `int input`

Multiply and output results

The number is multiplied by the number in the right inlet, and the result is sent out the outlet.

### `float input`

Multiply and output results

Converted to `int` before multiplication, unless `*` has a float argument.

### `in1 multiplier`

Set multiplier

In right inlet: The number is stored for multiplication with a number received in the left inlet.

### `set input`

Multiply with no output

The word `set`, followed by a number, sets the inlet's input without causing output.

### `list input`

Set both values, output calculation

In left inlet: The first number is multiplied by the second number, and the result is sent out the outlet.
