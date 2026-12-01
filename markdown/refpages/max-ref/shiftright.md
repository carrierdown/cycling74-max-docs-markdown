# >>

**Module:** max · **Category:** Math

> Bit shift to the right

Shifts all bit values to the right. This has the effect of dividing a number by a power of two, but is less expensive in computer resources.

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left >> Right

## Arguments

### initial-value `int` *(optional)*

Number of bits positions to shift

Sets an initial value for the number of bits by which to shift rightward.

## Messages

### `bang`

Perform the bit shift

In left inlet: Performs the bit-shift with the numbers currently stored. If there is no argument, `>>` initially holds `0` as the number of bits by which to shift.

### `int input`

Value to be bit-shifted

In left inlet: All bits of the number, in binary form, are shifted to the right by a certain number of bits. The resulting number is sent out the outlet.

### `float input`

Converted to `int`

See the `int` listing.

### `in1 shift-amount`

Number of bits to shift rightward

In right inlet: The number is stored as the number of bits to right-shift the number in the left inlet.

### `set set-input`

Set input without causing output

Sets input to the object without causing output (`bang` will output it).

### `list input shift-amount`

Shift the first value by the second value

In left inlet: The first number is bit-shifted to the right by the number of bits specified by the second number.

## See Also

- [!/](!/.md)
- [<<](<<.md)
