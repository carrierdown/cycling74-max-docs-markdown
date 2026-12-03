# fftin~

**Module:** msp · **Category:** MSP FFT

> Input for a patcher loaded by pfft~

The `fftin~` object provides an signal input to a patcher loaded by a `pfft~` object.

Where the `pfft~` object manages the windowing and overlap of the incoming signal, `fftin~` applies the windowing function (the envelope) and performs the Fast Fourier Transform.

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): Dummy

## Outlets

- **0** (signal): Real Input 1 to Patcher
- **1** (signal): Imaginary Input 1 to Patcher
- **2** (signal): FFT Bin Index

## Arguments

### inlet-assignment `int`

Inlet number

Determines the inlet number of the `pfft~` which will be routed into the `fftin~` object. Inlet assignment starts at one, for the leftmost inlet in the `pfft~`. Multiple `fftin~` objects will typically have different inlet numbers.

### window-envelope-function `symbol` *(optional)*

Envelope function

Specifies the window envelope function the `fftin~` object will apply to overlapping FFTs on the input signal. The options are `square` (i.e. no window envelope), `hanning` (the default), `triangle`, `hamming` and `blackman` (Note: The Blackman window should be used with an overlap of 4 or more). If the symbol `nofft` is used, then the `fftin~` object will not use a windowing envelope and will not perform a Fast Fourier Transform -- it will echo the first half of its input sample window to its real output and the second half of its input sample window to its imaginary output. This can allow you to input raw control signals from outside the parent patcher through inlets in the `pfft~` object, provided its overlap is set to 2. Other overlap values may not yield useful results.

## Messages

### `signal`

Dummy inlet

Dummy inlet. The signal input for an `fftin~` object is an inlet in the `pfft~` subpatcher which contains the object.

### `updatewindow`

Rebuild the input window

Rebuilds the window from the current attributes or user window buffer and publishes the complete window at the next FFT frame boundary. The audio thread is not blocked. Before DSP initialization, or while another window update is pending, the message has no effect.

## Attributes

### nofft `(int, get/set)`

*No FFT*

No FFT

With nofft set, fftin~ allows for audio to pass into the subpatcher from pfft~s inlets without performing an fft. There are a few idiosyncratic behaviors for pfft~ in the default half spectrum frame mode and pfft~ in fullspectrum mode, which for legacy reasons behave as they do. When pfft is in the default half spectrum mode, fftin~ ignores the windowing function, reading from and writing to the first half of the incoming frame from the outer MSP patch. When pfft is in full spectrum mode, unlike half spectrum mode, fftin~ nofft will apply the windowing function to the real output/input (default hanning). fftin~ in fullspectrum mode will output the unwindowed values out the imaginary output. To have similar behavior out the real output, set the window to square.

### userwindow `(symbol, get/set)`

*User Window Buffer Name*

User Window Buffer Name

When the window attribute is set to user, the userwindow attribute sets which buffer to use as the window function.

### window `(symbol, get/set)`

*Window Function*

Window Function

Set the window function to one of the built in window functions, or a user specified buffer.

Default: `hanning`

Values:
- `square` — TEXT_HERE
- `triangle` — TEXT_HERE
- `hanning` — TEXT_HERE
- `hamming` — TEXT_HERE
- `blackman` — TEXT_HERE
- `user` — TEXT_HERE

## See Also

- [cartopol](cartopol.md)
- [cartopol~](cartopol~.md)
- [fft~](fft~.md)
- [fftinfo~](fftinfo~.md)
- [fftout~](fftout~.md)
- [frameaccum~](frameaccum~.md)
- [framedelta~](framedelta~.md)
- [ifft~](ifft~.md)
- [in](in.md)
- [out](out.md)
- [pfft~](pfft~.md)
- [poltocar](poltocar.md)
- [poltocar~](poltocar~.md)
- [vectral~](vectral~.md)
