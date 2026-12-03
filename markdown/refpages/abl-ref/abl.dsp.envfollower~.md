# abl.dsp.envfollower~

> Envelope follower

An envelope follower with attack and release control

**Tags:** utility

## Inlets

- **0** (signal): Input
- **1** (signal): attack
- **2** (signal): release

## Outlets

- **0** (signal): envelope

## Arguments

### attack `number` *(optional)*

(optional) Attack time in seconds

(optional) Attack time in seconds.

### release `number` *(optional)*

(optional) Release time in seconds

(optional) Release time in seconds.

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### attack `(float, get/set)`

*Attack Time*

Attack Time

Sets how long (in seconds) it takes the envelope to reach the maximum value. [0.001, 10.]

### release `(float, get/set)`

*Release Time*

Release Time

Sets how long (in seconds) it takes the envelope to fall from the maximum value. [0.001, 10.]

## See Also

- [abl.device.compressor~](abl.device.compressor~.md)
