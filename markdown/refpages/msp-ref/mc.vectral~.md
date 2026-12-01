# mc.vectral~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Vector-based envelope follower (multichannel)

Use the `vectral~` object to filter frame-based signal data such as the output of the `fft~` object.

It may operate in one of the following modes: `rampsmooth <up> <down>`- linear ramp across up/down frames to the new value `slide <up> <down>`- logarithmic movement to new value `deltaclip <max> <min>`- limits the change in samples to be in the given range

**Tags:** MSP, MSP FFT

## Inlets

- **0** (signal): (signal) Output Index
- **1** (signal): (signal) Input Index
- **2** (signal): (signal) Input Value

## Outlets

- **0** (signal): (signal) Output Value

## Arguments

### vector-size `int` *(optional)*

Vector size

The argument is the vector size for the operation. It defaults to 512, but should be set appropriately for the size of the vectors you feed into the `vectral~` object.

## Messages

### `clear`

Clear the sample memory

Clears object's sample memory (in case of a blow-up).

### `deltaclip low-limit high-limit`

Limit the change in bins of successive vectors to a value range

In left inlet: The word `deltaclip`, followed by two floats, limits the change in bins of successive vectors to the values given. This is equivalent to the time-domain `deltaclip~` object.

### `rampsmooth number-of-interpolating-frames`

Perform linear vector smoothing across successive frames

In left inlet: The word `rampsmooth`, followed by two ints, causes the vector to be smoothed in a linear fashion across successive frames. The arguments specify the number of frames to use to interpolate values in both directions. This is equivalent to the time-domain filtering done by the `rampsmooth~` object.

### `signal`

Function depends on inlet

In left inlet: A sync signal for the index of the output vector. This is typically in the range of 0 to n-1 (where n is the size of the vector). In middle inlet: A sync signal received in the middle inlet is used to synchronize the input index of the vector being processed. The sync signal will typically be in the range 0 to n-1 (where n is the size of the vector). If the left and middle inlets are "out-of-sync", the incoming vector's bins will shift by the difference between the two signals. In right inlet: Signal data to be filtered. This will usually be frequency-domain information such as the output of an `fft~` or `fftin~` object.

### `size vector-size`

Set the vector size for the operation

In left inlet: The word `size`, followed by a number, sets the vector size for the operation. The default is 512.

### `slide slide-denominator-coefficients (2 floats)`

Perform log vector interpolations across successive frames (like `slide~`)

In left inlet: The word `slide`, followed by two floats, causes `vectral~` to do logarithmic interpolation of successive vectors in a manner equivalent to the time-domain `slide~` object. The two arguments determine the denominator coefficient for the amount of the slide.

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
- [deltaclip~](deltaclip~.md)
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
- [rampsmooth~](rampsmooth~.md)
- [slide~](slide~.md)
