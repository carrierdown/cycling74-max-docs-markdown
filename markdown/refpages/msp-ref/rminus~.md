# !-~

**Module:** msp · **Category:** MSP Operators

> Signal subtraction (inlets reversed)

The `!-~` object functions just like the `-~` object, but the inlet order is reversed.

**Tags:** MSP

## Inlets

- **0** (signal): (signal) Right Operand in Left Inlet!
- **1** (signal/float): (signal/float) Left Operand in Right Inlet!

## Outlets

- **0** (signal): (signal) Difference Out

## Arguments

### initial-subtraction-value `number` *(optional)*

Initial subtraction value

Sets an initial amount to subtract from the signal coming into the right inlet. If a signal is only connected to the left inlet, that value is subtracted from the given argument. If a signal is connected to both the left and right inlets, the argument is overridden by the signal coming into the right inlet. If no argument is present, the initial value is `0` by default.

## Messages

### `int input`

Function depends on inlet

In left inlet: An amount to subtract from the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: Subtracts the signal coming into the left inlet from this value. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `float input`

Function depends on inlet

In left inlet: An amount to subtract from the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: Subtracts the signal coming into the left inlet from this value. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is subtracted from the signal coming into the right inlet, or a constant value received in the right inlet. All signal inputs to a single inlet are summed. If a signal and number are both sent to the left inlet, the specified operation will be performed with those values. In right inlet: The signal coming into the left inlet or a constant value received in the left inlet is subtracted from this signal. All signal inputs to a single inlet are summed.

## See Also

- [+~](+~.md)
- [-~](-~.md)
