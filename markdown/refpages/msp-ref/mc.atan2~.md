# mc.atan2~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Signal arc-tangent function (two variables) (multichannel)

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

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## See Also

- [atan~](atan~.md)
- [atanh~](atanh~.md)
- [tanx~](tanx~.md)
