# poltocar~

**Module:** msp · **Category:** MSP FFT

> Signal Polar to Cartesian coordinate conversion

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
