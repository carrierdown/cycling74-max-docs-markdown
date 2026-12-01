# flush

**Module:** max · **Category:** Notes

> Output MIDI note-offs for held notes

Outputss note-off messages for any held note-ons. `flush` keeps track of all note-ons passed through it, and produces note-off messages for any held notes when it receives a `bang` message.

**Tags:** Max, MIDI, Notes

## Inlets

- **0**: Pitch Input, bang Flushes Held Notes
- **1**: Velocity Input

## Outlets

- **0**: Pitch Output
- **1**: Velocity Output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send note-off message for held notes

Immediately sends note-offs for any pitches that have passed through as note-ons but not as note-offs by sending 0 out its right outlet followed by a pitch value out its left outlet.

### `int pitch`

MIDI pitch value

The number is treated as the pitch value of a pitch-velocity pair and the note is sent out.

### `clear`

Clears all received note data

In left inlet: Erases any numbers held by `flush`, without sending any note-offs.

### `in1 velocity`

MIDI velocity value

The number is stored as the velocity to be paired with numbers received in the left inlet.

## See Also

- [bag](bag.md)
- [borax](borax.md)
- [makenote](makenote.md)
- [midiflush](midiflush.md)
- [offer](offer.md)
- [stripnote](stripnote.md)
- [sustain](sustain.md)
