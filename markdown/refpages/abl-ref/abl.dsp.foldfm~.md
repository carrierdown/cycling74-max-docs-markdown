# abl.dsp.foldfm~

> Wavefolding FM oscillator

An oscillator that mixes FM, waveshaping and wavefolding.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: mod
- **2**: shape

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### mod `number` *(optional)*

Modulation amount

### shape `number` *(optional)*

Shaping amount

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

### mod `(float, get/set)`

*Modulation Amount*

Modulation Amount

Scales the overall modulation amount. [0., 1.]

### shape `(float, get/set)`

*Shaping Amount*

Shaping Amount

Scales the overall waveshaping and wavefolding amount. [0., 1.]

## See Also

- [abl.dsp.fmbass~](abl.dsp.fmbass~.md)
- [abl.dsp.harmonicfm~](abl.dsp.harmonicfm~.md)
- [abl.dsp.simplefm~](abl.dsp.simplefm~.md)
- [abl.dsp.subosc~](abl.dsp.subosc~.md)
