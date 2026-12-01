# mc.resize~

**Module:** msp · **Category:** MC, MSP, MSP System

> Resize a multichannel signal using selected channels

The `mc.resize~` object changes the number of channels in a connected single- or multichannel signal, producing an output multichannel signal with a number of channels specified by its argument. Optionally, the output can consist of selected channels of the input, or, when increasing the number of channels, the additional output channels can replicate the existing inputs.

**Tags:** MSP, MSP Modifiers, MC

## Inlets

- **0** (signal or multi-channel signal): Input
  The input signal to be resized.

## Outlets

- **0** (multi-channel signal): Output
  The resized output multichannel signal.

## Arguments

### channels `int`

Number of output channels

The argument sets the number of channels in the output multichannel signal.

## Messages

### `signal`

Input

Single- or multichannel signal to be resized.

## Attributes

### chans `(int, get/set)`

*Output Channels*

Output Channels

Sets the number of output channels in the multichannel output. If `chans` is sent to the object when audio is on, the number of output channels will not change until the audio is turned off and back on again.

### replicate `(int, get/set)`

*Replicate Inputs*

Replicate Inputs

When `replicate` is 0, any channels in the output signal not in the input signal will be set to zero. When `replicate` is 1, input channels will repeat, cyclically if necessary, in the output.

### select `(atom, get/set)`

*Selected Source Channels*

Selected Source Channels

The `select` attribute contains a list of channels in the input to be assigned to successive channels of the output starting at the first output channel. For example, an `mc.resize~` object of size 3 with its `select` attribute set to 5 7 9 will copy channel 5 of an input multichannel signal to output channel 1, channel 7 to output channel 2, and channel 9 to output channel 3. When `select` is 0, it has no effect and input channels are copied to the output in order.

## See Also

- [mc.dup~](mc.dup~.md)
- [mc.combine~](mc.combine~.md)
- [mc.pack~](mc.pack~.md)
- [mc.separate~](mc.separate~.md)
- [mc.unpack~](mc.unpack~.md)
