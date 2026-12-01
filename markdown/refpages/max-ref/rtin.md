# rtin

**Module:** max · **Category:** MIDI

> Receive MIDI real time messages

Receives and outputs MIDI real time messages transmitted from a specified MIDI input device.

**Tags:** Max, MIDI

## Inlets

- **0**: port Message Sets MIDI Input Port/Device

## Outlets

- **0**: Incoming MIDI Clock Messages

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port (a-z) from which to receive incoming MIDI real time messages. If there is no argument, `rtin` receives from port `a` (or the first input port listed in the `MIDI Setup` dialog.)

### device `symbol` *(optional)*

MIDI input device

The name of a MIDI input device may be used as the first argument to specify the port. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

## Messages

### `anything port`

Set the MIDI input device

Performs the same function as `port` but without need for the word, "port".

### `(mouse)`

Select a MIDI input device

Double-clicking on an `rtin` object shows a pop-up menu for choosing a MIDI port or device.

### `(MIDI)`

Output MIDI real-time message

The `rtin` object receives its input from a MIDI real-time message received from a MIDI input device.

### `port MIDI-port`

Set the MIDI input device

The word `port`, followed by a letter `a-z` or the name of a MIDI input port or device, sets the port from which the object receives incoming MIDI messages. The word `port` is optional and may be omitted. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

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

- [clocker](clocker.md)
- [metro](metro.md)
- [midiin](midiin.md)
- [seq](seq.md)
