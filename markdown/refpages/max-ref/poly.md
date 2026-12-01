# poly

**Module:** max · **Category:** Notes

> Allocate notes to different voices

Provides polyphonic voice-allocation by allocating data to different individual voices.

**Tags:** Max, MIDI, Notes

## Inlets

- **0**: Pitch or list with Pitch and Velocity
- **1**: Velocity

## Outlets

- **0**: Voice Number
- **1**: Pitch
- **2**: Velocity
- **3**: Overflow Notes

## Arguments

### voices `number` *(optional)*

Number of voices

Sets the number of voices to which `poly` can allocate notes (thus limiting the number of notes `poly` can hold at one time). If there is no argument present, `poly` will hold up to 16 notes.

### steal-mode `int` *(optional)*

Voice steal mode

If there is no second argument, or if the second argument is `0`, `poly` sends any notes it cannot hold out the rightmost outlet. If there is a non=zero second argument, `poly` steals voices: when `poly` receives more notes than it has voices, it turns off the note it has held the longest and puts the new note in its place.

## Messages

### `int pitch`

Input pitch, cause output

The number is treated as the pitch value of pitch-velocity pair and the note is sent out.

### `in1 velocity`

Input velocity

The number is stored as the velocity to be paired with numbers received in the left inlet.

### `stop`

Send note-offs for held notes

In left inlet: Immediately sends note-offs for all the notes currently being held by `poly`, freeing all voices.

## See Also

- [borax](borax.md)
- [flush](flush.md)
- [makenote](makenote.md)
