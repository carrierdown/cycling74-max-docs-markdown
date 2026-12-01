# nrpnout

**Module:** max · **Category:** MIDI

> Format 14-bit MIDI NRPN messages

Format 14-bit MIDI Non-Registered Parameter Number messages to be transmitted using the `midiout` object.

A Non-Registered Parameter message comprises several groups of bytes to specify a 14-bit parameter number (2 groups for the for the most significant byte of the parameter number (MSB) and one for the least significant byte of the parameter number (LSB)), a 14-bit value (2 groups for the MSB and LSB of the value) or a 7-bit delta value (1 group), followed by a Null Function (2 groups) to terminate changes to the parameter.

**Tags:** TEXT_HERE

## Inlets

- **0**: Parameter Value (0-16383 or list MSB LSB)
- **1**: Parameter Delta Change (0-127)
- **2**: Non-Registered Parameter Number (0-16383)
- **3**: MIDI Channel

## Outlets

- **0**: Raw MIDI Bytes to midiout

## Arguments

### parameter-channel `list` *(optional)*

Parameter number and channel

The initial argument is an initial non-registered parameter number (in the range 0-16383) to be used in parameter changes messages formatted by `nrpnout`. Non-registered parameter numbers are automatically limited between 0 and 16383. The parameter number can also be expressed as a symbol formatted 'MSB:LSB' (for instance, '1:0' would specify parameter 128). If there is no controller number specified, the initial controller number is 0. Following the controller number argument is an initial value for the channel number with which to format control messages. If the channel argument is not present, `nrpnout` initially formats control messages on channel 1. In order for this argument to be used, a controller number argument must precede it. The channel number is clipped to the range 1-16.

## Messages

### `bang`

Output most recent value

Sends out a non-registered parameter message using the numbers currently stored in `nrpnout`

### `int input`

Send 14-bit non-registered parameter value

The number is a 14-bit non-registered parameter value to be formatted into a complete MIDI non-registered parameter number message by `nrpnout`.

### `list msb lsb`

Send 14-bit non-registered parameter value

A pair of two 7-bit values, most significant byte (MSB) followed by least significant byte (LSB). The 7-bit MSB will be bitshifted and ORd with the 7-bit LSB to specify a 14-bit non-registered parameter value. The 14-bit value will be formatted into a complete MIDI non-registered parameter number message by `nrpnout`.

### `in1 delta`

Send 7-bit non-registered parameter delta

In middle-left inlet: The delta will be formatted into a complete MIDI non-registered parameter number message by `nrpnout`. Deltas outside of the range -127-127 will be ignored.

### `in2 parameter`

Set the active non-registered parameter number

In middle-right inlet: The number is stored as the non-registered parameter number of the messages transmitted by `nrpnout`. Parameter numbers outside of the range 0-16383 will be ignored.

### `in3 channel`

Set the MIDI output channel

In right inlet: The number is stored as the MIDI channel for the continuous controller message sent out by `nrpnout`. Channel numbers will be clipped to stay within the 1-16 range.

### `set parameter`

Set the current parameter number.

An argument between `0` and `16383` ((1 << 14) - 1) will be stored as the non-registered parameter number of the messages transmitted by `nrpnout`. The `set` message also accepts an argument list comprising most signficant byte (MSB) followed by least significant byte (LSB). The 7-bit MSB will be bitshifted and ORd with the 7-bit LSB to specify a 14-bit parameter number. For instance, `set 1 0` would specify non-registered parameter number 128. The parameter number argument can also be expressed as a symbol formatted 'MSB:LSB'. For instance, `set 1:0` would specify non-registered parameter number 128. Non-registered parameter numbers outside of the range 0-16383 will be ignored.

## Attributes

### hires `(int, get/set)`

*Hi-resolution (14-bit) mode*

High resolution value mode

When enabled, `nrpnout` formats high resolution, 14-bit NRPN messages for the provided input. If you know that the parameter you are working with only responds to 7-bit values using the MSB, set `hires` to `0` to avoid inaccurate output from the object. If the parameter you are working with responds to 'high resolution' 7-bit values using an MSB of 0 and a value in the LSB, this setting will have no effect.

Default: `1`

### running `(int, get/set)`

*Use Running Status*

Use running status

If running status is enabled, the status byte of all but the first group of bytes in the formatted NRPN messages will be eliminated.

Default: `0`

## See Also

- [midiout](midiout.md)
- [ctlout](ctlout.md)
- [nrpnin](nrpnin.md)
- [xctlout](xctlout.md)
- [xbendout](xbendout.md)
- [xnoteout](xnoteout.md)
- [rpnin](rpnin.md)
- [rpnout](rpnout.md)
