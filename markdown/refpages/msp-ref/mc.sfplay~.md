# mc.sfplay~

**Module:** msp · **Category:** MC, MSP I/O

> Play audio file from disk (multi-channel)

Use the `mc.sfplay~` object to play audio files from disk. Supported formats include AIFF, WAVE, MP3, OGG, FLAC, M4A, CAF, WF64, WAVE64, and Raw Data.

To play a file, you send `mc.sfplay~` the `open` message, then send it a `1` to start and a `0` to stop. `open` takes an argument to specify a filename in the search path. You can also create additional cues with the `preload` message. These can reference other files, all of which are simultaneously accessible. The `open` message sets the "current" file: the one that plays back from the beginning when `1` is sent and is used as the default for the `preload` message. `mc.sfplay~` can also connect to the cues defined in an `sflist~` object. Since multiple `mc.sfplay~` objects can reference the same `sflist~`, this allows you to store a global list of cues.

**Tags:** MC

## Inlets

- **0** (signal/msg): open Opens File, int Plays Cue, 0 Stops
- **1** (signal/float): Speed Input

## Outlets

- **0** (signal): Multi-Channel Signal Output
- **1** (signal): bang When Done Playing

## Arguments

### sflist-object-name `symbol` *(optional)*

sflist~ object name

If the first argument is a `symbol`, it names an `sflist~` that the `mc.sfplay~` object will use for playing cues. If no symbol argument is given, `mc.sfplay~` plays its own internally defined cues.

### number-of-output-channels `int` *(optional)*

Number of output channels

Sets the number of channels to output as one multi-channel signal. The maximum number of channels is 64. The default is 1. If the audio file being played has more output channels than the `mc.sfplay~` object, higher-numbered channels will not be played. If the audio file has fewer channels than the `mc.sfplay~` object, those channels not being used will be zeroed.

### buffer-size `int` *(optional)*

Disk buffer size

An additional optional argument can be used to specify the disk buffer size in samples. In general, we recommend using the default buffer size unless you are experiencing dropouts during playback. The default disk buffer size is 483840 for instances with up to 8 channels, and 80640 times the number of channels for instances with more than 8 channels. Disk buffer sizes will be rounded to the nearest multiples of 20160. If this argument has a value of 0, the default disk buffer size will be used.

### position-outlet-flag `int` *(optional)*

Create an outlet that reports positioning information

An additional optional argument can be used to create outlets to the mc.sfplay~ object which display positioning information. Specifying a final argument of `1` creates a single outlet to the left of the rightmost "bang on finish or halt" outlet which outputs a signal value which corresponds to the current playback position in milliseconds. Like all MSP audio signals, this playback position is a 32-bit single precision floating-point signal. If greater precision is desired, specifying a final argument of 2 creates a second outlet which outputs a second 32-bit single precision floating-point signal containing the single precision roundoff error. Together these signals provide near double precision floating-point accuracy. (Note: after several minutes a single precision floating-point value is no longer sample accurate) Using the two signals together with objects such as the unsupported Max/ MSP high resolution signal processing objects like **hr.+~**, one may perform sample-accurate calculations based on file position

### object-reference-name `symbol` *(optional)*

Name to identify the object and its contents

If the last argument is a symbol, it specifies a name by which other objects can refer to the `mc.sfplay~` object to access its contents.

## Messages

### `int start/stop-playback-of-cue-number`

Start/stop playback of a file or cue

In left inlet: If a file has been opened with the `open` message, `1` begins playback (of the most recently opened file), and `0` stops playback. Numbers greater than 1 trigger cues that have been defined with the `preload` message, or that were defined based on the saved state of the `mc.sfplay~` object. When the file is played, the audio data in the file is sent out the signal outlets according to the number of channels the object has. When the cue is completed or `mc.sfplay~` is stopped with a `0`, a `bang` is sent out the right outlet. If the object is currently assigned to an `sflist~` object (using the `set` message or with a typed-in argument), an `int` will trigger cues stored in the `sflist~` object rather than inside the `mc.sfplay~`. To reset `mc.sfplay~` to use its own cues, send it the `set` message with no arguments.

### `float playback-rate`

Define the playback rate of an audio file

In right inlet: Defines the playback rate of an audio file. A value of 1.0 plays the audio file at normal speed. A playback rate of -1 plays the audio file backwards at normal speed. A playback rate of 2 plays the audio file at twice the normal speed. A playback rate of.5 plays the audio file at half the normal speed. The playback rate cannot be changed when playback is off. To initiate starting from a cue point with a negative speed, bidirectional cues must be used.

### `list cues`

Define a set of cues for playback]

In left inlet: Gives a set of cues for `mc.sfplay~` to play, one after the other. The maximum number of cues in a list is 128. Cue numbers (set using the `preload` message) can be any integer greater than or equal to 2. If a cue number in a list has not been defined, it is skipped and the next cue, if any, is tried. If the object is currently assigned to an `sflist~` object, a list uses cues stored in the `sflist~` object. Otherwise, cues stored inside the `mc.sfplay~` object are used.

### `anything sflist-object-name cue-number`

Play a numbered cue

In left inlet: If the name of an `sflist~` object is sent to `mc.sfplay~`, followed by a number, the numbered cue from the `sflist~` is played if it exists.

### `(drag)`

Drag a file from the File Browser to load it

When an audio file is dragged from the Max File Browser to an `mc.sfplay~` object, the file will be loaded.

### `clear cue-numbers`

Clear all defined cues

In left inlet: The word `clear` with no arguments clears all defined cues. After a `clear` message is received, only the number `1` will play anything (assuming there's an open file). The word `clear` followed by one or more cue numbers removes them from the `mc.sfplay~` object's cue list. `clear` requires the DSP chain to be off.

### `dictionary dictionary-name`

Define complex time stretching

Use a dictionary to define more complex time stretching. Define a point in time (sourcetime) and define where this point should be transformed to (desttime). For example, the dictionary below will create marker01 which will stretch the whole sample (“end”) to be twice as long `{ "marker01": { "sourcetime": “end”, "desttime": “*2”, } }`

### `embed saving-preference-flag (0 or nonzero)`

Save all defined cues and the name of the current file with the patcher

In left inlet: The message `embed`, followed by any non-zero integer, causes `mc.sfplay~` to save all of its defined cues and the name of the current open file when the patcher file is saved. The message `embed` `0` keeps `mc.sfplay~` from saving this information when the patcher is saved. By default, the current file name and the cue information is not saved in `mc.sfplay~` when the patcher is saved. If an `mc.sfplay~` object is saved with stored cues, they will all be preloaded when the patcher containing the object is loaded.

### `fclose filename`

Close a file and remove all cues

In left inlet: The word `fclose`, followed by the name of an open file, closes the file and removes all cues associated with it. The word `fclose` by itself closes the current file.

### `loopone cue-number`

Enable looping for a specified cue

In left inlet: The word `loopone`, followed by a cue-number, will set only the cue specified to loop.

### `modout modulo-output-flag`

Enable modulo output for multichannel audio files

In left inlet: The word `modout`, followed by 1, turns on modulo output. If the number of channels in a audio file is less than the number of channels for the `mc.sfplay~` object, the `mc.sfplay~` object will reduplicate the audio file's channels across all of the `mc.sfplay~` channels (rather than outputting zero) if modulo output is enabled. For example, a mono audio file loaded into an `mc.sfplay~` object with two channels will be played in both channels if modulo output is enabled. Similarly a stereo audio file will be played on an `mc.sfplay~` object with four outlets with the left channel played on channels 1 and 3, while the right will be played on channels 2 and 4. The message `modout 0` disables this feature.

### `offset sample-start-offset (bytes)`

Specify a sample start offset in bytes

In left inlet: The word `offset`, followed by a number, specifies the sample start offset in bytes. The default value is 0. This value useful for aligning samples and avoiding playback of header information.

### `open filename`

Open an audio file for playback

In left inlet: followed by the name of an AIFF, WAVE, MP3, OGG, FLAC, M4A, CAF, WF64, WAVE64, or Raw format audio file or CD-audio track, opens the file for playback and makes it the current file. The word `open`, followed by a filename, opens the file if it exists in Max's search path. Without a filename, `open` brings up a standard open file dialog allowing you to choose a file. When a file is opened, its beginning is read into memory, and until another file is opened, you can play the file from the beginning by sending `mc.sfplay~` the message `1`. When the `open` message is received, the previous current file, if any, remains open and can be referred to by name when defining a cue with the `preload` message. If any cues were defined that used the previous current file, they are still valid even if the file is no longer current.

### `openraw filename`

Open any type of file for playback

In left inlet: The `openraw` message functions exactly like `open`, but allows you to open any type of file for playback and make it the current file. The `openraw` message assumes that the file being opened is a 16-bit stereo file sampled at a rate of 44100 Hz, and assumes that there is no header information to ignore (i.e., an offset of 0). The file types can be explicitly specified using the `samptype`, `offset`, `srate`, and `srchans` messages.

### `pause`

Pause at the current playback position

In left inlet: The `pause` message causes the audio file playback to pause at its current playback position. Playback can be restarted with the `resume` message.

### `preload cue-number filename start-time end-time directional-flag playback-speed`

Define a cue

In left inlet: Defines a cue - an integer greater than or equal to 2 - to refer to a specific region of a file. When that cue number is subsequently received, `mc.sfplay~` plays that region of that file. Cue number 1 is always the beginning of the current file - the file last opened with the `open` message - and cannot be modified with the `preload` message. There are a number of forms for the `preload` message. The word `preload` is followed by an obligatory cue number between 2 and 32767. If the cue number is followed by a filename of a file in Max's search path, or a full file pathname, that cue number will play the specified file. Note that a file need not have been explicitly opened with the `open` message in order to be used in a cue. If no filename is specified, the currently open file is used. After the optional filename, an optional start time in milliseconds can be specified. If no start time is specified, the beginning of the file is used as the cue start point. After the start time, an end time in milliseconds can be specified. If no end time is specified, or the end time is `0`, the cue will play to the end of the file. If the end time is less than the start time, the cue is defined but will not play. Eventually it may be possible to define cues that play in reverse. After the start and/or end time arguments, a optional directional buffer flag is used to enable reverse playback of stored cues. Setting this flag to 1 enables reverse cue playback. The default setting is `0` (bidirectional buffering off). A final optional argument is used to set the playback speed. A float value sets the `mc.sfplay~` object's playback speed relative to the object's global playback speed -- set set by either the `speed` message or the `mc.sfplay~` object's right inlet. The default value is `1`. Each cue that is defined requires approximately 40K of memory per `mc.sfplay~` channel at the default buffer size (40320), with bidirectional buffering turned off. With bidirectional buffering turned on, the amount of memory per cue is doubled. The `preload` message is always deferred to low priority. The `pause`, `resume`, and `int` messages are not. If you have problems with these messages arriving before you want them to in overdrive mode (i.e., before you've preloaded the most recent cue), use the `defer` object.

### `preloadn cue-number filename start-time end-time directional-flag playback-speed`

Define a cue using a normalized start and end time values

The `preloadn` message works in precisely the same manner as the `preloadn` message, but normalized values in the range 0. - 1.0 are to specify start and end times for the cue.

### `print`

Report information about state and currently defined cues

In left inlet: Prints information about the state of the object, plus a list of all the currently defined cues.

### `resume`

Resume playback from current position

In left inlet: If playback was paused, playback resumes from the paused point in the file.

### `samptype sample-type bit-depth`

Specify a sample type for an audio file's data

In left inlet: The word `samptype`, followed by a symbol, specifies the sample type to use when interpreting the audio file's sample data (thus overriding the audio file's actual sample type). This is sometimes called "header munging." When reading files in response to the `openraw` message, the assumed sample type is 16-bit integer. Modifications using `samptype` make no changes to the file on disk. The following types of sample data are supported: `int8`: 8-bit integer `int16`: 16-bit integer `int24`: 24-bit integer `int32`: 32-bit integer `float32`: 32-bit floating-point `float64`: 64-bit floating-point `mulaw`: 8-bit "mu"-law encoding `alaw`: 8-bit a-law encoding

### `seek start-time end-time`

Move to a specified position in the current file and begin playing

In left inlet: The word `seek`, followed by a start time in milliseconds, moves to the specified position in the current file and begins playing. After the start time, an optional end time can be specified, which will set a point for playback to stop. The `seek` message is intended to allow you to preview and adjust the start and end points of a cue. NOTE: The `seek` message is always deferred to low priority. If you have problems with these messages arriving before you want them to in overdrive mode (i.e. before you've finished seeking to a new location), then use the `defer` object.

### `set sflist-object-name`

Play all cues stored in an `sflist~` object

In left inlet: The message `set`, followed by a name of an `sflist~` object, will cause `mc.sfplay~` to play cues stored in the `sflist~` when it receives an `int` or `list`. The message `set` with no arguments resets `mc.sfplay~` to use its own internally defined cues when receiving an `int` or `list`.

### `signal`

Trigger a stored cue with sample accuracy

In left inlet: An input signal may be used for the sample-accurate triggering of prestored cues. When a signal value is received in the left inlet, the integer portion of the signal value is monitored. When the integer portion of the input signal changes to a value equal to the index of a prestored cue, that cue is triggered. Negative values are ignored.

### `srate sample-rate`

Set the sampling rate for an audio file

In left inlet: The word `srate`, followed by a number, specifies the sampling rate (Hertz) at which to interpret the audio file's sample data (thus overriding the audio file's actual sampling rate). This is sometimes called "header munging." When reading files in response to the openraw message, the assumed sampling rate is 44,100 Hz. Modifications using `srate` make no changes to the file on disk.

### `srcchans number-of-channels`

Set the number of channels for an audio file

In left inlet: The word `srcchans`, followed by a number, specifies the number of channels in which to interpret the audio file's sample data (thus overriding the audio file's actual number of channels). This is sometimes called "header munging." When reading files in response to the `openraw` message, the assumed number of channels is 2. Modifications using `srcchans` make no changes to the file on disk.

## Attributes

### audiofile `(symbol, get/set)`

*Audio File*

Name/pathname of a loaded audio file

Specifies the name/pathname of an audio file to be loaded by the `mc.sfplay~` object.

### basictuning `(int, get/set)`

*Basic Tuning*

Basic tuning (from A)

Sets a tuning standard based on a frequency for A for pitch correction operations (440 = default, range is 400 - 500)

Default: `440`

### chans `(int, get/set)`

*Output Channels*

Output Channels

Sets the number of output channels in the multichannel output. If `chans` is sent to the object when audio is on, the number of output channels will not change until the audio is turned off and back on again.

### followglobaltempo `(int, get/set)`

*Follow Global Tempo*

Follow global tempo

When followgobaltempo is enabled, `mc.sfplay~` will calculate the current tempo out of the ratio between originaltempo and global tempo and adapt to global tempo changes.

Default: `0`

### formant `(float, get/set)`

*Formant Scale*

Formant Scale

The word `formant`, followed by floating point value, sets the amount of formant scaling when pitchshifting is performed.

Default: `1.`

### formantcorrection `(int, get/set)`

*Formant Correction*

Turn on formant correction

The word `formantcorrection`, followed by a zero or one, disables/enables formant correction when pitch correction is performed.

Default: `0`

### loop `(int, get/set)`

*Loop*

Turn looping on or off

Turn looping on or off.

### mode `(symbol, get/set)`

*Timestretching Mode*

Timestretching Mode

Sets the timestretching mode to be used. Each mode is optimized for handling different kinds of audio material. All modes are zero latency.

Values:
- `basic` — Default mode of operation
- `monophonic` — Monophonic sources (voice, flute)
- `rhythmic` — Optimizes for transient preservation
- `general` — Balance spectral integrity with transient preservaton
- `extremestretch` — For stretch ratios greater than 2.0
- `efficient` — Good CPU performance

### name `(symbol, get/set)`

*Name*

Name

TEXT_HERE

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

The word `pitchcorrection`, followed by a zero or one, enable/disables the formant-corrected chromatic intonation correction. For more extensive real-time intonation correction, use the `mc.retune~` object.

Default: `0`

### pitchshift `(float, get/set)`

*Pitch Shift Factor*

Pitch Shifting Factor

Specify pitchshift as a factor of the original pitch (i.e. 2.0 = doubling of pitch,.5 = halving of the original pitch, etc.).

Default: `1.`

### pitchshiftcent `(int, get/set)`

*Pitch Shift in Cents*

Pitch Shifting in Cents

Specify pitchshift as positive or negative cent values (i.e. 100 = semitone up, -1200 = octave down). Cents may be specified as ints or floats.

Default: `0`

### quality `(symbol, get/set)`

*Timestretching Quality*

Timestretching Quality

Choose the quality for timestretching output.

Values:
- `basic` — Basic quality (the default)
- `good` — Good quality
- `better` — Better quality
- `best` — Highest quality

### slurtime `(float, get/set)`

*Slur Time*

Slur time

Set the time it takes for the correction to reach the full correction amount. Typically, notes are a bit unstable at the beginning, because the attack phase of a sound has a higher amount of noise, and because singers gradually adjust their tuning after the onset of the note. The slur time makes the pitch correction sound natural because it models this effect. Higher values will yield a slower adaptation time and it will take longer for the correction to produce the corrected pitch. However, longer slur times will also preserve vibrato better.

Default: `0.`

### speed `(float, get/set)`

*Speed*

Playback speed

### timestretch `(int, get/set)`

*Enable Timestretching*

Turn on timestretching

The word `timestretch`, followed by a zero or one, disables/enables timestretching. With `timestretch` enabled in a standalone application, output of `mc.sfplay~` is limited to 2 channels of output.

Default: `0`

## See Also

- [sfplay~](sfplay~.md)
- [buffer~](buffer~.md)
- [groove~](groove~.md)
- [play~](play~.md)
- [sfinfo~](sfinfo~.md)
- [sflist~](sflist~.md)
- [sfrecord~](sfrecord~.md)
- [mc.sfrecord~](mc.sfrecord~.md)
