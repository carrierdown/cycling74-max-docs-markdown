# peak

**Module:** max · **Category:** Control

> Output larger numbers

Compares a number to a previous peak-value and, if larger, it is sent out the output while the new peak-value is set to that number.

**Tags:** Max, Control

## Inlets

- **0**: Find the highest number (the peak)
- **1**: Sets the peak

## Outlets

- **0**: The highest number so far
- **1**: Goes high for a new peak
- **2**: Goes high for a number that isn't a new peak

## Arguments

### format `float` *(optional)*

Floating-point output

The initial value stored in `peak` is `0`. Providing a float argument will cause peak to operate with floating point numbers instead of integers.

## Messages

### `bang`

Send current peak value

Sends the currently stored peak value out the left outlet.

### `int input`

Output if peak value

In left inlet: If the input is greater than the value currently stored in `peak`, it is stored as the new peak value and is sent out.

### `float input`

Output if peak value

In left inlet: If the input is greater than the value currently stored in `peak`, it is stored as the new peak value and is sent out.

### `ft1 input`

Set new peak value

In right inlet: The number is stored in peak as the new peak value, and is sent out.

### `in1 input`

Set new peak value

In right inlet: The number is stored in peak as the new peak value, and is sent out.

### `list input peak`

Input both values

In left inlet: The second number is stored as the new peak value and is sent out, then the first number is received in the left inlet.

## See Also

- [maximum](maximum.md)
- [past](past.md)
- [trough](trough.md)
- [>](>.md)
