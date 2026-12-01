# mc.dup~

**Module:** msp · **Category:** MC, MSP, MSP System

> Create a multichannel signal that duplicates a single-channel input

The `mc.dup~` object creates multichannel signals from a single-channel signals by duplicating the input across all channels of the output.

**Tags:** MSP, MSP System, MC

## Inlets

- **0** (signal): input

## Outlets

- **0** (multi-channel signal): input duplicated

## Arguments

### channel count `int` *(optional)*

Number of channels

Specify the number of channels in the duplicated multichannel output (default 2).

## Messages

### `signal`

Signal to be duplicated

A single-channel signal connected to the input will be duplicated across all of the `mc.dup~` object's output channels.

## Attributes

### chans `(int, get/set)`

*Output Channels*

Output Channels

Sets the number of output channels in the multichannel output. If `chans` is sent to the object when audio is on, the number of output channels will not change until the audio is turned off and back on again.

## See Also

- [mc.resize~](mc.resize~.md)
- [mc.channelcount~](mc.channelcount~.md)
- [mc.list~](mc.list~.md)
- [mc.pack~](mc.pack~.md)
- [mc.separate~](mc.separate~.md)
- [mc.unpack~](mc.unpack~.md)
