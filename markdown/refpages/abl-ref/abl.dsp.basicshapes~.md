# abl.dsp.basicshapes~

> Basic shape oscillator

An oscillator which fades between basic shapes (sine, triangle, saw, square).

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: shape
- **2**: effect

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### shape `number` *(optional)*

Wave shape

### effect `number` *(optional)*

Effect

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

### effect `(float, get/set)`

*Effect*

Effect

The `effect` attribute changes depending on the waveform shape. Sine and triangle shapes receive wavefolding, saw mixes in a second saw with phase offset, and pulse changes its pulsewidth. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### shape `(float, get/set)`

*Wave Shape*

Wave Shape

Fades between sine, triangle, saw, and pulse wave shapes. [0., 1.]

## See Also

- [abl.dsp.dualbasicshapes~](abl.dsp.dualbasicshapes~.md)
- [abl.dsp.meldosc~](abl.dsp.meldosc~.md)
- [abl.dsp.noisyshapes~](abl.dsp.noisyshapes~.md)
