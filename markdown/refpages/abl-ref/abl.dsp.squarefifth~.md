# abl.dsp.squarefifth~

> Morphing square wave oscillator

An oscillator that morphs a square to a square pitched a fifth above.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: amount
- **2**: width

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### amount `number` *(optional)*

Fifth amount

### width `number` *(optional)*

Pulse width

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

### amount `(float, get/set)`

*Fifth Amount*

Fifth Amount

Morphs a square to a square a perfect fifth above. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### width `(float, get/set)`

*Pulse Width*

Pulse Width

Sets the pulse width of the square wave. [0., 1.]

## See Also

- [abl.dsp.squaresync~](abl.dsp.squaresync~.md)
- [abl.dsp.swarm~](abl.dsp.swarm~.md)
