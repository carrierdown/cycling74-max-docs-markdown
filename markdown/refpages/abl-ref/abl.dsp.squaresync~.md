# abl.dsp.squaresync~

> Dual square wave oscillator

A synced dual square wave oscillator

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: first
- **2**: second

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### first `number` *(optional)*

Frequency 1

### second `number` *(optional)*

Frequency 2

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

### first `(float, get/set)`

*Frequency 1*

Frequency 1

Sets the frequency of the first square wave oscillator in Hz. [0., 2000.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the fundamental oscillator frequency in Hz. [0., 20500.]

### second `(float, get/set)`

*Frequency 2*

Frequency 2

Sets the frequency of the second square wave oscillator in Hz. [0., 2000.]

## See Also

- [abl.dsp.squarefifth~](abl.dsp.squarefifth~.md)
- [abl.dsp.swarm~](abl.dsp.swarm~.md)
