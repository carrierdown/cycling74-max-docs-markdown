# midiout

**Module:** max · **Category:** MIDI

> Transmit raw MIDI data

Transmits raw MIDI data to a specified port.

**Tags:** Max, MIDI

## Inlets

- **0**: Raw MIDI Messages

## Arguments

### port `symbol` *(optional)*

MIDI port ID

Specifies the port (a-z) for transmitting MIDI data. If there is no argument, `midiout` transmits out port `a` (or the first output port listed in the MIDI Setup dialog.)

### device `symbol` *(optional)*

MIDI output device

The name of a MIDI output device may be used as the first argument to specify the port. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

## Messages

### `int byte`

Send a byte to a MIDI device

The number is transmitted as a byte of a MIDI message to the specified port.

### `float message`

Send a byte to a MIDI device

Converted to `int`.

### `list bytes`

Send values to a MIDI device

The numbers are transmitted sequentially as individual bytes of a MIDI message to the specified port.

### `anything port`

Set the MIDI output device

Performs the same function as `port`.

### `(mouse)`

Select MIDI output device

Double-clicking on a `midiout` object shows a pop-up menu for choosing a MIDI port or device.

### `port port`

Set the MIDI output device

The word `port`, followed by a letter `a-z` or the name of a MIDI output port or device, specifies the port used to transmit the MIDI messages. The word `port` is optional and may be omitted. The name 'none' can be used to prevent the object from transmitting MIDI messages on any port.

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

- [midiformat](midiformat.md)
- [midiin](midiin.md)
- [midiinfo](midiinfo.md)
- [midiparse](midiparse.md)
- [midiselect](midiselect.md)
- [mpeconfig](mpeconfig.md)
- [mpeformat](mpeformat.md)
- [mpeparse](mpeparse.md)
- [noteout](noteout.md)
- [polymidiin](polymidiin.md)
- [sxformat](sxformat.md)
- [xbendout](xbendout.md)
- [xnoteout](xnoteout.md)
