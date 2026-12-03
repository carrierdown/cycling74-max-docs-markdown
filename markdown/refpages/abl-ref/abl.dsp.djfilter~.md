# abl.dsp.djfilter~

> DJ-style filter

A DJ-style filter with low-pass and high-pass modes controlled by a bipolar control parameter.

**Tags:** filter, effect

## Inlets

- **0** (signal): Input
- **1** (signal): control
- **2** (signal): resonance
- **3** (signal): drive

## Outlets

- **0** (signal): Output

## Arguments

### control `number` *(optional)*

Control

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

### control `(float, get/set)`

*Control*

Control

Sets the filter control. Negative values sweep a low-pass filter, positive values sweep a high-pass filter. [-1., 1.]

### drive `(float, get/set)`

*Drive*

Drive

Sets the filter drive. [0., 1.]

### resonance `(float, get/set)`

*Resonance*

Resonance

Sets the filter resonance. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.autofilter~](abl.device.autofilter~.md)
- [abl.dsp.dfm~](abl.dsp.dfm~.md)
- [abl.dsp.filther~](abl.dsp.filther~.md)
- [abl.dsp.meldfilter~](abl.dsp.meldfilter~.md)
