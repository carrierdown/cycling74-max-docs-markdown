# framedelta~

**Module:** msp · **Category:** MSP FFT

> Compute phase deviation between successive FFT frames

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

## See Also

- [frameaccum~](frameaccum~.md)
