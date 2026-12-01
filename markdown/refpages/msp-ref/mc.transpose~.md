# mc.transpose~

**Module:** msp · **Category:** MC

> Reorganize multichannel signals

The `mc.transpose~` object groups one or more multichannel signal inputs into multichannel signal outputs where channels in the outputs share the same channel index in the inputs.

Note that the term "transpose" in `mc.transpose~` refers to matrix transposition, not musical transposition.

**Tags:** MC

## Inlets

- **0** (multi-channel signal): Input to Transpose
  The `mc.transpose~` object has a number of inlets specified by its first argument. Connect a multichannel signal to each inlet that you want to tranpose.
- **1** (multi-channel signal): Input 2 to Transpose

## Outlets

- **0** (multi-channel signal): Transposed Output
  The `mc.transpose~` object has a number of outlets specified by its second argument. Each outlet produces a multichannel signal consisting of all channels from signals connected to the object's inlets that share the same channel index. The left outlet will consist of all of the first channels from the input multichannel signals; the next outlet will consist of all of the second channels from the inlet multichannel signals, and so on.
- **1** (multi-channel signal): Transposed Output 2

## Arguments

### inlets `int` *(optional)*

Inlet Count

The first argument specifies the number of inlets. If no argument is given, the default is 2 inlets.

### outlets `int` *(optional)*

Outlet Count

The second argument specifies the number of outlets. If the second argument is not present, 2 outlets will be created.

## Messages

### `signal`

Multichannel signal

Connect a multichannel signal to any inlet. The index of each channel in the input signals determines its output multichannel signal.

## See Also

- [mc/mc_mixing_panning](mc/mc_mixing_panning.md)
- [mc/mc_signals_newobjects](mc/mc_signals_newobjects.md)
- [mc.deinterleave~](mc.deinterleave~.md)
- [mc.resize~](mc.resize~.md)
- [mc.separate~](mc.separate~.md)
- [mc.unpack~](mc.unpack~.md)
