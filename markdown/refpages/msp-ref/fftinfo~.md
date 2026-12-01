# fftinfo~

**Module:** msp · **Category:** MSP FFT

> Report information about a patcher loaded by pfft~

`fftinfo~` gets info about the fft frames in a patcher loaded by a `pfft~`. It reports the information when sent a `bang` or whenever DSP is turned on via a `dac~` ( `fftinfo~` only functions within a `pfft~`).

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): (signal) Dummy

## Outlets

- **0** (int): (int) FFT Frame Size
- **1** (int): (int) Spectral Frame Size
- **2** (int): (int) FFT Hop Size
- **3** (int): (int) Full Spectrum Flag (0/1)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the window size, frame size, and hop size

Causes the FFT window size, the FFT frame size (i.e., the signal vector size inside the patcher loaded by `pfft~`), and the FFT hop size to be sent out the object's outputs.

### `signal`

Report the window size, frame size, and hop size of a connected signal network

Reports the FFT window size, the FFT frame size, and the FFT hop size of the signal network to which it is connected.

## See Also

- [cartopol](cartopol.md)
- [cartopol~](cartopol~.md)
- [fft~](fft~.md)
- [fftin~](fftin~.md)
- [fftout~](fftout~.md)
- [frameaccum~](frameaccum~.md)
- [framedelta~](framedelta~.md)
- [ifft~](ifft~.md)
- [pfft~](pfft~.md)
- [poltocar](poltocar.md)
- [poltocar~](poltocar~.md)
- [vectral~](vectral~.md)
