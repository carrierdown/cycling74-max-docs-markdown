# downsamp~

**Module:** msp · **Category:** MSP Modifiers

> Downsample a signal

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

## See Also

- [degrade~](degrade~.md)
- [sah~](sah~.md)
