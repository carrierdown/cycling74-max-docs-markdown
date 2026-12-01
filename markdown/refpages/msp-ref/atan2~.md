# atan2~

**Module:** msp · **Category:** MSP Operators

> Signal arc-tangent function (two variables)

Use the `acosh~` object to take two given x and y values and output a signal which is their arc-tangent function, calculated as follows: Arc-tangent (y/x)

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): Y value
- **1** (signal): X value

## Outlets

- **0** (signal): atan2(y/x)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int y/x-values`

Function depends on inlet

Instead of a signal, `atan2~` can also take integers in either inlet to specify the x and y values in the same way a signal would but without sample-accurate timing.

### `float y/x-values`

Function depends on inlet

Instead of a signal, `atan2~` can also take floats in either inlet to specify the y and x values in the same way a signal would but without sample-accurate timing.

### `signal`

Function depends on inlet

In left input: y value input to an arc-tangent function. In right input: x value input to an arc-tangent function.

## See Also

- [atan~](atan~.md)
- [atanh~](atanh~.md)
- [tanx~](tanx~.md)
