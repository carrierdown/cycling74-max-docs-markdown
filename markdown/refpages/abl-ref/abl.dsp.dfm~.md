# abl.dsp.dfm~

> Digitally modeled analog lowpass filter

A digitally modeled analog lowpass filter.

**Tags:** filter, effect

## Inlets

- **0** (signal): Input
- **1** (signal): frequency
- **2** (signal): resonance
- **3** (signal): pregain

## Outlets

- **0** (signal): Left Output Channel

## Arguments

### frequency `number` *(optional)*

Frequency

### resonance `number` *(optional)*

Resonance

### pregain `number` *(optional)*

Pregain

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

### pregain `(float, get/set)`

*Pre-gain*

Pre-gain

Sets the filter pre-gain macro. Internally, this is mapped from 0 to 24 dB. [0., 1.]

### resonance `(float, get/set)`

*Resonance*

Resonance

Sets the filter resonance. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.meldfilter~](abl.dsp.meldfilter~.md)
