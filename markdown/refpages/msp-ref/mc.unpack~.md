# mc.unpack~

**Module:** msp · **Category:** MC

> Split a multichannel signal into single-channel signals

The `mc.unpack~` object splits a multichannel signal connected to its inlet into single-channel signals. The number of single-channel outputs is specified by its argument.

**Tags:** MC

## Inlets

- **0** (multi-channel signal): Input

## Outlets

- **0** (signal): Output 1
- **1** (signal): Output 2

## Arguments

### size `int`

Outlet count

The argument specifies the number of single-channel signal outlets.

## Messages

### `signal`

Input multichannel signal

Connect a multichannel signal that you want to separate into single-channel signals. If the number of channels in the input multichannel signal exceeds the number of outlets in `mc.unpack~`, the extra input channels are ignored. Conversely `mc.unpack~` outputs zero signals for outlets that correspond to channels not present in the input multichannel signal.

## Attributes

### replicate `(int, get/set)`

*Replicate Inputs*

Replicate Inputs

TEXT_HERE

### select `(atom, get/set)`

*Selected Channels*

Selected Channels

TEXT_HERE

## See Also

- [mc/mc_signals_newobjects](mc/mc_signals_newobjects.md)
- [mc](mc.md)
- [join](join.md)
- [mc.combine~](mc.combine~.md)
- [mc.pack~](mc.pack~.md)
- [mc.resize~](mc.resize~.md)
- [mc.separate~](mc.separate~.md)
- [pack](pack.md)
- [pak](pak.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
