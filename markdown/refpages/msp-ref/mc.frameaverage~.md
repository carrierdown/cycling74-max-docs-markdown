# mc.frameaverage~

**Module:** msp · **Category:** MSP FFT, Multichannel

> Perform a piece-wise running averaging of consecutive frames of audio. (multichannel)

The `frameaverage~` object performs a piece-wise running averaging of consecutive frames of audio. Where the `framesmooth~` object can be seen as smoothing in the frequency domain (when using FFT as input), the `frameaverage~` object can be seen as performing temporal smoothing, more analogous to the `vectral~` object.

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

Clears all of the `frameaverage~` object's internal buffers.

### `signal`

Perform a running average of frames of audio samples

Frames of audio samples on which to perform running average calculations.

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

### framecount `(atom_long, get/set)`

*Frame Count*

The number of frames across which to average samples of the same index

The number of frames across which to average samples of the same index. Limited to between 1 and the 'maxframecount' argument given at object instantiation.

### framesize `(atom_long, get/set)`

*Frame Size*

Number of samples per frame

The number of samples per frame. If working with FFT output, this should be set to the size of the FFT.

## See Also

- [average~](average~.md)
- [fft~](fft~.md)
- [framesmooth~](framesmooth~.md)
- [plot~](plot~.md)
- [vectral~](vectral~.md)
