# abl.dsp.chip~

> Square wave chiptune oscillator

A simple square wave oscillator producing sounds emulating an 8-bit game console.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: pulsewidth
- **2**: mod

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### pulsewidth `number` *(optional)*

Pulse width

### mod `number` *(optional)*

Modulation frequency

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

*Modulation Frequency*

Modulation Frequency

Sets the frequency of the modulator triggering. [0., 1.]

### pulsewidth `(float, get/set)`

*Pulsewidth*

Pulsewidth

Sets the pulse width and pitch offset of the second note in the arpeggio sequence. [0., 1.]

## See Also

- [abl.device.redux~](abl.device.redux~.md)
- [abl.device.swarm~](abl.device.swarm~.md)
