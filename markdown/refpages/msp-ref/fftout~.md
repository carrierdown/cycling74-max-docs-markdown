# fftout~

**Module:** msp · **Category:** MSP FFT

> Output for a patcher loaded by pfft~

The `fftout~` object provides an signal output to a `pfft~` object.

The `fftout~` object performs an inverse Fast Fourier Transform and applies a windowing function (an envelope), allowing the `pfft~` object to manage the overlap-add of the output signal windows.

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): Real Output 1 of Patcher
- **1** (signal): Imaginary Output 1 of Patcher

## Arguments

### outlet-assignment `int`

Outlet number

Determines the outlet number in the `pfft~` which will receive the output of the `fftout~` object. Outlet assignments start at 1 for the leftmost outlet of `pfft~`. Multiple `fftout~` objects will typically have different outlet numbers.

### phase-offset `float` *(optional)*

Phase offset from 0. to 1.

A second float argument to `fftout~` between 0. and 1. specifies a phase offset for the window applied to the inverse FFT performed by `fftout~`. A value of 0.5 for the phase offset (equivalent to 180 degrees) could potentially be helpful if using an `fft~` object directly inside the `pfft~` subpatcher, since the output phase of `fft~` is shifted by 180 degrees.

### window-envelope-function `symbol` *(optional)*

Window envelope function

Tells `fftout~` which window envelope function to use when overlapping fft's on the input signal. The options are `square` (i.e. no window envelope), `hanning` (the default), and `hamming`. If the argument `nofft` is used, then the `fftout~` will echo its input signal to its output without performing a Fast Fourier transform. This allows you to output raw control signals from the `pfft~` to the parent patcher. Note that when the `nofft` option is used, overlap-adding is still being performed to create the output signal.

## Messages

### `copyinput buffer-name options?`

Copy the unwindowed inverse FFT frame to a buffer~

Copies the most recent completed FFT inverse-transform frame into a mono `buffer~`, before output phase rotation and windowing. The destination is resized to the FFT size. The optional `scale` followed by a finite nonzero number divides copied samples by that value. In fullspectrum mode, each complex time-domain pair is combined as real plus imaginary, matching the signal produced by `fftout~`. Double-precision frames are converted to the float sample format used by `buffer~`. This message is unsupported with nofft or the legacy FFT backend. Before DSP initialization or before DSP has produced a frame, the message has no effect.

### `copyoutput buffer-name options?`

Copy the inverse FFT output frame to a buffer~

Copies the most recent completed FFT inverse-transform frame into a mono `buffer~`. Output phase rotation is applied by default; add `nophase` to omit it. Add `window` to apply the current output window, or use `scale` followed by a finite nonzero number to divide unwindowed samples. When both are supplied, `window` takes precedence over `scale`. Fullspectrum, precision conversion, sizing, and availability behave as described for `copyinput`.

### `signal`

Function depends on inlet

In left inlet: The real part of a signal that will be inverse-transformed back into the time domain. In right inlet: The imaginary part of a signal that will be inverse-transformed back into the time domain. Note that the real and imaginary inlets of `fftout~` expect only the first half of the spectrum, as output by `fftin~`. This half-spectrum is called a spectral frame in `pfft~` terminology.

### `updatewindow`

Rebuild the output window

Rebuilds the window from the current attributes or user window buffer and publishes the complete window at the next FFT frame boundary. The audio thread is not blocked. Before DSP initialization, or while another window update is pending, the message has no effect.

## Attributes

### nofft `(int, get/set)`

*No FFT*

No FFT

With nofft set, fftout~ allows for audio to pass out from the subpatcher through pfft~s outlets without performing an inverse fft. There are a few idiosyncratic behaviors for pfft~ in the default half spectrum frame mode and pfft~ in fullspectrum mode, which for legacy reasons behave as they do. When pfft~ is in the default half spectrum mode, fftout~ ignores the windowing function, writing to the first half of the outgoing frame for the outer MSP patch. If overlap is 2, this half frame box window works out perfectly so that there is no overlap between frames. If the overlap factor is greater than 2 there are a few ways to accomodate for the overlap so that overlapping frames do not accumulate to a value N times greater than desired output. The first way is to enable @overlapscale 1. This will divide the output by the number of overlapping frames so that the sum of all overlapping frames will be averaged. The second way is to use @windowsqueeze N to squeeze the window to fit in that number of fft-hops (fftsize/overlap). For default half spectrum that should typically be set to 1 hop because of the exclusive half frame box window. For full spectrum with its default hanning window, that should typically be set to 2. This can be useful to avoid having too many overlapping frames accumulated together and then averaged.

### overlapscale `(int, get/set)`

*Scale Output to Account for Overlap (nofft)*

Scale Output to Account for Overlap (nofft)

If nofft is enabled, this will divide the output by the number of overlapping frames so that the sum of all overlapping frames will be averaged.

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

### windowsqueeze `(int, get/set)`

*Window Squeeze (in overlap hops. nofft only)*

Window Squeeze (in overlap hops. nofft only)

If nofft is enabled, windowsqueeze can be used to squeeze the window to fit in that number of fft-hops (fftsize/overlap). For default half spectrum, windowsqueeze should typically be set to 1 hop because of the exclusive half frame box window. For full spectrum with its default hanning window, windowsqueeze should typically be set to 2. This can be useful to avoid having too many overlapping frames accumulated together and then averaged.

## See Also

- [cartopol](cartopol.md)
- [cartopol~](cartopol~.md)
- [fft~](fft~.md)
- [fftin~](fftin~.md)
- [fftinfo~](fftinfo~.md)
- [frameaccum~](frameaccum~.md)
- [framedelta~](framedelta~.md)
- [ifft~](ifft~.md)
- [out](out.md)
- [pfft~](pfft~.md)
- [poltocar](poltocar.md)
- [poltocar~](poltocar~.md)
- [vectral~](vectral~.md)
