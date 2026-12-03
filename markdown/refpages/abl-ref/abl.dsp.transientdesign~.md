# abl.dsp.transientdesign~

> Transient designer

Applies transient shaping on a signal given a reference signal.

**Tags:** dynamics, utility

## Inlets

- **0** (signal): input
- **1** (signal): reference signal
- **2** (signal): attack
- **3** (signal): sustain

## Outlets

- **0** (signal): envelope

## Arguments

### attack `number` *(optional)*

(optional) Attack time in seconds

(optional) Attack time in seconds.

### sustain `number` *(optional)*

(optional) Release time in seconds

(optional) Release time in seconds.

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

Sets how long (in seconds) it takes the envelope to reach the maximum value. [-0.7, 1.]

### sustain `(float, get/set)`

*Sustain Amount*

Sustain Amount

Sets the amount of sustain envelope applied to the signal. [-1., 0.7]

## See Also

- [abl.device.drumbuss~](abl.device.drumbuss~.md)
