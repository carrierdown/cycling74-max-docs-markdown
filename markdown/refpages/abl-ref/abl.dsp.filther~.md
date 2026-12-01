# abl.dsp.filther~

> Distorted lowpass filter

A lowpass filter with two distortion stages. The first is a hard diode clipper on the input, and the second is a soft saturation on the output to add harmonics to the filtered resonant output.

**Tags:** effect, filter

## Inlets

- **0** (signal): Input
- **1** (signal): frequency
- **2** (signal): resonance
- **3** (signal): drive

## Outlets

- **0** (signal): Left Output Channel

## Arguments

### frequency `number` *(optional)*

Frequency

### resonance `number` *(optional)*

Resonance

### drive `number` *(optional)*

Drive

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

### drive `(float, get/set)`

*Drive*

Drive

Sets the amount of filter drive. [0., 1.]

### frequency `(float, get/set)`

*Filter Frequency*

Filter Frequency

Sets the cutoff frequency in Hz. [0., 20500.]

### resonance `(float, get/set)`

*Resonance*

Resonance

Sets the filter resonance. [0., 1.]

## See Also

- [abl.dsp.meldfilter~](abl.dsp.meldfilter~.md)
