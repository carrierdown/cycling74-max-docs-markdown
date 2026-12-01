# swap

**Module:** max · **Category:** Right-to-Left

> Swap position of two numbers

Swaps the values of its inlets, preserving right-to-left ordering. The first outlet type is determined by its argument. The second outlet's type is always an int.

**Tags:** Max, Right-to-Left

## Inlets

- **0**: Sets Value for Right Outlet, Causes Output
- **1**: Sets Value for Left Outlet

## Outlets

- **0**: Value From Right Inlet
- **1**: Value From Left Inlet

## Arguments

### initial `number` *(optional)*

Initial value and type

Sets an initial value for the number which is to be sent out the left outlet. If there is no argument, the initial value is 0. If there is an int argument or no argument, an int is sent out the left outlet. (The number sent out the right outlet is always a int.)

## Messages

### `bang`

Send out current values

In left inlet: Swaps and sends out the numbers currently stored in `swap`.

### `int input`

Store and swap data

The number is sent out the right outlet, then the number in the right inlet is sent out the left outlet.

### `float input`

Store and swap data

The numbers are converted to int, unless there is a float argument, in which case the number received in the right inlet is stored as a float.

### `ft1 input`

Store data to swap

The number is stored to be sent out the left outlet when a number is received in the left inlet.

### `in1 input`

Store data to swap

The number is stored to be sent out the left outlet when a number is received in the left inlet.

### `list left right`

Store and swap data

In left inlet: The numbers are stored in `swap`. The first number is sent out the right outlet, then the second number is sent out the left outlet.

## See Also

- [buddy](buddy.md)
- [fswap](fswap.md)
- [join](join.md)
- [pack](pack.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
