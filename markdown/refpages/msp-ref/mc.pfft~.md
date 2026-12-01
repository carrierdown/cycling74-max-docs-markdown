# mc.pfft~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Spectral processing manager for patchers (multichannel)

The `pfft~` object is designed to simplify spectral audio processing using the Fast Fourier Transform (FFT). In addition to performing the FFT and the Inverse Fast Fourier Transform (IFFT), `pfft~` (with the help of its companion `fftin~` and `fftout~` objects) manages the necessary signal windowing, overlapping and adding needed to create a real-time Short Term Fourier Transform (STFT) analysis/resynthesis system.

The number of inlets on the `pfft~` object is determined by the number of `fftin~` and/or in objects in the enclosed subpatch. Patchers loaded into a `pfft~` object can only be given signal inlets by `fftin~` objects within the patch. See `fftin~` and in for details.

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal, message): Input 1

## Arguments

### subpatch-name `symbol`

Patcher name

Name of patcher to load

### FFT-size `int` *(optional)*

FFT size

Specifies the FFT size, in samples, of the overlapped windows which are transformed to and from the spectral domain by the FFT/IFFT. The window size must be a power of 2, and defaults to 512. The minimum value is 32, unless legacy is enabled in which case it is 16. The maximum value is 1048576. (Note: The size of the spectral "frames" processed by the `pfft~` object's subpatch will be half this size, as the 2nd half of the spectrum is a mirror of the first and thus redundant, unless the full-spectrum-flag is present.)

### overlap-factor (hop-size-denominator) `int` *(optional)*

Overlap factor

The third argument determines the overlap factor for FFT analysis and resynthesis windows. The hop size (number of samples between each successive FFT window) of Fast Fourier transforms performed is equal to the size of the Fast Fourier transform divided by this overlap factor. (e.g. if the frame size is 512 and the overlap is set to 4 then the hop size is 128 samples). The value must be a power of 2 and defaults to 2. A value of 4 is recommended for most applications.

### start-offset `int` *(optional)*

Start offset

The fourth argument specifies the offset in samples for the Fast Fourier transform to start its first analysis. It must be a multiple of the current signal vector size and defaults to 0.

### full-spectrum-flag (0 or nonzero) `int` *(optional)*

Full spectrum mode enable

A non-zero fifth argument may be used to specify "full-spectrum mode". In this mode, the `pfft~` object will internally compute a complex FFT and process full DC to SR mirrored spectra (instead of simply eliminating the redundant half of the spectrum). This takes extra computing power but may be potentially useful in some of the more esoteric spectral processing applications.

### 'args' and list-of-argument-values `symbol` *(optional)*

Initialize argument values

Use the argument `args` followed by an argument value to initialize any pound-sign arguments in the loaded patcher (e.g., `args #1`). If used, the `args` argument must be the last argument word used; everything which appears after the word `args` will be treated as an argument value.

## Messages

### `bang`

Function depends on inlet

Patchers loaded into a `pfft~` object can only accept `bang` messages by `in` objects within the patch. The number of inputs is determined by the `in` objects in the enclosed subpatch. See `in` for details.

### `int input`

Function depends on inlet

Integer values sent to the `pfft~` object cause the object to act according to the user-defined functionality within it.

### `float input`

Function depends on inlet

Floating-point values sent to the `pfft~` object cause the object to act according to the user-defined functionality within it.

### `list input`

Function depends on inlet

Lists sent to the `pfft~` object cause the object to act according to the user-defined functionality within it.

### `anything input`

Function depends on inlet

Messages sent to the `pfft~` object cause the object to act according to the user-defined functionality within it.

### `clear`

Clear all internal buffers

Clears all of the `pfft~` object's internal buffers.

### `(mouse)`

Open a Max patcher window containing the loaded patcher

Double-clicking with the mouse on the `pfft~` object opens a Max patcher window containing the patcher loaded by the object.

### `mute mute-flag (0 or 1)`

Mute/unmute the `pfft~`

The word `mute`, followed by a 1 or 0, will mute or unmute the `pfft~`, turning off signal processing within the enclosed subpatch.

### `open subpatch-filename`

Open the loaded subpatch

The word `open` will open the subpatch loaded into the `pfft~` object.

### `wclose subpatch-filename`

Close the loaded subpatch

Closes the enclosed subpatch if it is open.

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

## Attributes

### args `(atom, size 10, get/set)`

*Patcher Arguments*

Patcher Arguments

The argument values to initialize any pound-sign arguments in the loaded patcher (e.g., `args #1`).

### fftsize `(int, get/set)`

*FFT Size*

FFT Size

The FFT Size is the number of points (samples) in the FFT. It must be a power of two. The default number of points is 512. The minimum number of points is 16. The maximum number of points is 1048576. Any changes to this value will take effect the next time signal processing is turned on.

### float32 `(int, get/set)`

*Use 32-bit Precision*

Use 32bit Precision

If float32 is enabled, the FFT will be performed using 32 bit floating point precision. This allows for faster performance using SIMD optimized code. This flag is ignored if legacy is enabled. Any changes to this value will take effect the next time signal processing is turned on.

### fullspectrum `(int, get/set)`

*Full Spectrum Flag*

Full Spectrum Flag

If fullspectrum is enabled, the `pfft~` object will internally compute a complex FFT and process full DC to SR mirrored spectra (instead of simply eliminating the redundant half of the spectrum). This takes extra computing power but may be potentially useful in some of the more esoteric spectral processing applications. Any changes to this value will take effect the next time signal processing is turned on.

### legacy `(int, get/set)`

*Use Legacy FFT*

Use Legacy FFT

If legacy is enabled, the FFT will be performed using the legacy FFT implementation with no SIMD optimization. Any changes to this value will take effect the next time signal processing is turned on.

### overlap `(int, get/set)`

*FFT Overlap Factor*

FFT Overlap Factor

The overlap factor for FFT analysis and resynthesis windows. The hop size (number of samples between each successive FFT window) of Fast Fourier transforms performed is equal to the size of the Fast Fourier transform divided by this overlap factor. (e.g. if the frame size is 512 and the overlap is set to 4 then the hop size is 128 samples). The value must be a power of 2 and defaults to 2. A value of 4 is recommended for most applications.

### patchername `(symbol, get/set)`

*Patcher File*

Patcher File

Name of patcher file to load.

### startoffset `(int, get/set)`

*Start Offset (samples)*

Start Offset (samples)

The offset in samples for the Fast Fourier transform to start its first analysis. It must be a multiple of the current signal vector size and defaults to 0.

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
- [in](in.md)
- [out](out.md)
- [poltocar](poltocar.md)
- [poltocar~](poltocar~.md)
- [vectral~](vectral~.md)
