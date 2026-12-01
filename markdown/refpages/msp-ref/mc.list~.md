# mc.list~

**Module:** msp · **Category:** MC, MSP, MSP System

> Create a multichannel signal from a list of values

Use `mc.list~` to create a multichannel signal from a list of values. The number of output channels is determined by the number of arguments provided to the object.

**Tags:** MC

## Inlets

- **0**: list Sets Signal Values
  A list of values sets output values in the multichannel signal.

## Outlets

- **0** (multi-channel signal): Output

## Arguments

### initial values `list`

Initial channel values

Specifies the initial values of each output channel. The number of arguments determines the number of channels in the output multichannel signal.

## Messages

### `int`

Replace first channel value

Replaces the first value in the multichannel output.

### `float`

Replace first channel value

Replaces the first value in the multichannel output.

### `list`

Replaces values in the multichannel output.

A list replaces the values in the multichannel output. If the list is shorter than the number of output channels, it will leave remaining channels unchanged. If the list is longer than the number of output channels, the extra values will be ignored.

### `signal`

Combined multichannel output

TEXT_HERE

## Attributes

### chans `(int, get/set)`

*Output Channels and List Size*

Output Channels and List Size

Sets the size of the multichannel output. If the `chans` value is changed after the `mc.list~` object is created, the change takes effect the next time audio is started or restarted.

## See Also

- [mc](mc.md)
- [mc.channelcount~](mc.channelcount~.md)
- [mc.dup~](mc.dup~.md)
- [mc.pack~](mc.pack~.md)
- [mc.resize~](mc.resize~.md)
- [mc.unpack~](mc.unpack~.md)
- [mc.sig~](mc.sig~.md)
