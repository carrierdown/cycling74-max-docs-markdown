# dbtoa

**Module:** max · **Category:** Math

> Convert decibels to a linear value

Converts a decibel value to its corresponding linear value.

**Tags:** Max, Math

## Inlets

- **0** (float): (float) Gain/Attenuation dB

## Outlets

- **0** (float): (float) Amplitude Scalar

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Repeat the most recent calculation

The most recently stored linear amplitude value is sent out the outlet.

### `int dB-gain`

Convert to linear amplitude

Converts a gain/attenuation in deciBels into its corresponding linear amplitude.

### `float dB-gain`

Convert to linear amplitude

Converts a gain/attenuation in deciBels into its corresponding linear amplitude.

### `list gain-values`

Convert a list of value

Converts a list of gain/attenuation values in deciBels into their corresponding linear amplitude values.

### `set dB-gain`

Convert without output

Converts a gain/attenuation in deciBels into its corresponding linear amplitude, but no output is sent.

## See Also

- [expr](expr.md)
- [atodb](atodb.md)
- [atodb~](atodb~.md)
- [dbtoa~](dbtoa~.md)
