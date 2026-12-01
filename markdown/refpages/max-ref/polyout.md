# polyout

**Module:** max · **Category:** MIDI

> Send MIDI poly pressure

**Tags:** Max, MIDI

## Inlets

- **0**: Key Pressure
- **1**: Key Number
- **2**: MIDI Channel

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port for transmitting MIDI program change messages. When a letter argument is present, channel numbers greater than 16 received in the right inlet will be wrapped around to stay within the 1-16 range. If there is no argument, `polyout` initially transmits out port a, on MIDI channel 1.

### port-channel `list`

MIDI port and channel

A letter and number combination (separated by a space) indicates a port and a specific MIDI channel on which to transmit program change messages. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### device `symbol` *(optional)*

MIDI output device

The name of a MIDI output device may be used as the first argument to specify the port. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

### channel `int`

Extended MIDI channel

A number alone can be used in place of a letter and number combination. The exact meaning of the channel number argument depends on the channel offset specified for each port in the MIDI Setup dialog.

## Messages

### `int input`

Send MIDI poly pressure

In left inlet: The number has 1 subtracted from it and then is transmitted as a poly pressure value on the specified channel and port. Numbers are limited between 1 and 128, and are sent out as poly pressure values of 0 to 127.

### `float input`

Function depends on inlet

Converted to `int`.

### `anything port`

Set the MIDI output device

Performs the same function as `port` but without need for the word, "port".

### `(mouse)`

Select a MIDI output device

Double-clicking on a `polyout` object shows a pop-up menu for choosing a MIDI port or device.

### `in1 key`

Set key value

In middle inlet: The number is stored as the key number, to be used with pressure values received in the left inlet. Numbers are limited between 0 and 127.

### `in2 channel`

Set MIDI channel

In right inlet: The number is stored as the channel number on which to transmit the program change messages.

### `port port`

Set the MIDI output device

The word `port`, followed by a letter `a`- `z` or the name of a MIDI output port or device, specifies the port used to transmit the MIDI messages. The word `port` is optional and may be omitted. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

### `list value key channel`

Set all values with a list

In left inlet: The first number is the pressure value, the second number is the key number, and the third number is the channel, of a transmitted MIDI polyphonic key pressure message.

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

- [midiout](midiout.md)
- [polyin](polyin.md)
