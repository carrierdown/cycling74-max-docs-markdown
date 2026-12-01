# mc.groove~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Variable-rate looping sample playback (multichannel)

The `groove~` object is a variable-rate, looping, sample-playback object which references the audio information stored in a `buffer~` object having the same name. When the `groove~` object is instantiated as `mcs.groove~` its audio outputs are combined into a single multichannel output.

The interpolation for groove~ is cubic unless the timestretching attribute is set to 1. When timestretching is set to 1, you can control the quality of the conversion with the `mode`, `quality`, and `formant` attributes. The `wave~` object provides additional interpolation options for buffer playback.

**Tags:** MSP, MSP Sampling

## Inlets

- **0** (signal): Sample Playback Increment
- **1** (signal/float): Loop Min
- **2** (signal/float): Loop Max

## Outlets

- **0** (signal): Channel 1 Output
- **1** (signal): Loop Sync Output

## Arguments

### buffer-name `symbol`

Buffer name

Names the `buffer~` object containing the sample to be used by `groove~` for playback.

### number-of-outputs `int` *(optional)*

Number of outputs

A second argument may specify the number of output channels. The default number of channels is 1. If the `buffer~` being played has fewer channels than the number of `groove~` output channels, the extra channels output a zero signal. If the `buffer~` has more channels and is a multiple of 2 or 4, channels are mixed. For groove~ and mc.groove~, channels and sent out of separate outlets. For mcs.groove~, all channels are output from the first outlet as a multi-channel signal.

## Messages

### `int playback-position`

Function depends on inlet

In all inlets: Converted to `float`. In left inlet: Sets the sample playback position in milliseconds. `0` sets the playback position to the beginning. In middle inlet: Sets the sample playback start position in milliseconds. In right lnlet: Sets the sample playback start position in milliseconds.

### `float playback-position`

Function depends on inlet

In left inlet: Sets the sample playback position in milliseconds. `0` sets the playback position to the beginning. In middle inlet: Sets the sample playback start position in milliseconds. In right lnlet: Sets the sample playback start position in milliseconds.

### `list bars beats units`

Function depends on inlet

In middle inlet: A list composed of three integers specifying bars, beats, and units may be used to specify the loop start point when the `groove~` object is set to follow a named transport (set using the `transport` attribute). In right inlet: A list composed of three integers specifying bars, beats, and units may be used to specify the loop end point when the `groove~` object is set to follow a named transport (set using the `transport` attribute).

### `anything bars beats units`

Function depends on inlet

In middle inlet: A list composed of three integers specifying bars, beats, and units may be used to specify the loop start point when the `groove~` object is set to follow a named transport (set using the `transport` attribute). In right inlet: A list composed of three integers specifying bars, beats, and units may be used to specify the loop end point when the `groove~` object is set to follow a named transport (set using the `transport` attribute).

### `clearspeedcues`

Clear speed cues

Clear the speed cues that have been defined via a dictionary.

### `(mouse)`

Open a file buffer display window

Double-clicking on a `groove~` object opens the sample display window of the `buffer~` object associated with the `groove~` object.

### `dictionary dictionary-name?`

Define complex time stretching

Use a dictionary to define more complex stretching and pitch shifting. Define a point in time (sourcetime, sourcetimesample or sourcetimebbu) and define where this point should be transformed to (desttime, desttimesample or desttimebbu). For example, the dictionary below will create marker01 which will stretch the file so that the audio at 500 ms will be on the first bar, will pitch-shift the audio down by 100 cents until the next marker create marker02 which will stretch so the material at 1000 ms will be at 1.2.0 bbu, will pitch-shift the audio by a factor of 1.1 up until the next marker create marker03 which will stretch the whole sample (“end”) to be twice as long `{ "marker01": { "sourcetime": "500", "desttimebbu": "1.0.0", "pitchshiftcent": -100 }, "marker02": { "sourcetime": 1000, "desttime": 1.2.0, "pitchshift": 1.1 }, "marker03": { "sourcetime": “end”, "desttime": “*2”, } }`

### `endloop`

Set position to the end loop point

Sets the playback position to the ending point of the loop.

### `printspeedcues`

Print speed cues

Print the currently active speed cues that have been defined via a dictionary.

### `reset`

Clear the start and end loop points

### `set buffer-name`

Reference a new `buffer~` object

The word `set`, followed by a symbol, switches the `buffer~` object containing the sample to be used by `groove~` for playback.

### `setloop start-point end-point`

Set the start and end loop points

The word `setloop`, followed by two numbers, sets the start and end loop points in milliseconds.

### `signal`

Function depends on inlet

In left inlet: Defines the sample increment for playback of a sound from a `buffer~`. A sample increment of 0 stops playback. A sample increment of 1 plays the sample at normal speed. A sample increment of -1 plays the sample backwards at normal speed. A sample increment of 2 plays the sample at twice the normal speed. A sample increment of.5 plays the sample at half the normal speed. The sample increment can change over time for vibrato or other types of speed effects. The `groove~` object uses the `buffer~` sampling rate to determine playback speed. If a loop start and end have been defined for `groove~` and looping is turned on, when the sample playback reaches the loop end the sample position is set to the loop start and playback continues at the current sample increment. In middle inlet: Sets the starting point of the loop in milliseconds. In right inlet: Sets the end point of the loop in milliseconds.

### `startloop`

Play the loop from the start point

Causes `groove~` to begin sample playback at the starting point of the loop. If no loop has been defined, `groove~` begins playing at the beginning.

### `stop`

Stop playback

The word `stop` will cause `groove~` to stop playback until the next `int`, `float`, or `startloop` message is received.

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

### basictuning `(int, get/set)`

*Basic Tuning*

Basic tuning (from A)

Set a tuning standard based on a frequency for A for pitchshifting operations (440 = default, range is 400 - 500)

Default: `440`

### followglobaltempo `(int, get/set)`

*Follow Global Tempo*

Follow global tempo

When followgobaltempo is enabled, `groove~` will calculate the current tempo out of the ratio between originaltempo and global tempo and adapt to global tempo changes.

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

### lock `(int, get/set)`

*Lock to Transport*

Lock to transport

TEXT_HERE

Default: `0`

### loop `(int, get/set)`

*Loop*

Turn on looping

The word `loop`, followed by a zero or one, disables/enables looping.

Default: `0`

Values:
- `Off` — TEXT_HERE
- `On` — TEXT_HERE
- `Pendulum` — TEXT_HERE

### loopend `(Time Value, get/set)`

*Loop End Point*

Loop end point

Sets the loop end point. The end point time can be specified in any of the Max [time formats](time_value_syntax).

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### loopinterp `(int, get/set)`

*Loop Interpolation*

Enable loop interpolation around start and end points

The word `loopinterp`, followed by `1`, enables interpolation about start and end points for a loop. `loop 0` turns off loop interpolation. By default, loop interpolation is off. Turning loop interpolation on disables resampling.

Default: `0`

### loopstart `(Time Value, get/set)`

*Loop Start Point*

Loop start point

Sets the loop start point. The start point time can be specified in any of the Max [time formats](time_value_syntax).

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### mode `(symbol, get/set)`

*Timestretching Mode*

Timestretching mode

Set the timestretching mode to be used. Each mode is optimized for handling different kinds of audio material. All modes are zero latency. The interpolation for groove~ is cubic unless the timestretching attribute is set to 1. When timestretching is set to 1, you can control the quality of the conversion with the `mode`, `quality`, and `formant` attributes.

Default: `basic`

Values:
- `basic` — Default mode of operation
- `monophonic` — Monophonic sources (voice, flute)
- `rhythmic` — Optimizes for transient preservation
- `general` — Balance spectral integrity with transient preservaton
- `extremestretch` — For stretch ratios greater than 2.0
- `efficient` — Good CPU performance

### name `(symbol, get/set)`

*buffer~ Name*

buffer~ Name

Sets the name of a `buffer~` object to use for sample playback.

### originallength `(Time Value, get/set)`

*Original Length*

Original length

The original length of the the audio file in beats. Used by `followglobaltempo` to calculate the speed in relation to the global transport speed. Set `originallength` to calculate the `originaltempo`.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### originaltempo `(float, get/set)`

*Original Tempo*

Original tempo

The original tempo of the the audio file. Used by `followglobaltempo` to calculate the speed relative to the global transport speed. Setting the `originaltempo` will calculate the `originallength`.

Default: `120.`

### phase `(Time Value, get/set)`

*Phase*

Phase

TEXT_HERE

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### pitchcorrection `(int, get/set)`

*Pitch Correction*

Enable/disable pitch correction

The word `pitchcorrection`, followed by a zero or one, enable/disables the formant-corrected chromatic intonation correction. For more extensive real-time intonation correction, use the `retune~` object.

Default: `0`

### pitchshift `(float, get/set)`

*Pitch Shift Factor*

Pitch shifting factor

Specifies pitchshift as a factor of the original pitch (i.e. 2.0 = doubling of pitch,.5 = halving of the original pitch, etc.).

Default: `1.`

### pitchshiftcent `(int, get/set)`

*Pitch Shift in Cents*

Pitch shifting (in cents)

Specifies pitchshift as positive or negative cent values (i.e. 100 = semitone up, -1200 = octave down). Cents may be specified as ints or floats.

Default: `0`

### quality `(symbol, get/set)`

*Timestretching Quality*

Timestretching quality

Timestretching output quality. Possible values are listed below in order of quality.

Default: `basic`

Values:
- `basic` — Basic quality (the default)
- `good` — Good quality (a step up from basic)
- `better` — Better quality
- `best` — Highest quality

### slurtime `(float, get/set)`

*Slur Time*

Slur time

Set the time it takes for the correction to reach the full correction amount. Typically, notes are a bit unstable at the beginning, because the attack phase of a sound has a higher amount of noise, and because singers gradually adjust their tuning after the onset of the note. The slur time makes the pitch correction sound natural because it models this effect. Higher values will yield a slower adaptation time and it will take longer for the correction to produce the corrected pitch. However, longer slur times will also preserve vibrato better.

Default: `0.`

### timestretch `(int, get/set)`

*Enable Timestretching*

Enable/disable timestretching

The word `timestretch`, followed by a zero or one, disables/enables timestretching.

Default: `0`

### transport `(symbol, get/set)`

*Transport*

Transport object to bind to

Sets the name of a `transport` object with which to associate. By default, the global transport is used. When the `groove~` object is associated with a transport, loop points are specified using 3-item lists which correspond to time in bars, beats, and units.

Default: `internal`

## See Also

- [2d.wave~](2d.wave~.md)
- [buffer~](buffer~.md)
- [mcs.groove~](mcs.groove~.md)
- [play~](play~.md)
- [phasegroove~](phasegroove~.md)
- [wave~](wave~.md)
- [index~](index~.md)
- [record~](record~.md)
- [transport](transport.md)
