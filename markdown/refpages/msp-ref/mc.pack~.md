# mc.pack~

**Module:** msp · **Category:** MC

> Combine single inputs into a multichannel signal

The `mc.pack~` object combines inputs (signals, multichannel signals, floats) into a multi-channel signal. Unlike `mc.combine~`, `mc.pack~` creates an output multichannel signal that contains exactly the number of channels as its number of inlets.

**Tags:** MC

## Inlets

- **0** (signal, float): Input
- **1** (signal, float): Input

## Outlets

- **0** (multi-channel signal): Output

## Arguments

### size `int`

The number of inlets and output channels

The argument to `mc.pack~` determines both the count of inlets and channels in its output multichannel signal.

## Messages

### `int`

Sets a constant signal value

An incoming number is converted a constant value within the output multichannel signal.

### `float`

Sets a constant signal value

An incoming number is converted a constant value within the output multichannel signal.

### `list`

Sets a constant signal value

The first value of the list is converted to a constant value within the output multichannel signal.

### `mute state`

mute flag (0 or 1)

The word `mute`, followed by a 1 or 0, will mute or unmute the output of `mc.pack~`. When muted, all output channels are set to zero.

### `signal`

Copied to output

A single-channel signal or the first channel of a multichannel signal is copied to the output multichannel signal at the channel position correponding to its inlet.

## Attributes

### chans `(int, get/set)`

*Output Channels*

Fixed channel count

If the `chans` attribute is set to a value smaller than the number of inlets of `mc.pack`, extra channels will be removed from the multichannel output the next time the audio is restarted. By default, the `chans` attribute is set to 0, which means the output channel count is always equal to the number of inlets.

## See Also

- [mc/mc_signals_newobjects](mc/mc_signals_newobjects.md)
- [mc](mc.md)
- [join](join.md)
- [mc.combine~](mc.combine~.md)
- [mc.resize~](mc.resize~.md)
- [mc.separate~](mc.separate~.md)
- [mc.unpack~](mc.unpack~.md)
- [pack](pack.md)
- [pak](pak.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
