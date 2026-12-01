# mc.edge~

**Module:** msp · **Category:** MSP Analysis, Multichannel

> Detect logical signal transitions (multichannel)

Use the `edge~` to detect zero to non-zero (and vice versa) signal transitions and report a bang out of one of its two outlets according to which direction the transition has occurred.

The `edge~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (bang): (bang) Output on zero to non-zero transition
- **1** (bang): (bang) Output on non-zero to zero transition

## Messages

### `signal`

A signal that will change between zero and non-zero values

TEXT_HERE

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

- [change~](change~.md)
- [thresh~](thresh~.md)
- [zerox~](zerox~.md)
