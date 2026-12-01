# midiformat

**Module:** max · **Category:** Notes

> Prepare data in the form of a MIDI message

Numbers received in the inlets are used as data for MIDI messages. The data is formatted into a complete MIDI message (with the status byte determined by the inlet) and sent out the outlet as individual bytes.

**Tags:** Max, Notes

## Outlets

- **0**: MIDI Message Output
- **1**: midievent Message Output

## Arguments

### initial-MIDI-channel-number `int` *(optional)*

TEXT_HERE

Sets an initial value for the channel number of the MIDI messages. Numbers greater than 16 are wrapped around to stay between 1 and 16. If there is no argument, the channel number is initially set to `1`.

### initial-MIDI-channel-number `float` *(optional)*

TEXT_HERE

Converted to `int`.

## Messages

### `int value`

Depends on inlet

Function depends on inlet. See inlet entries, `in1` `in2` `in3` `in4` `in5` `in6` `in7`, for descriptions.

### `float value`

Depends on inlet

Function depends on inlet. See inlet entries, `in1` `in2` `in3` `in4` `in5` `in6` `in7`, for descriptions.

### `list value`

Depends on inlet

Function depends on inlet. See inlet entries, `in1` `in2` `in3` `in4` `in5` `in6` `in7`, for descriptions.

### `in1 pitch-value and velocity`

In leftmost inlet: The first number is a pitch value and the second number is a velocity value, to be formatted into a note-on message.

### `in2 aftertouch and pitch-value`

In 2nd inlet: The first number is an aftertouch (pressure) value and the second number is a pitch value (key number), to be formatted into a polyphonic key pressure message.

### `in3 control-value and controller-number`

In 3rd inlet: The first number is a controller number and the second number is a control value, to be formatted into a control message.

### `in4 program-change-value`

In 4th inlet: The value is formatted into a program change message.

### `in5 aftertouch`

In 5th inlet: The value is formatted into an aftertouch (channel pressure) message.

### `in7 MIDI-channel-number`

In rightmost inlet: The number is stored as the channel number of the MIDI messages.

In rightmost inlet: The number is stored as the channel number of the MIDI messages. The actual value of the status byte is dependent on the channel. Numbers greater than 16 are wrapped around to stay between 1 and 16.

## Attributes

### hires `(int, get/set)`

*High-resolution Pitch Bend*

High-resolution Pitch Bend

The `hires` attribute is used to support high-resolution pitch bend scaling. When the attribute is set to 0, the pitch bend inlet will accept integer values in the standard MIDI range of 0 to 127. When the attribute is set to 1, it accepts float values in the audio signal range of -1 to 1. When the attribute is set to 2, it accepts integer values in the range of -8192 to 8191 (standard 14-bit MIDI high resolution pitch bend range).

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
