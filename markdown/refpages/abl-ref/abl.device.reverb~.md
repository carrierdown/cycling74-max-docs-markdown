# abl.device.reverb~

> Plate reverb

A reverb which generates pseudo-stereo output from mono input.

**Tags:** effect

## Inlets

- **0** (signal): Input
- **1** (signal): predelay
- **2** (signal): damping
- **3** (signal): decay

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### predelay `number` *(optional)*

Pre-delay

### damping `number` *(optional)*

Damping frequency

### decay `number` *(optional)*

Decay

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

TEXT_HERE

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### damping `(float, get/set)`

*Damping Frequency*

Damping Frequency

Sets the damping frequency in Hz. [20., 20000.]

### decay `(float, get/set)`

*Decay*

Decay

Sets the amount of decay. [0., 1.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### predelay `(float, get/set)`

*Pre-delay*

Pre-delay

Sets the pre-delay in seconds. [0., 10.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.darkhall~](abl.dsp.darkhall~.md)
- [abl.dsp.prism~](abl.dsp.prism~.md)
- [abl.dsp.quartz~](abl.dsp.quartz~.md)
- [abl.dsp.shimmer~](abl.dsp.shimmer~.md)
- [abl.dsp.tides~](abl.dsp.tides~.md)
