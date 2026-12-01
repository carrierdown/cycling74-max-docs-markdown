# mc.downsamp~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Downsample a signal (multichannel)

`downsamp~` samples and holds a signal received in the left inlet at a rate set by an argument to the object of the value received in the right inlet, expressed in samples. No interpolation of the output is performed.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Sampling interval

## Outlets

- **0** (signal): (signal) Output

## Arguments

### downsampled-rate `number` *(optional)*

Sample rate

Sets the sample rate.

## Messages

### `int downsampled-rate`

Set the sample rate used to downsample

In right inlet: Sets the sample rate used to downsample the input signal. You can specify the number of samples with floating-point values, but the `downsamp~` object will sample the input at most as frequently as the current sampling rate.

### `float downsampled-rate`

Set the sample rate used to downsample

In right inlet: Sets the sample rate used to downsample the input signal. You can specify the number of samples with floating-point values, but the `downsamp~` object will sample the input at most as frequently as the current sampling rate.

### `signal`

Function depends on inlet

In left inlet: A signal to be downsampled. In right inlet: The rate, in samples, at which the incoming signal is to be downsampled.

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

- [degrade~](degrade~.md)
- [sah~](sah~.md)
