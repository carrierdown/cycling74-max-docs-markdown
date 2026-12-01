# cartopol~

**Module:** msp · **Category:** MSP FFT

> Signal Cartesian to Polar coordinate conversion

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
