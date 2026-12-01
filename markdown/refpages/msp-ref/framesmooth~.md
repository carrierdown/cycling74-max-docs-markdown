# framesmooth~

**Module:** msp · **Category:** MSP FFT

> Perform averaging of consecutive samples, grouped into frames, without blurring across the frames.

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
