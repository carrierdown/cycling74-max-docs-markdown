# mc.channelcount~

**Module:** msp · **Category:** MC

> Report channel count

`mc.channelcount~` outputs the number of channels in a multichannel signal connected to its inlet. Any message sent to its inlet triggers the channel count out its left outlet. A signal reports the channel count out the right outlet when the audio is turned on.

**Tags:** MSP, MSP System, MC

## Inlets

- **0** (multi-channel signal): input

## Outlets

- **0** (int): Channel Count of Input as int
- **1** (signal): Channel Count of Input as signal

## Messages

### `bang`

Report channel count

Triggers output containing the number of channels in a connected multichannel patch cord out the left outlet.

### `int`

Report channel count

Triggers output containing the number of channels in a connected multichannel patch cord out the left outlet.

### `float`

Report channel count

Triggers output containing the number of channels in a connected multichannel patch cord out the left outlet.

### `anything`

Report channel count

Triggers output containing the number of channels in a connected multichannel patchcord out the left outlet.

### `signal`

Signal to report channel count

The single- or multichannel signal input whose channel count will be reported.

## Attributes

### active `(int, get/set)`

*Output on Audio On*

Output on Audio On

WHen `active` is enabled, `mc.channelcount~` outputs the current channel count out the left outlet whenever audio is turned on.

Default: `0`

## See Also

- [mc](mc.md)
- [dspstate~](dspstate~.md)
