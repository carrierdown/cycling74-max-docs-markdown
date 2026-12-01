# abl.dsp.shepard~

> Shepard tone oscillator

A Shepard tone oscillator with depth and direction.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: rate
- **2**: width

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### rate `number` *(optional)*

Rate

### width `number` *(optional)*

Width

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

### rate `(float, get/set)`

*Rate*

Rate

Sets the modulation rate. This determines the rate at which one oscillator cycles through all octaves and returns to its original frequency. Values [0.0, 0.5) correspond to falling movements, 0.5 is no movement, and (0.5, 1.0] corresponds to rising movement. [0., 1.]

### width `(float, get/set)`

*Width*

Width

Sets the octave range of the Shepard's tone. [0., 1.]

## See Also

- [abl.dsp.extratone~](abl.dsp.extratone~.md)
