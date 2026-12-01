# polyin

**Module:** max · **Category:** MIDI

> Received MIDI poly pressure

**Tags:** Max, MIDI

## Inlets

- **0**: port Message Sets MIDI Input Port/Device

## Outlets

- **0**: Key Pressure
- **1**: Key Number
- **2**: MIDI Channel

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port from which to receive incoming MIDI messages. If there is no argument, `polyin` receives from all channels on all ports.

### device `symbol` *(optional)*

MIDI input device

The name of a MIDI input device may be used as the first argument to specify the port. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

### port-channel `list`

MIDI port and channel

A letter and number combination (separated by a space) indicates a port and a specific MIDI channel on which to receive polyphonic key pressure messages. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### key-channel `list`

MIDI key and channel

A number and number combination (separated by a space) indicates a specific key and a specific MIDI channel on which to receive the polyphonic key pressure message. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### channel `int`

Extended MIDI channel

A number alone can be used in place of a letter and number combination. The exact meaning of the channel number argument depends on the channel offset specified for each port in the MIDI Setup dialog.

## Messages

### `anything MIDI-input-port (a through z)`

Select MIDI input device/port

Performs the same function as `port` but without need for the word, "port".

### `(mouse)`

Select MIDI input device/port

Double-clicking on a `polyin` object shows a pop-up menu for choosing a MIDI port or device.

### `(MIDI)`

Receive MIDI data

The `polyin` object receives its input from a MIDI poly pressure message received from a MIDI input device.

### `port port`

Select MIDI input device/port

The word `port`, followed by a letter `a-z` or the name of a MIDI input port or device, sets the port from which the object receives incoming program change messages. The word `port` is optional and may be omitted. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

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

- [midiin](midiin.md)
- [polyout](polyout.md)
