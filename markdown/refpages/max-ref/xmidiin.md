# xmidiin

**Module:** max · **Category:** MIDI

> Output raw MIDI data

Listens to a specified MIDI port and output the raw MIDI data received.

**Tags:** Max, MIDI

## Inlets

- **0**: port Message Sets MIDI Input Port/Device
- **1**:

## Outlets

- **0**: Raw MIDI Messages

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port (a-z) from which to receive incoming MIDI messages. If there is no argument, `xmidiin` receives from port `a` (or the first input port listed in the MIDI Setup dialog.)

### device `symbol` *(optional)*

MIDI input device

The name of a MIDI input device may be used as the first argument to specify the port. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

## Messages

### `anything port`

Set the MIDI input device

Performs the same functions as `port`.

### `(mouse)`

Select MIDI device

Double-clicking on a `xmidiin` object shows a pop-up menu for choosing a MIDI port or device.

### `(MIDI)`

Output raw MIDI bytes

The `xmidiin` object receives all MIDI messages from a MIDI input device.

### `lastport`

Report the name of the actively sending MIDI device

The word `lastport` will report the name of the device which most recently sent MIDI bytes through the `xmidiin` object from the rightmost outlet, if present.

### `port port`

Set the MIDI input device

The word `port`, followed by a letter `a`- `z` or the name of a MIDI input port or device, sets the port from which the object receives incoming MIDI messages. The word `port` is optional and may be omitted. The name 'all' can be used to enable the reception of MIDI messages from any port. The name 'none' can be used to prevent the object from receiving MIDI messages from any port.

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
- [midiformat](midiformat.md)
- [midiinfo](midiinfo.md)
- [midiformat](midiformat.md)
- [midiparse](midiparse.md)
- [mpeconfig](mpeconfig.md)
- [mpeformat](mpeformat.md)
- [mpeparse](mpeparse.md)
- [noteout](noteout.md)
- [polymidiin](polymidiin.md)
- [sxformat](sxformat.md)
- [xbendout](xbendout.md)
- [xnoteout](xnoteout.md)
- [rtin](rtin.md)
- [sysexin](sysexin.md)
- [xnotein](xnotein.md)
- [xbendin](xbendin.md)
