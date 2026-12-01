# mc.poltocar~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Signal Polar to Cartesian coordinate conversion (multichannel)

`poltocar~` will take any given signal as a polar coordinate and output the cartesian conversion of that signal.

**Tags:** MSP, MSP FFT

## Inlets

- **0**: amplitude/alpha input
- **1**: phase/theta input

## Outlets

- **0**: real/x output
- **1**: imaginary/y output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

In left inlet: The magnitude (amplitude)

In left inlet: The magnitude (amplitude) of the frequency bin to be converted into a cartesian (real/imaginary) signal pair. In right inlet: The phase of the frequency bin to be converted into a cartesian (real/imaginary) signal pair.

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
- [cartopol~](cartopol~.md)
- [fft~](fft~.md)
- [fftin~](fftin~.md)
- [fftinfo~](fftinfo~.md)
- [fftout~](fftout~.md)
- [frameaccum~](frameaccum~.md)
- [framedelta~](framedelta~.md)
- [ifft~](ifft~.md)
- [pfft~](pfft~.md)
- [poltocar](poltocar.md)
- [vectral~](vectral~.md)
