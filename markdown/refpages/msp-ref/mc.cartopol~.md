# mc.cartopol~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Signal Cartesian to Polar coordinate conversion (multichannel)

Use the `cartopol~` object to convert signal values representing cartesian coordinates to a signal composed of polar coordinates.

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): (signal) real/x input
- **1** (signal): (signal) imaginary/y input

## Outlets

- **0** (signal): (signal) amplitude/alpha output
- **1** (signal): (signal) phase/theta output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Function depends on inlet

In left inlet: The real part of a frequency domain signal (such as that created by the `fft~` or `fftin~` objects) to be converted to a polar-coordinate signal pair consisting of amplitude and phase values. In right inlet: The imaginary part of a frequency domain signal (such as that created by the `fft~` or `fftin~` objects) to be converted to a polar-coordinate signal pair consisting of amplitude and phase values.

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

- [cartopol](cartopol.md)
- [fft~](fft~.md)
- [fftin~](fftin~.md)
- [fftinfo~](fftinfo~.md)
- [fftout~](fftout~.md)
- [frameaccum~](frameaccum~.md)
- [framedelta~](framedelta~.md)
- [ifft~](ifft~.md)
- [pfft~](pfft~.md)
- [poltocar](poltocar.md)
- [poltocar~](poltocar~.md)
- [vectral~](vectral~.md)
