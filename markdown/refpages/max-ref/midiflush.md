# midiflush

**Module:** max · **Category:** MIDI

> Send MIDI note-offs for hanging note-ons

Analyzes a raw MIDI stream (from `midiin` or `seq`), counting the number of note-ons received for each note and MIDI channel. When it is sent a `bang`, MIDI note-off messages are sent for any notes which have not been turned off.

This object is useful in conjunction with `seq`, which doesn't turn its notes off when it receives the `stop` message. At all times, `midiflush` echoes its input to output.

**Tags:** Max, MIDI

## Inlets

- **0**: Raw MIDI Data, bang flushes held notes

## Outlets

- **0**: Raw MIDI Data

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send necessary note-off messages

When `midiflush` receives a `bang`, it outputs MIDI note-off messages for all note-ons which have not been matched by note-offs since the object was created (or the last `bang` message was sent).

### `int input`

Evaluate and pass through

Raw MIDI data from a source such as `seq` or `midiin` will be passed through unchanged, while the object observes which note-on messages on each channel have not received matching note-off messages.

### `clear`

Clear stored note-ons

Erases any note-ons held by `midiflush`, without sending any note-offs.

## See Also

- [flush](flush.md)
- [midiin](midiin.md)
- [midiinfo](midiinfo.md)
- [midiout](midiout.md)
