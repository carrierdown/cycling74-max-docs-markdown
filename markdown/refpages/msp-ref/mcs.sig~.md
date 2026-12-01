# mcs.sig~

> Convert numbers to audio signals (multichannel output)

Use the `mcs.sig~` object to convert a list of numbers into a multi-channel audio signal.

**Tags:** MSP

## Inlets

- **0** (float): Sets Value

## Outlets

- **0** (multi-channel signal): Output

## Arguments

### initial-output-value `number` *(optional)*

Initial signal values

One or more numbers set the initial output signal values. The number of values entered determines the number of channels in the multi-channel output signal.

## Messages

### `int input`

Number to be output as a `signal`

TEXT_HERE

### `float input`

Number to be output as a `signal`

TEXT_HERE

### `list input`

Set output values

A list sets values for each channel corresponding to the position of the number in the list.

### `set index value`

Set the value for each output

The message `set` followed by an int, then a float, sets the value for a specified channel in the output. The first `int` argument sets the channel. The second `float` argument sets the value for that channel. The index starts at 0 for the first channel.

### `signal`

Has no effect

TEXT_HERE

## Attributes

### chans `(int, get/set)`

*Output Channels*

Output Channels

Sets the number of channels in the output multi-channel signal. If `chans` is changed while audio is on, the change takes effect after the audio is stopped and restarted.

## See Also

- [line~](line~.md)
- [sig~](sig~.md)
- [snapshot~](snapshot~.md)
