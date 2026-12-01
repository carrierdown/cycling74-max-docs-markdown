# mc.degrade~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Signal quality reducer (multichannel)

`degrade~` takes any given signal and reduces the sampling rate and bit-depth as specified/desired.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (float / signal): (float) Sampling-Rate Ratio
- **2** (int / signal): (int) Resolution in bits

## Outlets

- **0** (signal): (signal) Output

## Arguments

### resampling-frequency-ratio `float` *(optional)*

Resampling frequency ratio

The first argument sets the resampling frequency ratio, as described above. If this argument is not supplied, the default value is 1.0.

### number-of-quantization-bits `int` *(optional)*

Number of quantization bits

The second argument sets the number of bits used to quantize the input signal. If this argument is not supplied, the default value is 24.

## Messages

### `int number-of-quantization-bits`

Set the number of quantization bits

In right inlet: The number of bits used to quantize the input signal. This value must be in the range 1-52. Fewer bits mean lower signal quality.

### `float resampling-frequency-ratio`

Set the frequency ratio at which the signal is resampled

In middle inlet: The ratio of frequency at which the input signal is resampled, effectively reducing its sampling rate. This ratio is the resampling rate divided by the system sampling rate. For example, if MSP"s current sampling rate is 44100 Hz, and the ratio is 0.75, the effective sampling rate of the output signal will be 33075 Hz.

### `signal`

The signal to be degraded

In left inlet: The signal to be degraded.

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

- [downsamp~](downsamp~.md)
- [round~](round~.md)
