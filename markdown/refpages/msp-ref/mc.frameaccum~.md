# mc.frameaccum~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Compute "running phase" of successive phase deviation frames (multichannel)

`frameaccum~` computes a running phase by keeping a sum of the values in each position of its incoming signal vectors. When used inside a `pfft~` object, it can keep a running phase of the FFT because the FFT size is equal to the signal vector size.

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): (signal) Input FFT Phase Deviation

## Outlets

- **0** (signal): (signal) FFT Running Phase Output

## Arguments

### phasewrap-flag (0 or nonzero) `int` *(optional)*

Phase-wrap accumulated values

A non-zero integer argument will cause the accumulated values to be wrapped between -π and π. This optional feature is to reduce roundoff error when using `frameaccum~` to accumulate phase values. When the argument is set to one. `frameaccum~` object performs a phase warping (like the `phasewrap~` object). It is more efficient to use the non-zero argument than to use a combination of `frameaccum~` and `phasewrap~` objects.

## Messages

### `clear`

Clear all internal buffers

Clears all of the `frameaccum~` object's internal buffers.

### `signal`

Input signal to be accumulated

The input to be accumulated.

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

- [framedelta~](framedelta~.md)
