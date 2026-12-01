# mc.mixdown~

**Module:** msp · **Category:** MC, MSP, MSP System

> Mix and pan a multichannel signal

The `mc.mixdown~` object mixes channels in a multichannel signal connected to its left inlet to a multichannel output. `mc.mixdown~` can use a signal connected to its right inlet to pan the channels of its left (mix) input signal.

**Tags:** MC

## Inlets

- **0** (multi-channel signal): Input
  Multichannel signal to mix
- **1** (multi-channel signal): Pan Positions
  Pan position for corresponding mix input channel

## Outlets

- **0** (multi-channel signal): Output
  `mc.mixdown~` outputs a multichannel signal mixed from the channels in its left input. The number of channels in the output is set by the argument to the `mc.mixdown~` object, and the number of channels in the mix is determined by the current value of the `activechans` attribute. Extra channels are zero.

## Arguments

### output-channel-count `int` *(optional)*

Output channel count

An optional argument sets the number of channels in the multichannel output signal (default 2).

## Messages

### `signal`

Mix and pan inputs

In left inlet: a multichannel signal to mix In right inlet: a single- or multichannel signal with pan information Without a signal connected to the right inlet, `mc.mixdown~` alternates input channels to output channels (output channel 1 contains inputs 1, 3, 5,... and output channel 2 contains input 2, 4, 6...). With a signal connected to the right inlet, `mc.mixdown~` performs N-way panning. The pan behavior is determined by the `linearpanmode`, `pancontrolmode`, and `activechans` attributes.

## Attributes

### activechans `(int, get/set)`

*Active Output Channels*

Active Channels

Setting the `activechans` attribute reduces the number of channels that will be used for mixing. Extra channels will be set to zero. Use of `activechans` provides a way to set different output mix channel counts without repatching. For example, you could switch your patch from multichannel to stereo output by using an `mc.mixdown~` object with an argument of 5, then setting `activechans` to 2 at runtime.

### autogain `(int, get/set)`

*Gain Compensation*

Gain Compensation

When `autogain` is enabled, overall gain is scaled by the number of output channels (as determined by the `activechans` attribute) divided by the number of input channels.

Default: `0`

### busymapname `(symbol, get/set)`

*Busy Map Name*

Busy Map Name

When the `usebusymap` attribute is enabled, `mc.mixdown~` uses the local busy map of any `mc.voiceallocator~` or `mc.noteallocator~` object in the same patcher by default. To use a named global busy map instead, set the `busymapname` attribute to the desired name.

### chans `(int, get/set)`

*Output Channels*

Output Channels

Sets the number of output channels in the multichannel output. If `chans` is sent to the object when audio is on, the number of output channels will not change until the audio is turned off and back on again.

### linearpanmode `(int, get/set)`

*Linear Pan Mode*

Linear Pan Mode

When enabled, `mc.mixdown~` applies a linear pan scaling factor to all input channels. This scaling factor is set by the `linearpanscalefactor` attribute (default 1). When `linearpanmode` is disabled (the default), `mc.mixdown~` applies a constant power pan scale factor (square root of 2 over 2).

Default: `0`

### linearpanscalefactor `(float, get/set)`

*Linear Pan Scale Factor*

Linear Pan Scale Factor

Sets the panning scale factor to apply to all input channels when `linearpanmode` is enabled (default 1).

Default: `1.`

### pancontrolmode `(int, get/set)`

*Pan Control Mode*

Pan Control Mode

The `pancontrolmode` determines how `mc.mixdown~` interprets values in its pan input signal. In all pan control modes, values outside the specified range are wrapped around to be within the range.

Default: `0`

Values:
- `Circle (0 - 1)`
- `Line (0 - 1)`
- `Line (1 - N)`
- `Circle (0 - N)`

### pans `(atom, get/set)`

*Pan Values*

Pan Values

TEXT_HERE

### usebusymap `(int, get/set)`

*Use Allocator Busy Map*

Use Allocator Busy Map

When `usebusymap` is enabled, `mc.mixdown~` will not mix non-busy channels in its mix input. This can increase efficiency and avoid unpleasant noise when mixing channels that are not set to zero. Note that the way `mc.mixdown~` uses the busy map is somewhat different from the way the MC wrapper uses it, but the two systems are designed to work together.

## See Also

- [mc/mc_channel_topology](mc/mc_channel_topology.md)
- [mc/mc_mixing_panning](mc/mc_mixing_panning.md)
- [audio_channels?panchor=mc-hardware-interfacing](audio_channels?panchor=mc-hardware-interfacing.md)
- [mc.dac~](mc.dac~.md)
- [mc.live.gain~](mc.live.gain~.md)
- [gain~](gain~.md)
- [mc.op~](mc.op~.md)
