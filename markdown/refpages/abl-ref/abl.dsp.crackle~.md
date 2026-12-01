# abl.dsp.crackle~

> Crackle sound generator

An oscillator that emits random transients, emulating a crackling sound.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: density
- **2**: intensity

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### density `number` *(optional)*

Density

### intensity `number` *(optional)*

Intensity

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

### density `(float, get/set)`

*Density*

Density

The average rate of crackle generation. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the center frequency of the bandpass filter in Hz. [0., 20500.]

### intensity `(float, get/set)`

*Intensity*

Intensity

Controls the average intensity by flattening the amplitude distribution and modulating filters and envelope times. [0., 1.]

## See Also

- [abl.dsp.bubble~](abl.dsp.bubble~.md)
- [abl.dsp.filterednoise~](abl.dsp.filterednoise~.md)
- [abl.dsp.rain~](abl.dsp.rain~.md)
