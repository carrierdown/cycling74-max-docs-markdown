# frameaccum~

**Module:** msp · **Category:** MSP FFT

> Compute "running phase" of successive phase deviation frames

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

## See Also

- [framedelta~](framedelta~.md)
