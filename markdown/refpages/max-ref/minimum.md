# minimum

**Module:** max · **Category:** Control

> Output the smallest value

Watches an input stream for any numbers which are less than its most recently set minimum. If the input value is greater than or equal to the minimum, the minimum value is output. If the input value is less, that value is output.

**Tags:** Max, Control

## Inlets

- **0**: Compares Left and Right Inlets
- **1**: Value to be Compared

## Outlets

- **0**: Minimum of Left and Right Inlets
- **1**: Index of the Minimum Value

## Arguments

### initial `int or float` *(optional)*

Initial value

Sets an initial value to be compared with numbers received in the left inlet. If the argument contains a decimal point, all numbers are compared as floats, and the output is a float. If there is no argument, the initial value is 0.

## Messages

### `bang`

Output the most recent minimum

In left inlet: Sends the most recent output out the outlet again.

### `int input`

Compare and output minimum

In left inlet: If the number is less than the value currently stored in `minimum`, it is sent out the outlet. Otherwise, the stored value is sent out.

### `float input`

Compare and output minimum

In left inlet: Converted to `int`, unless there is a float argument, in which case all numbers are compared as floats.

### `list input`

Compare all values and output minimum

In left inlet: The numbers in the list are all compared to each other, and the smallest value is sent out the outlet. The value stored in `minimum` is replaced by the next smallest value in the list. The `minimum` object accepts lists of up to 256 elements.

### `ft1 comparison-value`

Set a new comparison value

In right inlet: Converted to `int`, unless there is a float argument, in which case all numbers are compared as floats.

### `in1 value`

Set a new comparison value

In right inlet: The number is stored for comparison with subsequent numbers received in the left inlet.

## See Also

- [maximum](maximum.md)
- [trough](trough.md)
- [<](<.md)
