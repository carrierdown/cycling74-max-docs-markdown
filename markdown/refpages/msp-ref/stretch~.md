# stretch~

**Module:** MSP · **Category:** Audio

> Ztx-based pitch/time modification of an audio buffer

Use the `stretch~` object to perform destructive pitch and time modifications to the contents of a `buffer~`. object.

**Tags:** TEXT_HERE

## Inlets

- **0**: bang to start time stretching

## Outlets

- **0**: timestretch progress information
- **1**: bang when done

## Arguments

### buffer-name `symbol`

Buffer name

Specifies the name of the buffer which contains the result of destructive pitch/time modifications.

## Messages

### `bang`

Modify the buffer's contents

`bang` message starts processing to modify the contents of the currently referenced buffer.

### `apply`

Modify the buffer's contents

same as `bang`

### `cancel`

Cancel the current operation

Cancels the currently running operation.

### `(mouse)`

Open a file buffer display window

Double-clicking on `stretch~` opens a display window where you can view the results of the pitch/time modifications you have made. The contents of the display window are updated when a modification is completed.

### `dictionary dictionary-name`

Define complex time stretching

You can use a dictionary to define more complex stretching and pitch shifting. You define a point in time (sourcetime, sourcetimesample or sourcetimebbu) and define where this point should be transformed to (desttime, desttimesample or desttimebbu). For expample the dictionary below will create marker01 which will stretch the file so that the audio at 500 ms will be on the first bar, will pitch-shift the audio down by 100 cents until the next marker create marker02 which will stretch so the material at 1000 ms will be at 1.2.0 bbu, will pitch-shift the audio by a factor of 1.1 up until the next marker create marker03 which will stretch the whole sample (“end”) to be twice as long `{ "marker01": { "sourcetime": "500", "desttimebbu": "1.0.0", "pitchshiftcent": -100 }, "marker02": { "sourcetime": 1000, "desttime": 1.2.0, "pitchshift": 1.1 }, "marker03": { "sourcetime": “end”, "desttime": “*2”, } }`

### `set buffer-name`

Sets the name of the audio buffer referenced by the `stretch~` object.

The word `set`, followed by the name of an audio buffer, sets the name of the audio buffer referenced by the `stretch~` object.

## Attributes

### basictuning `(int, get/set)`

*Basic Tuning*

Basic tuning (from A)

Sets a tuning standard based on a frequency for A for pitch-correction operations (440 = default, range is 400 - 500)

Default: `440`

### followglobaltempo `(int, get/set)`

*Follow Global Tempo*

Follow global tempo

When followgobaltempo is enabled, stretch~ will calculate the current tempo out of the ratio between originaltempo and the current global tempo.

Default: `0`

### formant `(float, get/set)`

*Formant Scale*

Formant Scale

The word `formant`, followed by floating point value, sets the amount of formant scaling when pitch shifting is performed.

Default: `1.`

### formantcorrection `(int, get/set)`

*Formant Correction*

Turn on formant correction

The word `formantcorrection`, followed by a zero or one, disables/enables formant correction when pitch correction is performed.

Default: `0`

### mode `(symbol, get/set)`

*Timestretching Mode*

Timestretching Mode

Sets the timestretching mode to be used. Each mode is optimized for handling different kinds of audio material

Values:
- `basic` — Default mode of operation
- `monophonic` — Monophonic sources (voice, flute)
- `rhythmic` — Optimizes for transient preservation
- `general` — Balance spectral integrity with transient preservaton
- `polyphonic` — Polyphonic sources (piano, guitar)
- `pads` — Emphasize spectral quality over transient preservation
- `extremestretch` — For stretch ratios greater than 2.0
- `efficient` — Good CPU performance

### originallength `(Time Value, get/set)`

*Original Length*

Original Length

The original length of the the audio file in beats. Used by `followglobaltempo` to calculate the speed in relation to the global transport speed. Setting the `originallength` will calculate the `originaltempo`.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### originaltempo `(float, get/set)`

*Original Tempo*

Original Tempo

The original tempo of the the audio file. Used by `followglobaltempo` to calculate the speed in relation to the global transport speed. Setting the `originaltempo` will calculate the `originallength`.

Default: `120.`

### pitchcorrection `(int, get/set)`

*Pitch Correction*

Enable/disable pitch correction

The word `pitchcorrection`, followed by a zero or one, enable/disables the formant-corrected chromatic intonation correction. For more extensive real-time intonation correction, use the `retune~` object.

Default: `0`

### pitchshift `(float, get/set)`

*Pitch Shift Factor*

Pitch Shifting Factor

Specifies pitchshift as a factor of the original pitch (i.e. 2.0 = doubling of pitch,.5 = halving of the original pitch, etc.).

Default: `1.`

### pitchshiftcent `(int, get/set)`

*Pitch Shift in Cents*

Pitch Shifting in Cents

Specify pitchshift as positive or negative cent values (i.e. 100 = semitone up, -1200 = octave down). Cents may be specified as ints or floats.

Default: `0`

### progress_enable `(int, get/set)`

*Progress Bar*

Show Progress Bar

Enable/disable progress bar display when calculating pitch/time shifting.

Default: `1`

### quality `(symbol, get/set)`

*Timestretching Quality*

Timestretching Quality

Choose the quality for the timestretching output.

Default: `better`

Values:
- `basic` — TEXT_HERE
- `good` — TEXT_HERE
- `better` — TEXT_HERE
- `best` — TEXT_HERE

### readagain `(int, get/set)`

*Read File Before Timestretching*

Process audio from original buffer rather than current buffer

Process audio from original buffer rather than current buffer when pitch or timestretching is done

Default: `1`

### slurtime `(float, get/set)`

*Slur Time*

Slur time

Set the time it takes for the correction to reach the full correction amount. Typically, notes are a bit unstable at the beginning, because the attack phase of a sound has a higher amount of noise, and because singers gradually adjust their tuning after the onset of the note. The slur time makes the pitch correction sound natural because it models this effect. Higher values will yield a slower adaptation time and it will take longer for the correction to produce the corrected pitch. However, longer slur times will also preserve vibrato better.

Default: `0.`

### stretch `(float, get/set)`

*Stretch Factor*

Stretch factor

Set the timestretching as a factor in relation to the length of the current buffer (e.g. 2.0 = double the length,.5 = half the length, etc.).

Default: `1.`

## See Also

- [buffer~](buffer~.md)
- [groove~](groove~.md)
- [pitchshift~](pitchshift~.md)
