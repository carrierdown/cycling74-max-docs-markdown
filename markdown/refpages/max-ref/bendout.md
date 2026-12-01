# bendout

**Module:** max · **Category:** MIDI

> Send MIDI pitch bend messages

Transmits MIDI pitchbend values to a MIDI device.

**Tags:** Max, MIDI

## Inlets

- **0**: Pitch Bend Amount
- **1**: MIDI Channel

## Arguments

### port `symbol` *(optional)*

MIDI port (a-z)

Specifies the port for transmitting MIDI pitch bend messages. Channel numbers greater than 16 received in the right inlet will be wrapped around to stay within the 1-16 range. If there is no argument, `bendout` initially transmits out port `a`, on MIDI channel 1.

### port-and-channel `list`

MIDI port (a-z) and channel

and `int` A letter and number combination (separated by a space) indicates a port and a specific MIDI channel on which to transmit pitch bend messages. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### midi-device `symbol` *(optional)*

MIDI device name

The name of a MIDI output device may be used as the first argument to specify the port. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

### channel `int`

Extended MIDI channel number

A number alone can be used in place of a letter and number combination. The exact meaning of the channel number argument depends on the channel offset specified for each port in the MIDI Setup dialog.

## Messages

### `int input`

Send MIDI pitch bend data

In left inlet: The number is transmitted as a MIDI pitch bend value on the specified channel and port. Numbers are limited between 0 and 127.

### `float input`

Send MIDI pitch bend data

Converted to `int`.

### `anything MIDI-port`

See the `port` message

### `(mouse)`

Select a MIDI port

Double-clicking on a `bendout` object shows a pop-up menu for choosing a MIDI port or device.

### `in1 MIDI-channel`

Set MIDI channel

In right inlet: The number is stored as the channel number on which to transmit the pitch bend messages.

### `port MIDI-port`

Set the MIDI port

In left inlet: The word `port`, followed by a letter `a-z` or the name of a MIDI output port or device, specifies the port used to transmit MIDI messages. The word `port` is optional and may be omitted. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

## Attributes

### matchport `(int, get/set)`

*Enable MIDI for exact port match only*

Enable MIDI for exact port match only

If the `port` argument doesn't match an existing port or device name, set the object's MIDI port to 'none'.

Default: `0`

### name `(symbol, get/set)`

*Port Name*

Port Name

Set the object's MIDI port based on a device name. The attribute will attempt to do a case-sensitive partial string match based on the attribute's value.

## See Also

- [bendin](bendin.md)
- [midiout](midiout.md)
- [xbendout](xbendout.md)
- [xbendin](xbendin.md)
