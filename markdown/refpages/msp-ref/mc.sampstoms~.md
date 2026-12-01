# mc.sampstoms~

**Module:** msp · **Category:** MSP System, Multichannel

> Convert time from samples to milliseconds (multichannel)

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

- [dspstate~](dspstate~.md)
- [mstosamps~](mstosamps~.md)
- [translate](translate.md)
