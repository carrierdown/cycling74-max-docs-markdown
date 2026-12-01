# abl.dsp.vowel~

> Vowel bandpass filter

A bank of five bandpass filters with frequencies and gains that correspond to the vowels AEIOU.

**Tags:** filter, effect

## Inlets

- **0** (signal): Input
- **1** (signal): frequency
- **2** (signal): resonance
- **3** (signal): morph

## Outlets

- **0** (signal): Left Output Channel

## Arguments

### frequency `number` *(optional)*

Frequency

### resonance `number` *(optional)*

Resonance

### morph `number` *(optional)*

Morph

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

*Filter Frequency*

Filter Frequency

Sets the cutoff frequency in Hz. [0., 20500.]

### morph `(float, get/set)`

*Morph*

Morph

Morphs between vowel sounds. [0., 1.]

### resonance `(float, get/set)`

*Resonance*

Resonance

Sets the filter resonance. [0., 1.]

## See Also

- [abl.dsp.meldfilter~](abl.dsp.meldfilter~.md)
