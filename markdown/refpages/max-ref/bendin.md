# bendin

**Module:** max · **Category:** MIDI

> Output MIDI pitch bend values

Outputs pitch bend values received from a MIDI device. The MIDI port and channel can be chosen with messages or by double-clicking on the object.

**Tags:** Max, MIDI

## Inlets

- **0**: port Message Sets MIDI Input Port/Device

## Outlets

- **0**: Pitch Bend Amount
- **1**: MIDI Channel

## Arguments

### port `symbol` *(optional)*

MIDI port (a-z)

Specifies the port from which to receive incoming pitch bend messages. If there is no argument, `bendin` receives from all channels on all ports.

### midi-device `symbol` *(optional)*

MIDI device name

The name of a MIDI input device may be used as the first argument to specify the port. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

### port-and-channel `symbol`

MIDI port (a-z) and channel

A letter and number combination (separated by a space) indicates a port and a specific MIDI channel on which to receive pitch bend messages. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### channel `int`

Extended MIDI channel number

A number alone can be used in place of a letter and number combination. The exact meaning of the channel number argument depends on the channel offset specified for each port in the `MIDI Setup` dialog.

## Messages

### `anything arguments`

See the `port` message

### `(mouse)`

Select a MIDI port

Double-clicking on a `bendin` object shows a pop-up menu for choosing a MIDI port or device.

### `(MIDI)`

Receive MIDI input

The `bendin` object receives its input from a MIDI pitch bend message received from a MIDI input device.

### `port MIDI-port`

Set the MIDI port

The word `port`, followed by a letter `a-z` or the name of an MIDI port or device, sets the port from which the object receives incoming pitch bend messages. The word `port` is optional and may be omitted. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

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

- [bendout](bendout.md)
- [ctlin](ctlin.md)
- [midiin](midiin.md)
- [notein](notein.md)
- [rtin](rtin.md)
- [xbendout](xbendout.md)
- [xbendin](xbendin.md)
