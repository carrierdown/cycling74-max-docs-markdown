# pow~

**Module:** msp · **Category:** MSP Operators

> Signal power function

`pow~` raises the base value (set in the right inlet) to the power of the exponent (set in the left inlet). Either inlet can receive a `signal`, `float` or `int`.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal/float): (signal/float) Input
- **1** (signal/float): (signal/float) Base

## Outlets

- **0** (signal): (signal) Base raised to Input

## Arguments

### base-value `number` *(optional)*

Base value

Sets the base value. The default value is 0. If a `signal` is connected to the right inlet, the argument is ignored.

## Messages

### `int ARG_NAME_0`

TEXT_HERE

### `float exponent/base-value`

Function depends on inlet

In left inlet: Sets the exponent. If there is a `signal` connected to the left inlet, a number received in the left inlet is ignored. In right inlet: Sets the base value. If there is a signal connected to the right inlet, a number received in the right inlet is ignored.

### `signal`

Function depends on inlet

In left inlet: Sets the exponent. In right inlet: Sets the base value.

## See Also

- [log~](log~.md)
- [curve~](curve~.md)
