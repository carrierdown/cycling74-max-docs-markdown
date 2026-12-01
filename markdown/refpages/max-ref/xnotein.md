# xnotein

**Module:** max · **Category:** MIDI

> Interpret MIDI note messages with release velocity

**Tags:** Max, MIDI

## Inlets

- **0**: Raw MIDI Bytes From midiin

## Outlets

- **0**: Pitch
- **1**: Velocity
- **2**: 1 for Note-on, 0 for Note-off
- **3**: MIDI Channel

## Arguments

### channel `int` *(optional)*

MIDI channel

Specifies a channel number on which to look for incoming MIDI note-on and note-off messages. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range. If there is no argument, `xnotein` recognizes note-on and note-off messages on all MIDI channels, and the channel number of the message is sent out the rightmost outlet.

## Messages

### `int input`

Receive and interpret MIDI input

The numbers are individual bytes of a MIDI stream from `midiin`. Whereas a note-on with a velocity of 0 is most commonly used to indicate a note-off, `xnotein` also recognizes the MIDI note-off command, and outputs its release velocity.

## See Also

- [notein](notein.md)
- [midiin](midiin.md)
- [xnoteout](xnoteout.md)
