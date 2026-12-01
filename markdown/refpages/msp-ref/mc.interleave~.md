# mc.interleave~

**Module:** msp · **Category:** MC, MSP, MSP System

> Interleave two or more multichannel signals

The `mc.interleave~` object combines two or more multichannel signals into a single multichannel signal by interleaving channels. This is useful for re-combining stereo pairs from MC sample playback objects prior to sending to `mc.mixdown~` or `mc.stereo~`.

**Tags:** MC

## Inlets

- **0** (multi-channel signal): Input 1
- **1** (multi-channel signal): Input 2

## Outlets

- **0** (multi-channel signal): Interleaved Output
  The output multichannel signal will combine two or more input signals by using channels from each inlet in order from left to right. For example, if there are two inputs A and B with four channels each, the output will have eight channels consisting of A1, B1, A2, B2, A3, B3, A4, and B4.

## Arguments

### inputs `int` *(optional)*

Number of inlets (default 2)

## Messages

### `signal`

Input signal to interleave

The output multichannel signal will combine two or more input signals by using channels from each inlet in order from left to right. For example, if there are two inputs A and B with four channels each, the output will have eight channels consisting of A1, B1, A2, B2, A3, B3, A4, and B4.

## See Also

- [mc/mc_channel_topology](mc/mc_channel_topology.md)
- [mc](mc.md)
- [mc.deinterleave~](mc.deinterleave~.md)
- [mc.transpose~](mc.transpose~.md)
- [mc.pack~](mc.pack~.md)
- [mc.resize~](mc.resize~.md)
- [mc.combine~](mc.combine~.md)
- [mc.mixdown~](mc.mixdown~.md)
