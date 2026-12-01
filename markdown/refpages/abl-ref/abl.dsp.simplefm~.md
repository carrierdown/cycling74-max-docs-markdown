# abl.dsp.simplefm~

> Two-operator FM oscillator

A simple two-operator FM oscillator with one carrier and one modulator.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: amount
- **2**: ratio

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### amount `number` *(optional)*

FM amount

### ratio `number` *(optional)*

FM ratio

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

*FM Amount*

FM Amount

Sets the amount of modulation. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### ratio `(float, get/set)`

*FM Ratio*

FM Ratio

Fade through increasing modulator ratios. Internally, this fades nonlinearly from a ratio of 0.0 up to 8.0. [0., 1.]

## See Also

- [abl.dsp.fmbass~](abl.dsp.fmbass~.md)
- [abl.dsp.foldfm~](abl.dsp.foldfm~.md)
- [abl.dsp.harmonicfm~](abl.dsp.harmonicfm~.md)
