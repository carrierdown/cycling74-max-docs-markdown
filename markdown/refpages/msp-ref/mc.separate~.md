# mc.separate~

**Module:** msp · **Category:** MC, MSP, MSP System

> Split a multichannel signal

The `mc.separate~` object splits a multichannel signal into two or more multichannel signals with specific channel counts.

**Tags:** TEXT_HERE

## Inlets

- **0** (multi-channel signal): Input to Separate

## Outlets

- **0** (multi-channel signal): Separated Output
  Multichannel signal output from `mc.separate~` contains a copy of the input multichannel signal divided according to the channel count arguments. The left outlet has a channel count specified by the first argument; subsequent outlets will have the remaining channels. The right outlet will have any leftover channels from the input multichannel signal.
- **1** (multi-channel signal): Separated Output 2 (1 Channels)

## Arguments

### channels per outlet `int` *(optional)*

Channel counts per outlet

Each argument to `mc.separate~` creates an outlet whose output multichannel signal will contain the number of channels specified by that argument. If no arguments are present, two oulets will be generated; the left outlet will have a multichannel signal with two channels. Any remaining channels from the input will be contained in the right outlet's multichannel signal.

## Messages

### `signal`

Input to Separate

TEXT_HERE

## Attributes

### chans `(atom, get/set)`

*Output Channel Counts*

Output Channels

Sets the number of output channels in the multichannel output. If `chans` is sent to the object when audio is on, the number of output channels will not change until the audio is turned off and back on again.

## See Also

- [mc.unpack~](mc.unpack~.md)
- [mc.combine~](mc.combine~.md)
- [mc.deinterleave~](mc.deinterleave~.md)
- [mc.resize~](mc.resize~.md)
