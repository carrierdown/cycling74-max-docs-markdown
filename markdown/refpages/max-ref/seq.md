# seq

**Module:** max · **Category:** Sequencing

> Sequencer for recording and playing MIDI data

`seq` is a sequencer of raw MIDI bytes. You can control the speed of playback (only at the time you start it), read and write from files, and record from live MIDI input. See also `midiparse` and `midiformat` which you may need to get to and from raw MIDI.

**Tags:** Max, Sequencing

## Inlets

- **0**: MIDI Data In, Many Other Messages

## Outlets

- **0**: MIDI Data Out When Playing
- **1**: bang When Sequence Done
- **2**: MIDI Meta Messages When Playing

## Arguments

### filename `symbol` *(optional)*

TEXT_HERE

Specifies the name of a file to be read into `seq` automatically when the patch is loaded.

## Messages

### `bang`

Starts playing the sequence stored in `seq`.

### `int input`

When `seq` is recording, numbers received in its inlet are interpreted as bytes of MIDI messages (usually from `midiformat` or `midiin`).

When `seq` is recording, numbers received in its inlet are interpreted as bytes of MIDI messages (usually from `midiformat` or `midiin`). MIDI channel messages and system exclusive messages can be recorded by `seq`, but `seq` does not respond directly to MIDI real time messages such as start, stop, MIDI clock, etc.

### `float input`

Converted to `int`.

### `addeventdelay onset-time (milliseconds)`

The word `addeventdelay`, followed by a number, adds to the `delay` onset time, in milliseconds, of the first event in the recorded sequence.

The word `addeventdelay`, followed by a number, adds to the `delay` onset time, in milliseconds, of the first event in the recorded sequence. All events in the sequence are shifted so that the first event occurs at the specified onset time.

### `append`

Starts recording at the end of the stored sequence, without erasing the existing sequence.

### `clear`

Clears the sequence

Clears the sequence currently stored in the `seq` object.

### `delay onset-time (milliseconds)`

The word `delay`, followed by a number, sets the onset time, in milliseconds, of the first event in the recorded sequence.

The word `delay`, followed by a number, sets the onset time, in milliseconds, of the first event in the recorded sequence. All events in the sequence are shifted so that the first event occurs at the specified onset time.

### `dump`

Opens a standard Open Document dialog box, to select a saved sequence or standard MIDI file.

Opens a standard Open Document dialog box, to select a saved sequence or standard MIDI file. The selected file is opened as text in a new Untitled text window, which can be edited and saved.

### `hook event-time-multiplier`

The word `hook`, followed by a float, multiplies all the event times in the stored sequence by that number.

The word `hook`, followed by a float, multiplies all the event times in the stored sequence by that number. For example, if the number is 2.0, all event times will be doubled, and the sequence will play back twice as slowly. Multiplications can even be performed while the sequence is playing.

### `insert ARG_NAME_0`

TEXT_HERE

### `print`

Prints the first sixteen events of the recorded sequence in the Max Console.

### `read filename`

With no arguments, `read` calls up the standard Open Document dialog box, so that a previously recorded sequence can be read into `seq`, replacing the current sequence. With a symbol as an argument, `read` searches for a file with the specified name to read into the `seq` object. Note: The `seq` object reads and writes both single track (format 0) and multi-track (format 1) standard MIDI files.

With no arguments, `read` calls up the standard Open Document dialog box, so that a previously recorded sequence can be read into `seq`, replacing the current sequence. With a symbol as an argument, `read` searches for a file with the specified name to read into the `seq` object. Note: The `seq` object reads and writes both single track (format 0) and multi-track (format 1) standard MIDI files. It can also read and write text files in which each line consists of a start time in milliseconds (the time elapsed since the beginning of the sequence) followed by the (space-separated) bytes of a MIDI message recorded at that start time. For example, 0 144 60 112; 1000 144 60 0; 1500 192 31; 1500 144 60 112; 2500 144 60 0; plays the note middle C on channel 1 for one second, then half a second later changes to program number 31 and plays middle C again for one second.

### `record`

Starts recording MIDI messages received in the inlet.

### `start tempo-multiplier`

The word `start` by itself has the same effect as `bang`.

The word `start` by itself has the same effect as `bang`. The word `start`, followed by a number, plays the stored sequence at a tempo determined by the number. The message `start 1024` indicates normal tempo. If the number is `512`, `seq` plays the sequence at half the original recorded speed, `start 2048` plays it back at twice the original speed, and so on. The message `start -1` starts the sequencer, but rather than follow Max's millisecond clock, `seq` waits for a `tick` message to advance its clock. See the `tick` message.

### `stop`

Stops the sequencer if it is recording or playing.

Stops the sequencer if it is recording or playing. A `stop` message need not be received when switching directly from playing to recording, or vice-versa.

### `tick`

After `seq` has received a `start -1` message, it waits for `tick` messages to advance its clock. In order to play the sequence at its original recorded tempo, `seq` must receive 48 `tick` messages per second. This is equivalent to 24 `tick` s per quarter note (the standard for a MIDI Clock message)

After `seq` has received a `start -1` message, it waits for `tick` messages to advance its clock. In order to play the sequence at its original recorded tempo, `seq` must receive 48 `tick` messages per second. This is equivalent to 24 `tick` s per quarter note (the standard for a MIDI Clock message) at a tempo of 120MM. By using `tick` messages to advance the sequencer, you can vary the tempo of playback or synchronize `seq` with another timing source (such as incoming MIDI Clock messages).

### `write filename? format?`

Calls up the standard Save As dialog box, so that a recorded sequence can be saved as a separate file.

Calls up the standard Save As dialog box, so that a recorded sequence can be saved as a separate file. If you want to edit the sequence with the text editor, check the Save As Text option in the dialog box. With a symbol as an argument, `write` will write a file with the specified name. A non-zero int argument (as a single argument, or following a filename argument) will cause the `seq` object to write a multi-track standard MIDI file (format 1).

## Attributes

### overridetempo `(int, get/set)`

*Override Sequence Tempo*

Override Sequence Tempo

If enabled (default = `0` (disabled)), the value of the `tempo` attribute will override any tempo requested by the sequence. In this case, `tempo` attribute will not be updated when a new file is read, nor when tempo meta messages appear in the sequence data. The meta messages will continue to be output from the right outlet of the `seq` object in this case.

Default: `0`

### sequencetempo `(float, get)`

*Sequence Tempo*

Sequence Tempo

The unmodified tempo of the sequence. This is a read-only value for convenience purposes.

### tempo `(float, get/set)`

*Playback Tempo*

Playback Tempo

If the `seq` has read a MIDI file with tempo information, the `tempo` attribute will reflect the current tempo at the current playback time. If the file has no tempo information, the default tempo is 120. (120 BPM). The `tempo` attribute can be modified to change the playback speed, but will be overwritten by tempo changes present in the MIDI file, and will be overwritten when a new MIDI file is read.

Default: `120.`

## See Also

- [coll](coll.md)
- [follow](follow.md)
- [mtr](mtr.md)
