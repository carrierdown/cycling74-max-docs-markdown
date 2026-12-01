# mc.dbtoa~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Convert a deciBel value to a linear value at signal rate (multichannel)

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

- [expr](expr.md)
- [atodb](atodb.md)
- [atodb~](atodb~.md)
- [dbtoa](dbtoa.md)
