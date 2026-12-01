# sustain

**Module:** max · **Category:** Notes

> Hold note-off messages for release

Holds any notes with velocities of 0 until instructed to release them. This provides for sustain pedal-like behavior when working with incoming MIDI notes.

**Tags:** Max, Notes

## Inlets

- **0**: Pitch
- **1**: Velocity
- **2**: Sustain On = 1, Off = 0

## Outlets

- **0**: Pitch
- **1**: Velocity

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int input`

Function depends on inlet

In left inlet: The number is the pitch value of a pitch-velocity pair. If the velocity value currently held by `sustain` is not 0, then the pair is sent out immediately. If the velocity is `0`, the note-off is either sent out or held, depending on whether `sustain` is turned on. In middle inlet: The number is stored as a velocity to be paired with pitch numbers received in the left inlet. In right inlet: If the number is not 0, `sustain` is turned on, and all note-offs are held. If the number is `0`, `sustain` is turned off, and all note-offs are sent out immediately.

### `float input`

Function depends on inlet

Converted to `int`.

### `list note/velocity pair`

Manage note-velocity pair

In left inlet: A two-item list consisting of a note-velocity pair can be input.

### `clear`

Eliminate all held notes.

Clears the `sustain` object's internal memory. No note-off messages are output.

### `flush`

Output all held note-offs.

## Attributes

### repeatmode `(int, get/set)`

*Repeat Mode*

Repeat Mode

Sets the behavior mode for handling repeated note-on messages. There are three modes of behavior: repeatmode 0: (Historical way) Playing the same note multiple times will not retrigger the played note when the sustain pedal is pressed or after a `sustain 1` message is received. This is the default state of the object. repeatmode 1: (Re-trigger) Playing the same note multiple times will send a note off message and retrigger the played note no matter what its sustain state is. The `sustain` object will also keep track of the notes to stop when the sustain pedal is released or a `sustain 0` message is received. repeatmode 2: (Stop last) Playing the same note multiple times will cause the `sustain` object to keep a count of the number of times the note has been played, holding and sending the accumulated note off messages when the sustain pedal is released or a `sustain 0` message is received.

Values:
- `Historical Way` — TEXT_HERE
- `Re-Trigger` — TEXT_HERE
- `Stop Last` — TEXT_HERE

### sustain `(int, get/set)`

*Sustain*

Sustain

Enables (1) or disables (0) sustain mode. Setting this attribute or sending the message `sustain 1` or `sustain 0` is equivalent to pressing or releasing the sustain pedal.

## See Also

- [flush](flush.md)
- [makenote](makenote.md)
- [stripnote](stripnote.md)
