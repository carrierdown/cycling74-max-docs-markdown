# abl.dsp.noiseloop~

> Noise buffer looper

An oscillator that loops a noise buffer at fast rates to produce granular-esque tonal sounds.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: rate
- **2**: fade

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### rate `number` *(optional)*

Rate

### fade `number` *(optional)*

Fade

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

### fade `(float, get/set)`

*Fade*

Fade

Sets the smoothness of transitions between the noise loops. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the frequency of the noise loop by controlling the period of the noise loop. [0., 20500.]

### rate `(float, get/set)`

*Rate*

Rate

Sets the rate at which the windows of different noise loops occur. [0., 1.]

## See Also

- [abl.dsp.extratone~](abl.dsp.extratone~.md)
- [abl.dsp.filterednoise~](abl.dsp.filterednoise~.md)
- [abl.dsp.noisyshapes~](abl.dsp.noisyshapes~.md)
