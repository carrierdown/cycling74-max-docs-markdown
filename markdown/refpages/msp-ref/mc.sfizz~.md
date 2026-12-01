# mc.sfizz~

**Category:** Multichannel

> Sfz format sample player (multichannel)

`sfizz~` is a player for files in the Sfz format. The format uses simple text files that specify how audio sample files are triggered by MIDI notes and controllers. (Information on the format is available at [sfzformat.com](https://sfzformat.com).) The object accepts MIDI messages and produces two or more audio outputs. `sfizz~` makes use of the open source [Sfizz library project](https://sfz.tools/sfizz/) that supports a [large subset of standard Sfz opcodes](https://sfz.tools/sfizz/development/status/opcodes/)

**Tags:** MSP

## Inlets

- **0**: Note Number or midievent Message
- **1**: Velocity

## Outlets

- **0**: Audio Output 1
- **1**: Audio Output 2

## Arguments

### filename `symbol` *(optional)*

Initial Sfz file name

Sets an initial file to load and use.

## Messages

### `int ARG_NAME_0`

MIDI note number (left inlet); MIDI velocity (right inlet)

You can trigger samples to play with a MIDI note number in the left inlet preceded by a non-zero MIDI velocity in the right inlet. This allows you to connect a `makenote` object directly to `sfizz~` to trigger notes.

### `float ARG_NAME_0`

Converted to `int`

TEXT_HERE

### `list ARG_NAME_0`

TEXT_HERE

### `(drag)`

TEXT_HERE

### `(mouse)`

View current file

Double-click to open a text editor to display and edit the contents of the currently loaded Sfz file.

### `dictionary ARG_NAME_0`

Specify Sfz data in Max dictionary format

The `sfizz~` object accepts Max dictionaries to define the current sample mapping. For examples of the dictionary format refer to the **dictionaries** tab of the `sfizz~` help file. The location of audio sample files referenced by a dictionary is more flexible than the Sfz file relative paths used by the standard Sfz format. Refer to the description of the defaultpathmode and defaultpathname attributes for more details. The ability to generate sample data dynamically with a patch is one use case for the dictionary feature. You can even send dictionaries to `sfizz~` while it is playing notes; the new data will be utilized once all sounding notes have turned off.

### `midievent ARG_NAME_0`

Send a MIDI event to the sample player

`midievent` followed by two or more numbers, sends a MIDI note or control event to the plug-in. The first two to three numbers are bytes of the MIDI message. `sfizz~` supports an extension to standard MIDI with the third velocity value: if this is a `float` instead of an `int`, it will be interpreted as a "high resolution" velocity value between 0 (note-off) and 1 (maximum velocity). `sfizz~` supports audio-rate MIDI connections from the `mc.midiplayer~` object.

### `read filename?`

read an Sfz format file

When `read` is followed by a filename, `sfizz~` will locate the file in the Max search path and load it as the current sample player specification. With no arguments, `read` will show an open file dialog prompting you to choose an Sfz file. If there are errors in the file they will be reported in the Max window. A sample file referenced in the Sfz file is not a fatal error; missing samples are displayed as warnings.

### `readagain`

read the previously loaded file again

The `readagain` message will reload the previously loaded Sfz file (using the `read` message). `readagain` is useful after editing Sfz files with an external text editor.

### `signal`

Connection to `mc.midiplayer~`

The `sfizz~` object accepts a signal connection to `mc.midiplayer~` for sending audio-rate sample-accurate MIDI events. Connections from other signal objects to `sfizz~` are ignored.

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

## Attributes

### base `(float, get/set)`

*Base Frequency*

Base Frequency

Sets the "base frequency" used when calculating frequency values (e.g., A = 440.) from MIDI notes. The default base frequency is 440 Hz.

### defaultpathname `(symbol, get/set)`

*Dictionary Sample Pathname*

Dictionary Sample Pathname

Note: defaultpathname applies exclusively to dictionaries not standard Sfz format files. When the pathmode attribute is set to 1, the value of the defaultpathname is used as the base path for sample references in a dictionary.

### filename `(symbol, get/set)`

*SFZ File*

SFZ File

TEXT_HERE

### map `(atom, get/set)`

*Keyboard Map*

Keyboard Map

TEXT_HERE

### mapname `(symbol, get/set)`

*Keyboard Map File*

Keyboard Map File

A set of values, given as a list, for a keyboard map in Scala format: Size of map; the pattern repeats every so many keys (example: 12) First MIDI note number to retune (example: 0) Last MIDI note number to retune (example: 127) Middle note where the first entry of the mapping is mapped to (example: 60) Reference note for which frequency is given (example: 69) Frequency for reference note, as a float (example: 440.0) Frequency for reference note, as a float (example: 440.0) Scale degree to consider as formal octave, determines difference in pitch between adjacent mapping patterns (example: 12) Mapping (example: 0 1 2 3 4 5 6 7 8 9 10 11) Note: to indicate an unmapped key, you can use either an "x" or "-1". At the end of the list, unmapped keys may be left out. For more information about keyboard mappings, visit [the Scala documentation.](https://www.huygens-fokker.org/scala/help.htm#mappings)

### mid `(int, get/set)`

*Middle Note Number*

Middle Note Number

The note number where a Scala scale begins (default 60).

### outputs `(int, get/set)`

*Output Count*

Output Count

Sets the number of audio output channels. The minimum is 2 and the maximum is 1024. If you want more than the default stereo outputs, the Sfz file can specify a stereo output pair for a sample or region of samples using the **output** opcode. A value of 0 for the **output** opcode means output channels 1 and 2 in the `sfizz~` object. **output** 1 uses channels 3 and 4. If you created an object with 1024 audio output channels, the highest allowable value of the **output** opcode would be 511 (for channels 1023 and 1024). With any larger value of the outputs attribute you'll want to use the `mcs.sfizz~` object that combines all outputs into a single multi-channel patch cord.

Default: `2`

### pathmode `(int, get/set)`

*Path Mode*

Path Mode

Determines how `sfizz~` locates sample files when using a dictionary. Note that defaultpath does not apply when reading in Sfz format files. For Sfz files, all samples must be specified as paths relative to the location of the Sfz file.

Default: `0`

Values:
- `Default` — Use Search Path
- `Max Library` — Use Max Library folder
- `Last Opened Sfz File` — Use the location of the most recently opened Sfz file
- `Patcher File` — Use the location of the patcher file containing the `sfizz~` object.
- `default_path Opcode` — Use a **default_path** opcode in the dictionary

### ref `(int, get/set)`

*Reference Note Number*

Reference Note Number

The MIDI note number assigned to the base frequency (default 69).

### scale `(atom, get/set)`

*Scale Data*

Scale Data

A set of values, given as a list, for a scale described using the Scala format. The first value is the count of notes, followed either by floats defining a value in cents (example: 579.47057) or a ratio of two ints (example: 5/4). For more information, see the [the Scala documentation.](https://www.huygens-fokker.org/scala/scl_format.html)

### scalename `(symbol, get/set)`

*Scale Name*

Scale Name

A valid scale name from the [Scala archive](https://www.huygens-fokker.org/docs/scalesdir.txt), will cause `sfizz~` to use the tuning described in that scale for its MIDI to frequency conversion. For this purposes of this attribute, the file extension (.scl) can be omitted.

### silent `(int, get/set)`

*Suppress Informational Messages*

Suppress Informational Messages

TEXT_HERE

Default: `0`

### voices `(int, get/set)`

*Maximum Polyphony*

Maximum Polyphony

Sets the maximum number of simultaneously sounding voices. The default is 64.

Default: `64`

### volume `(float, get/set)`

*Volume (dB)*

Volume (dB)

Sets the global output volume in dB; 0 is the default while -70 is close to silence.

Default: `0.`

## See Also

- [makenote](makenote.md)
- [midiformat](midiformat.md)
- [mc.midiplayer~](mc.midiplayer~.md)
- [mtof~](mtof~.md)
