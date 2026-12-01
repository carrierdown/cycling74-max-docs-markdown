# overdrive~

**Module:** msp · **Category:** MSP Modifiers

> Soft-clipping signal distortion

The `overdrive~` object uses a waveshaping function to distort audio signals. It amplifies signals, limiting the maximum value of the signal to +/- 1. Values outside of this range are removed using "soft clipping" somewhat like that of an overdriven tube-based circuit.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input signal, (float) Drive factor (1, 10)
- **1** (signal or float): (signal or float) Drive factor (1, 10)

## Outlets

- **0**: Signal Output

## Arguments

### drive-factor `float` *(optional)*

Drive factor

A single number can be provided to set the drive factor. If no argument is provided, the drive factor is set to 1.0.

### drive-factor `int`

Drive factor

Integer inputs are converted to `float` and set the drive factor.

## Messages

### `int drive-factor`

Set the drive factor

Integer inputs are converted to `float` and set the drive factor. The drive factor should usually be in the range 1 - 10. Using a factor of 1 creates a linear response without distortion, and higher values increase the distortion. Values less than 1, including negative values, produce very heavily distorted signals. Use with caution.

### `float drive-factor`

Set the drive factor

In right inlet: The `overdrive~` object accepts a floating-point "drive factor". The drive factor should usually be in the range 1.0-10.0. Using a factor of 1.0 creates a linear response without distortion, and higher values increase the distortion. Values less than 1, including negative values, produce very heavily distorted signals. Use with caution, this behavior was originally considered a bug until friends of the object's creator insisted that it should be considered a feature and left intact.)

### `signal`

Function depends on inlet

In left inlet: the signal to be distorted. In right inlet: the drive factor as a signal value.

## See Also

- [kink~](kink~.md)
- [lookup~](lookup~.md)
