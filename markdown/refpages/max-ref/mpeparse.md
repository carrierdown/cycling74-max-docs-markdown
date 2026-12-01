# mpeparse

**Module:** Max · **Category:** MIDI

> Interpret raw MPE MIDI data

Separates raw Multidimensional Polyphonic Expression (MPE) MIDI bytes into standard message types.

**Tags:** TEXT_HERE

## Inlets

- **0**: MIDI Message Input

## Outlets

- **0**: Note-on and Note-off (list: Pitch, Velocity)
- **1**: Poly Key Pressure (list: Key, Value)
- **2**: Control Change (list: Controller Number, Value)
- **3**: Program Change
- **4**: Aftertouch
- **5**: Pitch Bend
- **6**: Voice Number (-1 if Global)
- **7**: Zone First Channel
- **8**: Zone Index (-1 if Global)
- **9**: mpeevent Message (list: mpeevent, Zone First Channel, Zone Index, Voice Number, Channel Number, MIDI Message Number, Data)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Clear partial MIDI messages

Clears the `mpeparse` object's memory of any partial MPE MIDI message received up to that point.

### `int byte`

Evaluate and output MPE MIDI messages

Numbers received in the inlet are treated as bytes of a MIDI message (usually from a `midiin` or `polymidiin` object). The status byte determines the outlet which will be used to output the data bytes.

### `float byte`

Evaluate and output MPE MIDI messages

Converted to `int`.

### `mpeevent MPE-messages`

Parse MPE messages

The word 'mpeevent' followed by 6 integers, which specify the Zone First Channel, Zone Index, Voice Number, Channel Number, MIDI Message Number, and Data.

## Attributes

### hires `(int, get/set)`

*High-resolution Pitch Bend*

High-resolution Pitch Bend

The `hires` attribute is used to support high-resolution pitch bend scaling. When the attribute is set to 0, `mpeparse` will accept and output pitch bend integer values in the standard MIDI range of 0 to 127. When the attribute is set to 1, it accepts high resolution MIDI data and outputs float values in the range of -1 to 1. When the attribute is set to 2, it accepts high resolution MIDI data and outputs integer values in the range of -8192 to 8191 (standard 14-bit MIDI high resolution pitch bend range).

Default: `0`

Values:
- `Off (0-127)` — Standard 8-bit MIDI pitch bend range (default)
- `Float (-1 to 1)` — Uses pitch bend messages in the audio signal range
- `14-bit Fixed (-8192 to 8191)` — Standard 14-bit MIDI high resolution pitch bend range

### index `(int, get/set)`

*Output on Nth Note Held Down*

Output on Nth Note Held Down

Set mpeparse to output only on the specified voice number (from 1 to 15).

Default: `0`

### strict `(int, get/set)`

*Enforce MPE Scope*

Enforce MPE Scope

TEXT_HERE

Default: `0`

## See Also

- [midiin](midiin.md)
- [midiformat](midiformat.md)
- [midiparse](midiparse.md)
- [mpeconfig](mpeconfig.md)
- [mpeformat](mpeformat.md)
- [polymidiin](polymidiin.md)
