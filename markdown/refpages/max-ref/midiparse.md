# midiparse

**Module:** max · **Category:** Notes

> Interpret raw MIDI data

Separates raw MIDI bytes into standard message types. This object works particularly well formatting the output of the `midiin` and `seq` objects.

**Tags:** Max, Notes

## Inlets

- **0**: MIDI Message Input

## Outlets

- **0**: Note-on and Note-off (list: Pitch, Velocity)
- **1**: Poly Key Pressure (list: Key, Value)
- **2**: Control Change (list: Controller Number, Value)
- **3**: Program Change
- **4**: Aftertouch
- **5**: Pitch Bend
- **6**: MIDI Channel
- **7**: midievent Message

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Clear partial MIDI messages

Clears the `midiparse` object's memory of any partial MIDI message received up to that point.

### `int byte`

Evaluate and output MIDI messages

Numbers received in the inlet are treated as bytes of a MIDI message (usually from a `seq` or `midiin` object). The status byte determines the outlet which will be used to output the data bytes.

### `float byte`

Evaluate and output MIDI messages

Converted to `int`.

## Attributes

### hires `(int, get/set)`

*High-resolution Pitch Bend*

High-resolution Pitch Bend

The `hires` attribute is used to support high-resolution pitch bend scaling. When the attribute is set to 0 (default), `midiparse` will accept and output pitch bend integer values in the standard MIDI range of 0 to 127. When the attribute is set to 1, it accepts high resolution MIDI data and outputs float values in the range of -1 to 1. When the attribute is set to 2, it accepts high resolution MIDI data and outputs integer values in the range of -8192 to 8191 (standard 14-bit MIDI high resolution pitch bend range).

Default: `0`

Values:
- `Off (0-127)` — Standard 8-bit MIDI pitch bend range (default)
- `Float (-1 to 1)` — Uses pitch bend messages in the audio signal range
- `14-bit Fixed (-8192 to 8191)` — Standard 14-bit MIDI high resolution pitch bend range

## See Also

- [borax](borax.md)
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
