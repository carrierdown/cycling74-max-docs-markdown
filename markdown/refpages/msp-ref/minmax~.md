# minmax~

**Module:** msp · **Category:** MSP Analysis, MSP Modifiers

> Compute minimum/maximum signal values

`minmax~` computes the minimum and maximum values of an input signal and outputs signals which are the maximum signal and the minimum signal as well as outputs of the minimum and maximum floats.

**Tags:** MSP, MSP Analysis, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (signal): Reset Input

## Outlets

- **0** (signal): (signal) Minimum
- **1** (signal): (signal) Maximum
- **2** (double): (float) Minimum
- **3** (double): (float) Maximum

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output minimum/maximum values

Sends floating-point values corresponding to the minimum and maximum signal values out the 3rd and 4th outputs.

### `reset`

Reset minimum/maximum values to zero

Resets the current minimum and maximum values to the default (0).

### `signal`

Evaluate this signal for minimum/maximum values

In left inlet: signal to be evaluated for minimum and maximum values. In right inlet: A non-zero signal value will reset the current minimum and maximum.

## See Also

- [meter~](meter~.md)
- [peakamp~](peakamp~.md)
- [snapshot~](snapshot~.md)
