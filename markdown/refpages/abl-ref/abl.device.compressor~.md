# abl.device.compressor~

**Category:** utility

> Compressor

Compressor

**Tags:** utility, dynamics

## Inlets

- **0** (signal): Input
- **1** (signal): attack
- **2** (signal): release
- **3** (signal): threshold
- **4** (signal): ratio
- **5** (signal): gain

## Outlets

- **0** (signal): Output Channel
- **1** (signal): Envelope

## Arguments

### attack `number` *(optional)*

Attack time

### release `number` *(optional)*

Release time

### threshold `number` *(optional)*

Threshold

### ratio `number` *(optional)*

Ratio

### gain `number` *(optional)*

Make-up gain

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

### attack `(float, get/set)`

*Attack Time*

Attack Time

Sets how long it takes (in seconds) to reach maximum compression once the input signal exceeds the threshold. [0., 10.]

### gain `(float, get/set)`

*Make-up Gain*

Make-up Gain

Sets the output gain in dB. [-70.6, 36.]

### ratio `(float, get/set)`

*Ratio*

Ratio

Sets the ratio of compression between the input and output level. For example, a ratio of 3 means that for every 3 dB of input above the threshold level, the output level will only increase by 1 dB. A ratio of 1 results in no compression. [1., 64.]

### release `(float, get/set)`

*Release Time*

Release Time

Sets how long it takes (in seconds) for compression to stop after the input signal drops below the threshold. [0., 10.]

### threshold `(float, get/set)`

*Threshold*

Threshold

Sets the input level (in dB) at which compression will begin. [-70.6, 6.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.stereocompressor~](abl.device.stereocompressor~.md)
