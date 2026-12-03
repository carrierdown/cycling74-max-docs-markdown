# abl.device.stereocompressor~

> Stereo Compressor

A stereo compressor with three compression modes.

**Tags:** utility, dynamics

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): attack
- **3** (signal): release
- **4** (signal): threshold
- **5** (signal): gain

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel
- **2** (signal): Envelope in dB

## Arguments

### attack `number` *(optional)*

Attack time

### release `number` *(optional)*

Release time

### threshold `number` *(optional)*

Threshold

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

Sets how long it takes (in milliseconds) to reach maximum compression once the input signal exceeds the threshold. [0.01, 1000.]

### autorelease `(int, get/set)`

*Auto Release*

Auto Release

Enables automatically adjusting the release time based on the incoming audio.

### compression `(float, get/set)`

*Compression Ratio*

Compression Ratio

Sets the ratio of compression between the input and output level when the mode is Peak or RMS. For example, a ratio of 3 means that for every 3 dB of input above the threshold level, the output level will only increase by 1 dB. A ratio of 1 to 1 results in no compression. [1., 3.4e38]

### envfollowermode `(int, get/set)`

*Envelope Follower Mode*

Envelope Follower Mode

Sets the shape of compression release. In Logarithmic mode, sharply compressed peaks will have a faster release time than less compressed material. This can result in smoother and less noticeable compression than in Linear mode.

Values:
- `Linear` — TEXT_HERE
- `Logarithmic` — TEXT_HERE

### expansion `(float, get/set)`

*Expansion Ratio*

Expansion Ratio

Sets the ratio of expansion between the input and output level when the mode is Expand. For example, a ratio of 1 to 2 means that for every 1 dB of input above the threshold level, the output level will increase by 2 dB. A ratio of 1 to 1 results in no expansion. [1., 2.]

### gain `(float, get/set)`

*Output Gain*

Output Gain

Sets the amount of gain applied to the signal after compression in dB. [-36, 36.]

### knee `(float, get/set)`

*Knee*

Knee

Adjusts how quickly the compressor responds as the input level approaches the threshold. At 0 dB, no compression is applied to signals until they exceed the threshold. This is known as hard knee behavior. Higher values cause compression to begin more gradually as the threshold is approached. [0., 18.]

### makeup `(int, get/set)`

*Makeup Gain*

Makeup Gain

Enables automatically compensating the output level as the threshold and ratio values change. Note that this makeup occurs before the Output Gain control.

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### model `(int, get/set)`

*Compressor Model*

Compressor Model

TEXT_HERE

Values:
- `Peak` — TEXT_HERE
- `RMS` — TEXT_HERE
- `Expand` — TEXT_HERE

### release `(float, get/set)`

*Release Time*

Release Time

Sets how long in milliseconds it takes for compression to stop after the signal drops below the threshold. Note that this is disabled when Auto Release is on. [1., 3000.]

### threshold `(float, get/set)`

*Threshold*

Threshold

Sets the input level (in dB) at which compression will begin. [-70.6, 6.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.compressor~](abl.device.compressor~.md)
