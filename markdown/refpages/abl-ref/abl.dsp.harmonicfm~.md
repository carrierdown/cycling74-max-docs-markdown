# abl.dsp.harmonicfm~

> Harmonic FM oscillator

A macro oscillator that smoothly fades between FM oscillators with increasing modulator ratios.

**Tags:** generator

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

Fades through increasing modulator ratios. Note that this fades between a predefined set of ratios, so the available range of this attribute is 0.0 to 1.0. Values below 0.5 produce subharmonics. [0., 1.]

## See Also

- [abl.dsp.fmbass~](abl.dsp.fmbass~.md)
- [abl.dsp.foldfm~](abl.dsp.foldfm~.md)
- [abl.dsp.simplefm~](abl.dsp.simplefm~.md)
