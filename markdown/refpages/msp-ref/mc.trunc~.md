# mc.trunc~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Truncate fractional signal values (multichannel)

`trunc~` converts signals with values such as 1.75 to 1.0. Negative values are modified so that -1.75 becomes -1.0. This object is very simple but computationally expensive.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) Integer Part of Input

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Signal to be truncated

A signal whose values will be truncated. The `trunc~` object converts signals with fractional values to the nearest lower integer value (e.g., a value of 1.75 is truncated to 1.0, and -1.75 is truncated to -1.0). This object is simple but computationally expensive.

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

- [clip~](clip~.md)
- [round~](round~.md)
