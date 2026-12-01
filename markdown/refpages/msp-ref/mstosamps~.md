# mstosamps~

**Module:** msp · **Category:** MSP System

> Convert milliseconds to samples

Use the `mstosamps~` object to convert an incoming signal carrying a millisecond value and output a signal which converts those millisecond values to a number of samples (at the current sampling rate).

**Tags:** MSP, MSP System

## Inlets

- **0**: Milliseconds In, signal To Use For Sampling Rate

## Outlets

- **0** (signal): (signal) Samples At Input signal or Current Sampling Rate
- **1** (double): (float) Samples At Input signal or Current Sampling Rate

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int millisecond-value`

Convert input and output as a signal

Millisecond values received in the inlet are converted to a number of samples at the current sampling rate and sent out the object's right outlet. The output might contain a fractional number of samples. For example, at 44.1 kHz sampling rate, 3.2 milliseconds is 141.12 samples.

### `float millisecond-value`

Convert input and output as a signal

Millisecond values received in the inlet are converted to a number of samples at the current sampling rate and sent out the object's right outlet. The output might contain a fractional number of samples. For example, at 44.1 kHz sampling rate, 3.2 milliseconds is 141.12 samples.

### `list ARG_NAME_0`

TEXT_HERE

### `signal`

Convert input and output as a signal

Incoming millisecond values in the signal are converted to a number of samples at the current sampling rate and output as a signal out the `mstosamps~` object's left outlet. The output may contain a fractional number of samples.

## See Also

- [dspstate~](dspstate~.md)
- [sampstoms~](sampstoms~.md)
