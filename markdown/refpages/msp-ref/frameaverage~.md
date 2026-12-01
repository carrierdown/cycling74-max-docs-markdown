# frameaverage~

**Module:** msp · **Category:** MSP FFT

> Perform a piece-wise running averaging of consecutive frames of audio.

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
