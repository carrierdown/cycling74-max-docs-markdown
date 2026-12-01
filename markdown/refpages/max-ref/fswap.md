# swap

**Module:** max · **Category:** Right-to-Left

> Swap position of two numbers

Swaps the values of its inlets, preserving right-to-left ordering. The first outlet type is determined by its argument. The second outlet's type is always a float.

**Tags:** Max, Right-to-Left

## Inlets

- **0**: Sets Value for Right Outlet, Causes Output
- **1**: Sets Value for Left Outlet

## Outlets

- **0**: Value From Right Inlet
- **1**: Value From Left Inlet

## Arguments

### initial `int or float` *(optional)*

Set initial value and type

Sets an initial value for the number which is to be sent out the left outlet. If there is no argument, the initial value is 0. If there is an int argument or no argument, an int is sent out the left outlet. (The number sent out the right outlet is always a float.)

## Messages

### `bang`

Send out current values

In left inlet: Swaps and sends out the numbers currently stored in `fswap`.

### `int input`

Store and swap data

If there is a float argument, the numbers are converted to float. If there is an int argument or no argument, the number received in the right inlet is stored as an int. See the `float` entry for more details.

### `float input`

Store and swap data

In left inlet: The number is sent out the right outlet, then the number in the right inlet is sent out the left outlet.

### `ft1 input`

Store data to swap

In right inlet: The number is stored to be sent out the left outlet when a number is received in the left inlet.

### `in1 input`

Store data to swap

In right inlet: The number is stored to be sent out the left outlet when a number is received in the left inlet.

## See Also

- [join](join.md)
- [pack](pack.md)
- [swap](swap.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
