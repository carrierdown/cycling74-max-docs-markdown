# xnoteout

**Module:** max · **Category:** MIDI

> Format MIDI note messages with release velocity

**Tags:** Max, MIDI

## Inlets

- **0**: Pitch
- **1**: Velocity
- **2**: 1 for Note-on, 0 for Note-off
- **3**: MIDI Channel

## Outlets

- **0**: Raw MIDI Bytes to midiout

## Arguments

### channel `int` *(optional)*

Default MIDI channel

Sets an initial value for the MIDI channel of the outgoing messages. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range. If there is no argument, the initial channel number is `1`.

## Messages

### `bang`

Output most recent value

Sends out a MIDI message using the numbers currently stored in `xnoteout`.

### `int input`

Function depends on inlet

In left inlet: The number is used as the pitch value for a note-on or note-off message, and the message is sent out the outlet byte-by-byte. In left-middle inlet: The number is stored as the velocity for either a note-on or a note-off message. If no number has been received yet, the velocity for note-ons is `64`, and the velocity for note-offs is `0`. In right-middle inlet: The number is stored as the indicator of whether outgoing messages should be note-ons or note-offs. If the number is not 0, `xnoteout` will send out a note-on message. If the number is `0`, `xnoteout` will send out a note-off message with a release velocity. If no number has been received yet, it is initially `1` (note-on). In right inlet: The number is stored as the channel for the MIDI message sent out by `xnoteout`. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### `list pitch velocity note-flag channel`

Set all values, cause output

The first number is the pitch value, the second number is the velocity, the third number is the note-on/note-off indicator (non-zero for note-on, 0 for note-off), and the fourth number is the channel. The numbers are stored by `xnoteout`, and a MIDI note-on or note-off message is sent out.

### `in1 velocity`

Second inlet: Velocity value

Inlet numbering starts at 0. Second inlet: Integer is stored as the velocity for either a note-on or a note-off message. If no number has been received yet, the velocity for note-ons is `64`, and the velocity for note-offs is `0`.

### `in2 note-flag`

Third inlet: Note-on (1) or note-off (0) value

Inlet numbering starts at 0. Third inlet: The number is stored as the indicator of whether outgoing messages should be note-ons or note-offs. If the number is not 0, `xnoteout` will send out a note-on message. If the number is `0`, `xnoteout` will send out a note-off message with a release velocity. If no number has been received yet, it is initially `1` (note-on).

### `in3 channel`

Fourth inlet: MIDI channel

Inlet numbering starts at 0. Fourth inlet: The number is stored as the channel for the MIDI message sent out by `xnoteout`. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

## See Also

- [noteout](noteout.md)
- [midiout](midiout.md)
- [xnotein](xnotein.md)
