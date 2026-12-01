# +=~

**Module:** msp · **Category:** MSP Operators

> Signal accumulator

`+=~` adds all the values it receives. The result can grow very large, very fast.

**Tags:** MSP

## Inlets

- **0** (signal): (signal) Accumulator Input
- **1** (signal): (signal) Accumulator Input

## Outlets

- **0** (signal): (signal) Accumulator Output

## Arguments

### initial-sum `float` *(optional)*

Initial value

Sets the initial value for the sum. The default is 0.

## Messages

### `bang`

Reset the sum to 0

Resets the sum to 0.

### `set stored-sum`

Set the stored value without triggering output

The word `set`, followed by a number, sets the stored value to that number, without triggering output.

### `signal`

Add input sample added to all previous samples

Each sample of the input is added to all previous samples to produce a running sum. For instance, assuming the sum started at 0, an input signal consisting of 1, 1, 1, 1 would produce 1, 2, 3, 4 as an output signal.

## See Also

- [+~](+~.md)
