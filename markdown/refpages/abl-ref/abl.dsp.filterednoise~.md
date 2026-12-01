# abl.dsp.filterednoise~

> Filtered noise generator

A noise generator with a resonant bandpass filter.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: offset
- **2**: narrow

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### offset `number` *(optional)*

Offset center frequency

### narrow `number` *(optional)*

Narrowness of the pass band

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the center frequency of the bandpass filter Hz. [0., 20500.]

### narrow `(float, get/set)`

*Passband Narrowness*

Passband Narrowness

Sets the narrowness of the bandpass filter. As the value approaches 1.0, the bandwidth decreases to zero and resonance is added to increase the peak. [0., 1.]

### offset `(float, get/set)`

*Offset Center Frequency*

Offset Center Frequency

Offset the center frequency of the band-limited noise. [0., 1.]

## See Also

- [abl.dsp.noiseloop~](abl.dsp.noiseloop~.md)
- [abl.dsp.noisyshapes~](abl.dsp.noisyshapes~.md)
