# atodb

**Module:** max · **Category:** Math

> Convert a linear value to decibels

Converts any given linear value to its corresponding decibel value.

**Tags:** Max, Math

## Inlets

- **0** (float): (float) Amplitude Scalar

## Outlets

- **0** (float): (float) Gain/Attenuation dB

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Repeat the most recent calculation

The most recently calculated decibel value is sent out the outlet.

### `int linear-amplitude`

Convert linear to decibel amplitude

A linear amplitude value. The corresponding gain/attenuation in decibels is sent out the outlet.

### `float linear-amplitude`

Convert linear to decibel amplitude

A linear amplitude value. The corresponding gain/attenuation in decibels is sent out the outlet.

### `list amplitude-list`

Convert a list of linear amplitude values

A list of linear amplitude values. Corresponding gain/attenuation values in decibels for each list item are sent out the outlet.

### `set linear-amplitude`

Set amplitude value with no output

The message `set` followed by a linear amplitude value will set the next value to be calculated into decibels without sending anything out the outlet.

## See Also

- [expr](expr.md)
- [atodb~](atodb~.md)
- [dbtoa](dbtoa.md)
- [dbtoa~](dbtoa~.md)
