# abl.dsp.noisyshapes~

> Noisy dual basic shape oscillator

A dual basic shape oscillator with noise bursts and waveshaping.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: shape
- **2**: rough

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### shape `number` *(optional)*

Waveform shape

### rough `number` *(optional)*

Rough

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

Sets the oscillator frequency in Hz. [0., 20500.]

### rough `(float, get/set)`

*Rough*

Rough

Adds noise, distortion, and a sub-oscillator. [0., 1.]

### shape `(float, get/set)`

*Wave Shape*

Wave Shape

Morphs through the basic waveforms: sine, triangle, saw, square. [0., 1.]

## See Also

- [abl.dsp.basicshapes~](abl.dsp.basicshapes~.md)
- [abl.dsp.dualbasicshapes~](abl.dsp.dualbasicshapes~.md)
