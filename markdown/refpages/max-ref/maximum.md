# maximum

**Module:** max · **Category:** Control

> Output the highest value

Watches an input stream for any numbers which are greater than its most recently set maximum. If the input value is less than or equal to the maximum, the maximum value is output. If the input value is greater, that value is output.

**Tags:** Max, Control

## Inlets

- **0**: Compares Left and Right Inlets
- **1**: Value to be Compared

## Outlets

- **0**: Maximum of Left and Right Inlets
- **1**: Index of the Maximum Value

## Arguments

### initial `int or float` *(optional)*

Initial maximum value

Sets an initial value to be compared with numbers received in the left inlet. If the argument contains a decimal point, all numbers are compared as floats, and the output is a float. If there is no argument, the initial value is 0.

## Messages

### `bang`

Output most recent maximum

In left inlet: Sends the most recent output out the outlet again.

### `int input`

Compare and output maximum

In left inlet: If the number is greater than the value currently stored in `maximum`, it is sent out the outlet. Otherwise, the stored value is sent out.

### `float input`

Compare and output maximum

Converted to `int`, unless there is a float argument, in which case all numbers are compared as floats.

### `list input`

Compare all values and output maximum

In left inlet: The numbers in the list are all compared to each other, and the greatest value is sent out the outlet. The value stored in `maximum` is replaced by the next greatest value in the list.The `maximum` object accepts lists of up to 256 elements.

### `ft1 input`

Set a new comparison value

Converted to `int`, unless there is a float argument, in which case all numbers are compared as floats.

### `in1 input`

Set a new comparison value

In right inlet: The number is stored for comparison with subsequent numbers received in the left inlet.

## See Also

- [minimum](minimum.md)
- [past](past.md)
- [peak](peak.md)
- [>](>.md)
