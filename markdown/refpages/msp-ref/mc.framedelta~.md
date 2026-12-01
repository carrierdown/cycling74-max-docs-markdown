# mc.framedelta~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Compute phase deviation between successive FFT frames (multichannel)

`framedelta~` computes a running phase deviation by subtracting values in each position of its previously received signal vector from the current signal vector. When used inside a `pfft~` object, it keeps a running phase deviation of the FFT because the FFT size is equal to the signal vector size.

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): (signal) FFT Phase Frame

## Outlets

- **0** (signal): (signal) FFT Phase Deviation

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `clear`

Clear all internal buffers

Clears all of the `framedelta~` object's internal buffers.

### `signal`

Signal input for computation of deviation

The input on which the deviation will be computed.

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

- [frameaccum~](frameaccum~.md)
