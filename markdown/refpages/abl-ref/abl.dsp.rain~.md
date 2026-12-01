# abl.dsp.rain~

> Rain sound generator

An oscillator that mimics the sounds of raindrops mixed with wind.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: resonance
- **2**: density

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### resonance `number` *(optional)*

Resonance

### density `number` *(optional)*

Density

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

### density `(float, get/set)`

*Density*

Density

Sets the density of raindrops. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### resonance `(float, get/set)`

*Resonance*

Resonance

Sets the resonance intensity. Higher resonance makes the oscillator more tonal. [0., 1.]

## See Also

- [abl.dsp.bubble~](abl.dsp.bubble~.md)
- [abl.dsp.crackle~](abl.dsp.crackle~.md)
- [abl.dsp.filterednoise~](abl.dsp.filterednoise~.md)
