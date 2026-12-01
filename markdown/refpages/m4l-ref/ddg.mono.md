# ddg.mono

**Module:** msp · **Category:** MIDI

> Monophonic Synth Controller for Virtual Synths

`ddg.mono` provides MIDI message handling for virtual monophonic synths in Max. It implements last/high/low note priority and legato/retrigger phrasing.

**Tags:** TEXT_HERE

## Inlets

- **0** (int): MIDI Note in
- **1** (int): MIDI Velocity in

## Outlets

- **0** (int): MIDI Note out
- **1** (int): MIDI Velocity out

## Arguments

### note priority `int` *(optional)*

Note priority mode

An optional integer argument in the range 0 - 2 can be used to specify note priority. The mode settings are: mode 0 (retrigger): Retrigger on each keypress (default). mode 1 (legato): When a note is held, new notes ignore velocity. mode 2 (laststep): Send a noteoff message on last note only.

## Messages

### `int MIDI-note-value`

Function depends on inlet

In first inlet: The number is treated as a pitch value for a MIDI note-on message. Output of the received number and its corresponding velocity value is dependent on the `mode` attribute and the triggering modes (set using the `legato` or `retrig` messages). In second inlet: The number is stored as a velocity to be paired with pitch numbers received in the left inlet.

### `clear`

Clear all notes

The `clear` message will send a note-off message to stop any notes which are currently playing.

### `in1 MIDI-velocity-value`

Store as a velocity to pair with pitch values

In right inlet: The number is stored as a velocity to be paired with pitch numbers received in the left inlet.

### `laststep`

Send a note-off for the last note played

The `laststep` message will cause the `ddg.mono` object to send a note-off message for the last note played.

### `legato`

Send output only when a new note is played

The `legato` message will cause the `ddg.mono` object to send its output only when a new note is played.

### `retrig`

Send output on each key press (retrigger)

The `retrig` message will cause the `ddg.mono` object to send its output on each key press (i.e., retriggering previously played notes).

## Attributes

### legatomode `(atom_long, get/set)`

*Legato Modes*

Legato mode

Sets the legato mode.

Values:
- `Retrigger` — Retrigger mode
- `Legato` — Legato mode
- `Last Step` — TEXT_HERE

### mode `(atom_long, get/set)`

*Priority Mode*

Priority Mode

Sets the note priority mode.

Values:
- `Last Note` — TEXT_HERE
- `High Note` — TEXT_HERE
- `Low Note` — TEXT_HERE

## See Also

- [kslider](kslider.md)
- [midiin](midiin.md)
- [midiparse](midiparse.md)
- [notein](notein.md)
