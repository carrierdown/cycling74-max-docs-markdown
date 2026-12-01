# abl.dsp.subosc~

> Oscillator with sub bass

An oscillator with waveshaping and an auxiliary sub bass oscillator.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: tone
- **2**: aux

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### tone `number` *(optional)*

Tone

### aux `number` *(optional)*

Auxiliary sub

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

### aux `(float, get/set)`

*Auxiliary Sub*

Auxiliary Sub

Sets the amount of a sub-oscillator one octave below. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### tone `(float, get/set)`

*Tone*

Tone

Changes the tone by deforming the sine wave into a square wave. [0., 1.]

## See Also

- [abl.dsp.fmbass~](abl.dsp.fmbass~.md)
