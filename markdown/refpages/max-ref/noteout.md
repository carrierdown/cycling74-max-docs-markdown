# noteout

**Module:** max · **Category:** MIDI

> Transmit MIDI note messages

Transmits note-on and note-off messages to a MIDI device.

**Tags:** Max, MIDI

## Inlets

- **0**: Pitch
- **1**: Velocity (0 for Note-off)
- **2**: MIDI Channel

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port (a-z) for transmitting MIDI note messages. Channel numbers greater than 16 received in the right inlet will be wrapped around to stay within the 1-16 range. If there is no argument, `noteout` initially transmits out port `a`, on MIDI channel 1.

### port-channel `list`

MIDI port and channel

A letter and number combination (separated by a space) indicates a port and a specific MIDI channel on which to transmit note messages. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### device `symbol` *(optional)*

MIDI output device

The name of a MIDI output device may be used as the first argument to specify the port. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

### channel `int`

Extended MIDI channel

A number alone can be used in place of a letter and number combination. The exact meaning of the channel number argument depends on the channel offset specified for each port in the MIDI Setup dialog.

## Messages

### `int input`

Store pitch and cause output

In left inlet: The number is the pitch value of a MIDI note message transmitted on the specified channel and port. Numbers are limited between 0 and 127.

### `float input`

Function depends on inlet

Converted to `int`.

### `anything port`

Set the MIDI output device

Performs the same function as `port` but without need for the word, "port".

### `(mouse)`

Select a MIDI output device

Double-clicking on a `noteout` object shows a pop-up menu for choosing a MIDI port or device.

### `in1 velocity`

Store velocity value

In middle inlet: The number is stored as the velocity of a note message, to be used with pitch values received in the left inlet. Numbers are limited between 0 and 127. 0 is considered a note-off message, 1-127 are note-on messages.

### `in2 channel`

Store the MIDI channel for output

In right inlet: The number is stored as the channel number on which to transmit the note-on messages.

### `port port`

Set the MIDI output device

In left inlet: The word `port`, followed by a letter `a-z` or the name of a MIDI output port or device, specifies the port used to transmit the MIDI messages. The word `port` is optional and may be omitted. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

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

- [ctlout](ctlout.md)
- [midiout](midiout.md)
- [notein](notein.md)
- [nslider](nslider.md)
- [xbendout](xbendout.md)
- [xnoteout](xnoteout.md)
