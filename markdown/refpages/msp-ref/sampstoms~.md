# sampstoms~

**Module:** msp · **Category:** MSP System

> Convert time from samples to milliseconds

Use the `sampstoms~` object to convert an incoming signal carrying a time value in samples and output a signal which converts that number of samples to a number of milliseconds (at the current sampling rate).

**Tags:** MSP, MSP System

## Inlets

- **0**: Number of Samples In, signal to Use For Sampling Rate

## Outlets

- **0** (signal): (signal) Milliseconds At Input signal or Current Sampling Rate
- **1** (double): (float) Milliseconds At Input signal or Current Sampling Rate

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int sample-value`

Convert an integer value to milliseconds

A value representing a number of samples received in the inlet is converted to milliseconds at the current sampling rate and sent out the object's right outlet. The input may contain a fractional number of samples. For example, at 44.1 kHz sampling rate, 322.45 samples is 7.31 milliseconds. (A `float` or `int` input triggers output even when audio is off.)

### `float sample-value`

Convert a floating-point value to milliseconds

A value representing a number of samples received in the inlet is converted to milliseconds at the current sampling rate and sent out the object's right outlet. The input may contain a fractional number of samples. For example, at 44.1 kHz sampling rate, 322.45 samples is 7.31 milliseconds. (A `float` or `int` input triggers output even when audio is off.)

### `list ARG_NAME_0`

TEXT_HERE

### `signal`

Convert signal sample values

Values in the signal represent a number of samples, and are converted to milliseconds at the current sampling rate to output as a signal out the left outlet. The input may contain a fractional number of samples.

## See Also

- [dspstate~](dspstate~.md)
- [mstosamps~](mstosamps~.md)
- [translate](translate.md)
