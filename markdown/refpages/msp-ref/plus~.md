# +~

**Module:** msp · **Category:** MSP Operators

> Add signals

Use the `+~` object to add two signals together, or to add an offset value to a signal.

**Tags:** MSP

## Inlets

- **0** (signal/float): (signal/float) This + Right Inlet
- **1** (signal/float): (signal/float) Left Inlet + This

## Outlets

- **0** (signal): (signal) Addition Result

## Arguments

### initial-offset `number` *(optional)*

Initial signal offset

Sets an initial offset to add to the signal coming into the left inlet. If a signal is connected to the right inlet, the argument is ignored. If no argument is present, and no signal is connected to the right inlet, the initial value is `0` by default.

## Messages

### `int offset`

Function depends on inlet

In left inlet: An offset to add to the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: An offset to add to the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `float offset`

Function depends on inlet

In left inlet: An offset to add to the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: An offset to add to the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is added to the signal coming into the right inlet, or a constant value received in the right inlet. All signal inputs to a single inlet are summed. If a signal and number are both sent to the left inlet, the specified operation will be performed with those values. In right inlet: The signal is added to the signal coming into the left inlet, or a constant value received in the left inlet. All signal inputs to a single inlet are summed.

## See Also

- [+=~](+=~.md)
- [-~](-~.md)
- [!-~](!-~.md)
