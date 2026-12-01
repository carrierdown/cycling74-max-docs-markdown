# trough

**Module:** max · **Category:** Control

> Output a number if it is less than previous numbers

Compares an input value to the stored value and, if it's smaller it sends the input to the output and sets it as the new trough.

**Tags:** Max, Control

## Inlets

- **0**: Find the lowest number (the trough)
- **1**: Sets the trough

## Outlets

- **0**: The lowest number so far
- **1**: Goes high for a new trough
- **2**: Goes high for a number that isn't a new trough

## Arguments

### value `float` *(optional)*

Initial trough value and format

The initial value stored in `trough` is `128`. Providing a float argument will cause trough to operate on floating-point values instead of integers.

## Messages

### `bang`

In left inlet: Sends the currently stored minimum value out the left outlet.

### `int input`

Compare and cause output

In left inlet: If the input is less than the value currently stored in `trough`, it is stored as the new minimum value and is sent out.

### `float input`

Compare and cause output

In left inlet: If the input is less than the value currently stored in `trough`, it is stored as the new minimum value and is sent out.

### `ft1 trough`

Set a new trough value

In right inlet: The input is stored in `trough` as the new minimum value, and is sent out.

### `in1 trough`

Set a new trough value

In right inlet: The input is stored in `trough` as the new minimum value, and is sent out.

## See Also

- [minimum](minimum.md)
- [peak](peak.md)
- [<](<.md)
