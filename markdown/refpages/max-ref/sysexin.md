# sysexin

**Module:** max · **Category:** MIDI

> Receive MIDI system exclusive messages

Receives MIDI system exclusive messages from a MIDI input device. It takes an optional argument for port selection. If a MIDI system exclusive message is received, `sysexin` outputs raw MIDI as integers.

**Tags:** Max, MIDI

## Inlets

- **0**: port Message Sets MIDI Input Port/Device

## Outlets

- **0**: System-Exclusive Messages

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port (a-z) from which to receive incoming MIDI system exclusive messages. If there is no argument, `sysexin` receives from port `a` (or the first input port listed in the MIDI Setup dialog.)

### device `symbol` *(optional)*

MIDI input device

The name of a MIDI input device may be used as the first argument to specify the port. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

## Messages

### `anything port`

Set the MIDI input device

Performs the same function as `port` but without need for the word, "port".

### `(mouse)`

Select a MIDI input device

Double-clicking on a `sysexin` object shows a pop-up menu for choosing a MIDI port or device.

### `(MIDI)`

Output received MIDI sysex messages

The `sysexin` object receives its input from a MIDI sysex message received from a MIDI input device.

### `port port`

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

- [midiin](midiin.md)
- [sxformat](sxformat.md)
