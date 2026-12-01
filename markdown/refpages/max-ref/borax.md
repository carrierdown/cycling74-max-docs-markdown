# borax

**Module:** max · **Category:** Data, Timing

> Report note-on and note-off information

Acquires and outputs comprehensive information regarding note-on and note-off events. Information includes note counts, event details and time between note events.

**Tags:** Max, Data, Timing

## Inlets

- **0**: Pitch (Also Delta Message)
- **1**: Velocity
- **2**: Reset, Turns Off All Sounding Notes

## Outlets

- **0**: Number of Notes Since Last Reset
- **1**: Voice Allocation Number
- **2**: Number of Notes Currently Active
- **3**: Pitch
- **4**: Velocity
- **5**: Duration Count
- **6**: Duration Output
- **7**: Note Delta Count
- **8**: Delta Time

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Clear data and send note-offs

In right inlet: Resets `borax` by sending note-offs for all notes currently being held, erasing the `borax` object's memory of all notes received, and setting its counters and its clock to 0.

### `int pitch`

Store MIDI pitch data

In left inlet: The number is the pitch value of a MIDI note-on message or note-off message (note-on with a velocity of 0). The pitch is paired with the velocity in the middle inlet. `borax` ignores note-on messages for pitches it is already holding, and ignores note-off messages for pitches that have already been turned off. If the note is not a duplicate, `borax` sends out the pitch and velocity values, as well as other information.

### `delta`

Output delta-time and delta-count

Causes the delta time (the time elapsed since the last note-on) and the delta count (the number of delta times that have been reported) to be sent out.

### `in1 velocity`

Store MIDI velocity data

In middle inlet: The number is stored as the velocity, to be paired with pitch numbers received in the left inlet.

### `list pitch velocity`

Store MIDI pitch and velocity

The second number is stored as the velocity, and the first number is used as the pitch, of a pitch-velocity pair. If the note is not a duplicate, `borax` sends out the pitch and velocity values, as well as other information.

## Attributes

### size `(int, get/set)`

*Number of Values*

Number of Values

The `size` attribute, which can only be changed as a typed-in argument, sets the highest note number `borax` can track. The default value is 128, for MIDI note numbers. If you have a non-MIDI use for `borax` you can specify a `size` up to maximum of 16384 "note" values.

Default: `128`

## See Also

- [midiparse](midiparse.md)
- [poly](poly.md)
