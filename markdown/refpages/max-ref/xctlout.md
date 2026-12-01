# xctlout

**Module:** max · **Category:** MIDI

> Format 14-bit MIDI controller messages

Format 14-bit MIDI continuous controller messages to be transmitted using the `midiout` object.

A single 14-bit MIDI continuous controller message comprises two groups of bytes, one for the most significant byte of the value (MSB, on controller 0-95) and one for the least significant byte (LSB, on the MSB controller + 32).

**Tags:** Max

## Inlets

- **0**: Controller Value (0-16383 or list MSB LSB)
- **1**: Controller Number (MSB, 0-95)
- **2**: MIDI Channel

## Outlets

- **0**: Raw MIDI Bytes to midiout

## Arguments

### ctrllr-channel `list` *(optional)*

Controller and channel

The initial argument is an initial high resolution controller number (in the range 0-95) to be used in control messages formatted by `xctlout`. Controller numbers are automatically limited between 0 and 95. If there is no controller number specified, the initial controller number is 1. Following the controller number argument is an initial value for the channel number with which to format control messages. If the channel argument is not present, `xctlout` initially formats control messages on channel 1. In order for this argument to be used, a controller number argument must precede it. The channel number is clipped to the range 1-16.

## Messages

### `bang`

Output most recent value

Sends out a high resolution MIDI continuous controller message using the numbers currently stored in `xctlout`

### `int input`

Send 14-bit continuous controller value

The number is a 14-bit continuous controller value to be formatted into a complete high resolution MIDI continuous controller message by `xctlout`.

### `float input`

Send 14-bit continuous controller value

The number is a 14-bit continuous controller value to be formatted into a complete high resolution MIDI continuous controller message by `xctlout`.

### `list msb lsb`

Send 14-bit continuous controller value

A pair of two 7-bit values (most significant byte (MSB) followed by least significant byte (LSB)) will be ORd together to form a single 14-bit continuous controller value. The 14-bit value will be formatted into a complete high resolution MIDI continuous controller message by `xctlout`.

### `in1 controller`

Set the active MIDI continuous controller number

In middle inlet: The number is stored as the controller number of the control change messages transmitted by `xctlout`. Controller numbers outside of the range 0-95 will be ignored.

### `in2 channel`

Set the MIDI output channel

In right inlet: The number is stored as the MIDI channel for the continuous controller message sent out by `xctlout`. Channel numbers will be clipped to stay within the 1-16 range.

## Attributes

### lsbfirst `(int, get/set)`

*Transmit LSB before MSB*

Send the controller's LSB bytes first

When enabled, the LSB group of bytes in the formatted continuous controller messages will be transmitted first, followed by the MSB group. This is required by some MIDI hardware.

Default: `0`

### running `(int, get/set)`

*Use Running Status*

Use running status

If running status is enabled, the status byte of the second (LSB) group of bytes in the formatted continuous controller messages will be eliminated.

Default: `0`

## See Also

- [midiout](midiout.md)
- [ctlout](ctlout.md)
- [xctlin](xctlin.md)
- [xbendout](xbendout.md)
- [xnoteout](xnoteout.md)
- [nrpnout](nrpnout.md)
- [rpnout](rpnout.md)
