# mc.deinterleave~

**Module:** msp · **Category:** MC

> Deinterleave a multichannel audio signal

The `mc.deinterleave~` object separates a multichannel signal into two or more deinterleaved multichannel signals.

**Tags:** MSP, MSP System, MC

## Inlets

- **0** (signal or multi-channel signal): Input 1

## Outlets

- **0** (multi-channel signal): Deinterleaved Output
- **1** (multi-channel signal): Deinterleaved Output

## Arguments

### outputs `int` *(optional)*

Number of outlets

## Messages

### `signal`

Input signal to deinterleave

A multichannel signal will be separated into two or more multichannel signals. Channels from the input will be assigned in turn to each of the output channels in left-to-right order. For example, given a 10 channel input and three outputs, the left output will contain channels 1, 4, 7, and 10 from the input; the middle output will contain channels 2, 5, and 8; and the right output will contain channels 3, 6, and 9.

## See Also

- [mc/mc_channel_topology](mc/mc_channel_topology.md)
- [mc](mc.md)
- [mc.interleave~](mc.interleave~.md)
- [mc.resize~](mc.resize~.md)
- [mc.separate~](mc.separate~.md)
- [mc.transpose~](mc.transpose~.md)
- [mc.unpack~](mc.unpack~.md)
