# mc.fft~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Fast Fourier transform (multichannel)

`fft~` performs a Fast Fourier transform on any incoming signal and outputs the real and imaginary parts of that transform as well as a synchronization signal.

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): (signal) Real Input
- **1** (signal): (signal) Imaginary Input

## Outlets

- **0** (signal): (signal) Real Output
- **1** (signal): (signal) Imaginary Output
- **2** (signal): (signal) Ramp from 0 to Number of Points - 1

## Arguments

### number-of-FFT-samples `int` *(optional)*

Number of FFT points

The first argument specifies the number of points (samples) in the FFT. It must be a power of two. The default number of points is 512. The minimum number of points is 16. The maximum number of points for the FFT is 1048576.

### interval `int` *(optional)*

Number of samples between successive FFTs

The second argument specifies the number of samples between successive FFTs. This must be at least the number of points, and must also be a power of two. The default interval is 512.

### offset `int` *(optional)*

FFT offset

The third argument specifies the offset into the interval where the FFT will start. This must either be 0 or a multiple of the signal vector size.

## Messages

### `phase offset`

Offset from the beginning of a period when the FFT is performed

Offset from the beginning of a period when the FFT is performed. This sets the offset attribute.

### `signal`

Function depends on inlet

In left inlet: The real part of a complex signal that will be transformed. In right inlet: The imaginary part of a complex signal that will be transformed. If signals are connected only to the left inlet and left outlet, a real FFT (fast Fourier transform) will be performed. Otherwise, a complex FFT will be performed.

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

### fftsize `(int, get/set)`

*FFT Size*

FFT Size

The FFT Size is the number of points (samples) in the FFT. It must be a power of two. The default number of points is 512. The minimum number of points is 16. The maximum number of points for the FFT is 1048576. Any changes to this value will take effect the next time signal processing is turned on.

### float32 `(int, get/set)`

*Use 32bit Precision*

Use 32bit Precision

If float32 is enabled, the FFT will be performed using 32 bit floating point precision. This allows for faster performance using SIMD optimized code. This flag is ignored if legacy is enabled. Any changes to this value will take effect the next time signal processing is turned on.

### interval `(int, get/set)`

*Interval (samples)*

Interval (samples)

The number of samples between successive FFTs. This must be at least the number of points, and must also be a power of two. The default interval is 512. Any changes to this value will take effect the next time signal processing is turned on.

### legacy `(int, get/set)`

*Use Legacy FFT*

Use Legacy FFT

If legacy is enabled, the FFT will be performed using the legacy FFT implementation with no SIMD optimization. Any changes to this value will take effect the next time signal processing is turned on.

### offset `(int, get/set)`

*FFT Offset (samples)*

FFT Offset (samples)

The offset into the interval where the FFT will start. This must either be 0 or a multiple of the signal vector size. Any changes to this value will take effect the next time signal processing is turned on.

## See Also

- [cartopol](cartopol.md)
- [cartopol~](cartopol~.md)
- [fftin~](fftin~.md)
- [fftinfo~](fftinfo~.md)
- [fftout~](fftout~.md)
- [frameaccum~](frameaccum~.md)
- [framedelta~](framedelta~.md)
- [ifft~](ifft~.md)
- [index~](index~.md)
- [pfft~](pfft~.md)
- [poltocar](poltocar.md)
- [poltocar~](poltocar~.md)
- [vectral~](vectral~.md)
