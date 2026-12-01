# xctlin

**Module:** max · **Category:** MIDI

> Output received 14-bit MIDI control values

Output the value from a specific 14-bit controller pair and MIDI channel.

**Tags:** TEXT_HERE

## Inlets

- **0**: Raw MIDI Bytes From midiin

## Outlets

- **0**: Controller Value (14-bit)
- **1**: Controller Number (MSB)
- **2**: MIDI Channel

## Arguments

### ctrllr-channel `list` *(optional)*

Controller and channel

The initial argument is a single high resolution controller number (in the range 0-95) to be recognized by `xctlin`. If there is no controller number, or if the argument is a negative number, `xctlin` recognizes all high resolution controller numbers. If a single controller number is specified in the argument, the outlet which normally sends the controller number is unnecessary, and is not created. Following the controller number argument is a single channel number on which to receive control messages. If the channel argument is not present, `xctlin` receives control messages on all channels. In order for this argument to be used, a controller number argument must precede it. To specify a channel number without specifying a controller number, use `-1` for the controller number. The channel number is clipped to the range 1-16.

## Messages

### `int input`

Evaluate as 14-bit MIDI CC data.

The numbers are individual bytes of a MIDI message stream, received from an object such as `midiin`.

### `list input`

Evaluate as 14-bit MIDI CC data.

The numbers are bytes of a MIDI message stream, received from an object such as `midiin`.

### `set controller?`

Set the current controller number.

The message `set` without any arguments, or with an argument of `-1`, will cause `xctlin` to output incoming 14-bit MIDI continuous controller messages from any high resolution controller. An argument between `0` and `95` (the MIDI high resolution controller numbers) will cause `xctlin` to only output incoming 14-bit MIDI continuous controller messages from the controller specified.

## Attributes

### lsbfirst `(int, get/set)`

*Transmit LSB before MSB*

Parse incoming messages with the LSB byte group first.

When enabled, the LSB group of bytes in the incoming continuous controller messages will be parsed first, followed by the MSB group. This ordering is unusual, but is required by some MIDI hardware.

Default: `0`

## See Also

- [midiin](midiin.md)
- [ctlin](ctlin.md)
- [xctlout](xctlout.md)
- [xbendin](xbendin.md)
- [xnotein](xnotein.md)
- [nrpnin](nrpnin.md)
- [rpnin](rpnin.md)
