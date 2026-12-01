# dbtoa~

**Module:** msp · **Category:** MSP Operators

> Convert a deciBel value to a linear value at signal rate

`dbtoa~` takes any given signal representing a deciBel value and outputs a signal which is a linear value conversion of the input.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): (signal) Gain/Attenuation dB

## Outlets

- **0** (signal): (signal) Amplitude Scalar

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Convert a deciBel gain value to a linear value and output

A signal representing a gain/attenuation, expressed in deciBels. It is converted to a linear value and output as a signal.

## See Also

- [expr](expr.md)
- [atodb](atodb.md)
- [atodb~](atodb~.md)
- [dbtoa](dbtoa.md)
