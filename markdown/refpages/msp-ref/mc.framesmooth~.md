# mc.framesmooth~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Perform averaging of consecutive samples, grouped into frames, without blurring across the frames. (multichannel)

The `framesmooth~` object performs averaging of consecutive samples, grouped into frames, without blurring across the frames.

**Tags:** MSP, Audio, FFT, MSP FFT

## Inlets

- **0** (signal): Input FFT Phase Deviation

## Outlets

- **0** (signal): FFT Running Phase Output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `clear`

Clear all internal buffers

Clears all of the `framesmooth~` object's internal buffers.

### `signal`

Audio samples to be smoothed

Sets the number of audio samples to be smoothed.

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

### framesize `(atom_long, get/set)`

*Frame Size*

Number of samples per frame

The number of samples per frame. If working with FFT output, this should be set to the size of the FFT.

### smoothness `(atom_long, get/set)`

*Smoothness*

Number of samples to be averaged to produce the smoothed output

The number of samples to be averaged to produce the smoothed output.

## See Also

- [fft~](fft~.md)
- [frameaverage~](frameaverage~.md)
- [plot~](plot~.md)
- [vectral~](vectral~.md)
