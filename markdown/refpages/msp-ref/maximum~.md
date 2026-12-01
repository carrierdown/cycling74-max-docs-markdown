# maximum~

**Module:** msp · **Category:** MSP Analysis, MSP Modifiers

> Compare two signals, output the maximum

`maximum~` outputs a signal which is the maximum of two input signals.

**Tags:** MSP, MSP Analysis, MSP Modifiers

## Inlets

- **0** (Signal): (signal) Signal to be compared with Right Inlet
- **1** (Signal): (signal) Signal to be compared with Left Inlet

## Outlets

- **0** (Signal): (signal) Maximum of Left and Right Signals

## Arguments

### initial-comparison-value `number` *(optional)*

Comparison value

Sets an initial comparison value for the signal coming into the left inlet. If a signal is connected to the right inlet, the argument is ignored.

## Messages

### `int comparison-value`

Compare value with left input signal

In right inlet: A number to be used for comparison with the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `float comparison-value`

Compare value with left input signal

In right inlet: A number to be used for comparison with the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is compared to a signal coming into the right inlet, or a constant value received in the right inlet. The greater of the two values is sent out the outlet. In right inlet: The signal is used for comparison with the signal coming into the left inlet.

## See Also

- [<=~](<=~.md)
- [>~](>~.md)
- [>=~](>=~.md)
- [==~](==~.md)
- [!=~](!=~.md)
- [minimum~](minimum~.md)
