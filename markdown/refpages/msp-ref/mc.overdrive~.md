# mc.overdrive~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Soft-clipping signal distortion (multichannel)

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

- [kink~](kink~.md)
- [lookup~](lookup~.md)
