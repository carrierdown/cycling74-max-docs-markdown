# ctlin

**Module:** max · **Category:** MIDI

> Output received MIDI control values

Output the value from a specific controller number and MIDI channel.

**Tags:** Max, MIDI

## Inlets

- **0**: port Message Sets MIDI Input Port/Device

## Outlets

- **0**: Controller Value
- **1**: Controller Number
- **2**: MIDI Channel

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port (a-z) from which to receive incoming control messages. If there is no letter present as an argument, `ctlin` can receive from all ports.

### device `symbol` *(optional)*

MIDI input device

The name of a MIDI input device may be used as the first argument to specify the port. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

### ctrllr-channel `list` *(optional)*

Controller and channel

Following the (optional) port argument, the next argument is a single controller number to be recognized by `ctlin`. If there is no controller number, or if the argument is a negative number, `ctlin` recognizes all controller numbers. If a single controller number is specified in the argument, the outlet which normally sends the controller number is unnecessary, and is not created. Following the controller number argument is a single channel number on which to receive control messages. If the channel argument is not present, `ctlin` receives control messages on all channels. In order for this argument to be used, a controller number argument must precede it. To specify a channel number without specifying a controller number, use `-1` for the controller number. If a single channel number is specified as an argument, the outlet which normally sends the channel number is unnecessary, and is not created. If a port has been specified with a letter argument, channel numbers greater than 16 will be wrapped around to stay within the 1-16 range. If no port argument is present, a channel number can be used in place of a letter and number combination. The exact meaning of the channel number argument depends on the channel offset specified for each port in the MIDI Setup dialog.

## Messages

### `anything port`

Set the MIDI input device

Performs the same function as `port`.

### `(mouse)`

Select a MIDI input device

Double-clicking on a `ctlin` object shows a pop-up menu for choosing a MIDI port or device.

### `(MIDI)`

Output control change message

`ctlin` receives its input from a MIDI control change message received from a MIDI input device.

### `port port`

Set the MIDI input device

The word `port`, followed by a letter `a`- `z` or the name of a MIDI input port or device, sets the port from which the object receives incoming control messages. The word `port` is optional and may be omitted. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

### `set controller`

Set a single controller for output

The word `set`, followed by a number from 0 to 127, specifies a single controller number to be paid attention to by the `ctlin` object. If the `ctlin` object was created with no argument, `set` with an argument of `-1` will cause the object to listen for all controller numbers (otherwise, `set -1` will be ignored).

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
- [ctlout](ctlout.md)
- [midiin](midiin.md)
- [notein](notein.md)
- [rtin](rtin.md)
- [xbendin](xbendin.md)
