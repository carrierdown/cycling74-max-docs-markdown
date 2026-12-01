# mc.seq~

**Module:** msp · **Category:** MSP Functions, Multichannel

> Signal-driven event sequencer (multichannel)

The `seq~` object is an event sequencer that is driven by a signal input. `seq~` can be used to create looping sequences of control data that are synchronized to a `phasor~`.

It is optimized for continuous ramp input, but any signal passing through any range of values will work. Sequence events can be recorded in real-time or inserted with the `add` message. `seq~` can contain any number of sequences, but only one at a time is active for playback and recording.

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal): phasor~ input, commands, messages to be sequenced

## Outlets

- **0** (anything): sequence output
- **1** (list): dump output
- **2** (symbol): id on read, (bang) when done reading

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Causes information about the `seq~` object's current sequence number, mode of operation (record, overdub, play)

Causes information about the `seq~` object's current sequence number, mode of operation (record, overdub, play) and total number of current events to be printed in the Max window.

### `int input`

Same as `anything`.

### `float input`

Same as `anything`.

### `list input`

Same as `anything`.

### `anything input`

The `seq~` object is used to record and play back messages.

The `seq~` object is used to record and play back messages. All events received in the inlet are stored according to the current value of the input signal. Any message can be sequenced except for commands to the `seq~` object itself. The example shows a simple way to work around this limitation. Note: `seq~` can be used to sequence MIDI data if the MIDI input stream is converted into lists of MIDI events. This conversion is necessary to avoid outputting a corrupted MIDI stream which would occur if only the raw int messages of a MIDI stream were sequenced individually and the `seq~` object were not doing a simple forward linear playback.

### `add sequence-name (symbol), start time (float), optional end time (float) and Max-Event (message)`

The word `add`, followed by an int, a float and a message, inserts a Max event specified by the message at the time specified by the float for the sequence number specified by the int. (e.g., `add 2 0.5 honk` will insert the message `honk` to be played at the halfway point of sequence 2.)

### `clear`

The word `clear`, followed by the name of a sequence, erases the sequence.

The word `clear`, followed by the name of a sequence, erases the sequence. The message `clear all` erases all current sequences.

### `delete sequence-number (int), time (float), and Max-Event (message)`

The word `delete`, followed by an symbol that specifies a sequence name, a float and a message, deletes a Max event or events specified by the message at the time specified by the float for the sequence name specified by the symbol. An additional end time may also be specified. Here are some examples: `delete mysequence 5.`: delete all the events at time 5 in mysequence. `delete mysequence 6.5 8.`: delete all the events between time 6.5 and 8 in mysequence. `delete mysequence -1. 99. explosion`: delete only the event explosion wherever it occurs.

### `dump sequence-number (int)?`

Causes the contents of the current stored event sequence to be sent out the middle outlet.

Causes the contents of the current stored event sequence to be sent out the middle outlet. The word `dump`, followed by a number, outputs only the sequence designated by the number.

### `erase`

Synonym for `clear`.

### `offset number-to-offset-sequence-numbering`

The word `offset` followed by a number will offset the numbering of sequences by the specified number.

### `overdub overdub-enable-flag (0 or 1)`

The word `overdub`, followed by 1, causes `seq~` to begin Max event recording of the current sequence (set by the `seqnum` message)

The word `overdub`, followed by 1, causes `seq~` to begin Max event recording of the current sequence (set by the `seqnum` message) in "overdub" mode. Recording begins at the current point of the loop and wraps around at the point where the input signal reaches 1, continuing to record as the signal passes its original value. The message `overdub 0` turns off overdub mode.

### `play playback-enable-flag (0 or 1)`

The word `play`, followed by 1, causes `seq~` to begin Max event playback of the current sequence (set by the `seqnum` message)

The word `play`, followed by 1, causes `seq~` to begin Max event playback of the current sequence (set by the `seqnum` message) at the point of the loop specified by the current value of the signal input. `play 0` turns off playback. By default, playback is off.

### `read filename?`

Reads a text file containing Max event sequences created using the `seq~` object's `write` message into the memory of the.

Reads a text file containing Max event sequences created using the `seq~` object's `write` message into the memory of the. `seq~` object. If no symbol argument appears after the word `read`, a standard open file dialog is opened showing available text files. The word `read`, followed by a symbol, reads the file whose filename corresponds to the symbol into the `seq~` object's memory without opening the dialog box.

### `record playback-enable-flag (0 or 1)`

The word `record`, followed by 1, causes `seq~` to begin recording events into the current sequence (set by the `seqnum` message)

The word `record`, followed by 1, causes `seq~` to begin recording events into the current sequence (set by the `seqnum` message) at the point of the loop specified by the current value of the signal input. `record 0` turns off recording. Recording is off by default.

### `seq sequence (int or symbol)`

Performs the same function as `seqnum`.

### `seqnum sequence (int or symbol)`

The word `seqnum`, followed by a number or symbol, sets the current Max event sequence being recorded or played back.

### `signal`

An input signal whose output is between 0.

An input signal whose output is between 0. and 1.0 (usually the output of a `phasor~`) is used to drive the event sequencer.

### `symbol input`

Same as `anything`.

### `write filename?`

Saves the contents of all current Max event sequences into a text file.

Saves the contents of all current Max event sequences into a text file. A standard file dialog is opened for naming the file. The word `write`, followed by a symbol, saves the file, using the symbol as the filename, in the same folder as the patch containing the `seq~` object. If the patch has not yet been saved, the `seq~` file is saved in the same folder as the Max application.

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## See Also

- [phasor~](phasor~.md)
- [techno~](techno~.md)
