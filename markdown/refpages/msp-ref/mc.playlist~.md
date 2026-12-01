# mc.playlist~

**Module:** msp · **Category:** U/I

> Play sound files with multichannel output

Use `mc.playlist~` to organize sound files and play them back using multichannel outputs. Each file's waveform is shown in a clip where you can select a portion of the file for playback. Drag clips within an `mc.playlist~` to re-order them, or drag clips to other `mc.playlist~` objects by using the dotted handle on the clip's left edge.

**Tags:** MC, Audio, Soundfiles

## Inlets

- **0**: Messages

## Outlets

- **0** (multi-channel signal): Output
  `mc.playlist~` produces a multichannel signal containing the number of channels specified by the `channelcount` attribute.
- **1** (signal): Sync Output
  The second outlet provides a single-channel sync signal. The integer part of the signal value is the index of the clip that is playing. The fractional part is the instantaneous position within that clip.
- **2** (signal): Playback Notifications
  The third outlet sends the message `start` followed by a clip index and name when a clip starts playing and `done` followed by a clip index and name when a clip stops playing.
- **3** (dict): Current content
  `mc.playlist~` outputs a dictionary describing its current contents out the right outlet in response to a `getcontent` message.

## Messages

### `int clip`

Start/stop playing a soundfile

0 stops soundfile playback. A number greater than zero begins playback of the clip with that index. Indices begin counting at 1.

### `append soundfile? clip-number?`

Add a new soundfile to the list

Add a new soundfile to the list. First (optional) argument specifies the soundfile. Second (optional) argument specifies the slot number for the clip (starting at 1). If no arguments are listed, clicking the append message in a locked patcher will open a dialog box where you can choose a file to append.

### `clear`

Remove all sound files

Remove all clips from the playlist. To remove just one clip, right-click on the file you wish to remove in a locked patcher and choose "Remove" from the contextual menu.

### `(drag)`

Drag and drop audio files

Create a new `mc.playlist~` object by dragging and dropping a multichannel audio file into an unlocked patch. To load additional audio files into an `mc.playlist~` object, drag the new file onto the `mc.playlist~` UI until a line appears above or below the currently loaded file. To rearrange tracks within `mc.playlist~`, click and drag the handle (dot on the left side) up or down in a locked patch. To replace a currently loaded file, drag the new file over the old one until the entire track is highlighted.

### `getcontent`

Get the content and behavior of all clips

The word `getcontent` sends the contents and behavior of all clips out the last outlet of `mc.playlist~` in dictionary format. Connect the last outlet to a `dict.view` object to see the contents. Please note that for the "absolutepath" entry, the full file path for each clip will only be displayed if the file is not in Max's search path. If the file is in Max's search path, only the file name will be displayed.

### `(mouse)`

Press play/loop and make selections

Use your mouse to play and stop the playlist, also use it to select small parts of the sample for playback.

### `next`

Play the next clip

Plays the next clip loaded in `mc.playlist~`.

### `pause`

Pause playback

Pause playback of the current clip at the current position.

### `remove clip-number`

Remove a clip

The word `remove`, followed by a clip number starting at 1, removes that clip from the list.

### `resume`

Resume playback

Resume playback from the current position if playback has been paused. This message has no effect when using signal-driven playback.

### `selection clip start end`

Select playback endpoints for a clip

Select playback endpoints for a clip using a normalized range (0.0 is the beginning, 1.0 is the end). The first argument specifies which clip (starting at 1). The second argument is the start point for the clip, and the third argument is the end point. If only two arguments are given, they serve as the start and end points for all clips in mc.playlist~. If only one argument is given, it serves as the clip number and clears any selection from that clip.

### `selectionms clip start end`

Select playback endpoints for a clip in milliseconds

Select playback endpoints for a clip in milliseconds. The first argument specifies which clip (starting at 1). The second argument is the start point for the clip, and the third argument is the end point. If only two arguments are given, they serve as the start and end points for all clips in mc.playlist~. If only one argument is given, it serves as the end point for all clips in mc.playlist~.

### `setclip clip attribute value`

Set an attribute state for a specific clip

`sfplay~` attributes are available in mc.playlist~. To control a specific clip, use the "setclip" message followed by the clip number, attribute name, and value. The message "setclip 2 loop 1" will turn looping on for clip 2.

### `signal`

Trigger a stored cue with sample accuracy

An input signal may be used for the sample-accurate triggering of prestored cues. When a signal value is received in the left inlet, the integer portion of the signal value is monitored. When the integer portion of the input signal changes to a value equal to the index of a prestored cue, that cue is triggered. Indexes start at 1. A signal value of 0 stops audio. Negative values are ignored.

## Attributes

### accentcolor `(float, size 4, get/set)`

*Controls Off Color*

Controls Off Color

Set the color of the loop icon when turned off.

### allowreorder `(int, get/set)`

Allow the re-ordering of clips

Allow the re-ordering of clips in mc.playlist~ by dragging the handle (dot on the left side) of a clip above or below other clips.

Default: `1`

Values:
- `Off` — TEXT_HERE
- `On` — TEXT_HERE
- `Automatic` — TEXT_HERE

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### basictuning `(int, get/set)`

*Basic Tuning*

Basic tuning (from A)

Set a tuning standard based on a frequency for A for pitch correction operations (440 = default, range is 400 - 500). Both `timestretch` and `pitchcorrection` need to be enabled to adjust the basic tuning.

Default: `440`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Set the background color of `mc.playlist~`.

### candicane2 `(float, size 4, get/set)`

*Candycane Color 1*

Candycane Color 1

TEXT_HERE

Default: `0.498 0.5561 0.7451 1.`

### candicane3 `(float, size 4, get/set)`

*Candycane Color 2*

Candycane Color 2

TEXT_HERE

Default: `0.29392 0.41441 0.71583 1.`

### candicane4 `(float, size 4, get/set)`

*Candycane Color 3*

Candycane Color 3

TEXT_HERE

Default: `0.44088 0.62161 0.07375 1.`

### candicane5 `(float, size 4, get/set)`

*Candycane Color 4*

Candycane Color 4

TEXT_HERE

Default: `0.58784 0.82881 0.43166 1.`

### candicane6 `(float, size 4, get/set)`

*Candycane Color 5*

Candycane Color 5

TEXT_HERE

Default: `0.7348 0.03601 0.78958 1.`

### candicane7 `(float, size 4, get/set)`

*Candycane Color 6*

Candycane Color 6

TEXT_HERE

Default: `0.88176 0.24321 0.14749 1.`

### candicane8 `(float, size 4, get/set)`

*Candycane Color 7*

Candycane Color 7

TEXT_HERE

Default: `0.02872 0.45042 0.50541 1.`

### candycane `(int, get/set)`

*Alternating Candycane Colors*

Alternating Candycane Colors

TEXT_HERE

Default: `1`

### channelcount `(int, get/set)`

*Channel Count*

Number of audio channels

Number of audio channels to playback. Changing this attribute will clear the mc.playlist~ content.

Default: `2`

### clipheight `(float, get/set)`

*Clip Height*

Height alloted for each clip to be displayed

Height alloted for each clip to be displayed. This value may be altered when dragging new clips into the mc.playlist~ according to the `expansion` attribute.

Default: `30.`

### color `(float, size 4, get/set)`

*Waveform/Controls Color*

Waveform/Controls Color

Set the color for the waveform and controls.

### elementcolor `(float, size 4, get/set)`

*Clip Divider Color*

Clip Divider Color

Set the clip divider color.

### expansion `(symbol, get/set)`

Style of accomodation for adding clips

Style of accomodation for adding clips to an mc.playlist~ with no empty space available.

Default: `squeeze`

Values:
- `squeeze` — Maintain the size of the box and reduce the height of all clips to make room.
- `static` — Maintain both the size of the box and the height of all clips. A scroll bar will need to be used to access clips out of view.
- `grow` — Expand the size of the box downward, while maintaining the height of all clips.

### followglobaltempo `(int, get/set)`

*Follow Global Tempo*

Follow global tempo

When followgobaltempo is enabled for a clip in `mc.playlist~`, `mc.sfplay~` will calculate the current tempo out of the ratio between `originaltempo` and global tempo and adapt to global tempo changes.

Default: `0`

### formant `(float, get/set)`

*Formant Scale*

Formant Scale

Set the amount of formant scaling when pitchshifting is performed. `timestretch` must be enabled to adjust the formant scaling.

Default: `1.`

### formantcorrection `(int, get/set)`

*Formant Correction*

Turn on formant correction

Turn on formant correction when pitch correction is performed. Both `timestretch` and `pitchcorrection` need to be enabled first.

Default: `0`

### loop `(int, get/set)`

*Loop*

Turn looping on/off

Turn looping on/off.

### loopreport `(int, get/set)`

*Loop Report*

Loop Report

When enabled, the message "loopnotify", followed by the clip number and file name, is sent out the fourth outlet of `mc.playlist~` every time a loop occurs.

Default: `0`

### mode `(symbol, get/set)`

*Timestretching Mode*

Timestretching Mode

Set the timestretching mode to be used. Each mode is optimized for handling different kinds of audio material. All modes are zero latency. `timestretch` must be enabled first.

Values:
- `basic` — TEXT_HERE
- `monophonic` — TEXT_HERE
- `rhythmic` — TEXT_HERE
- `general` — TEXT_HERE
- `extremestretch` — TEXT_HERE
- `efficient` — TEXT_HERE

### name `(symbol, get/set)`

*Name*

Name

TEXT_HERE

### originallength `(Time Value, get/set)`

*Original Length*

Original Length

The original length of the the audio file. This can be measured in ticks, bars.beats.units, or notevalues. Used by `followglobaltempo` to calculate the speed in relation to the global transport speed. Setting the `originallength` will calculate the `originaltempo`. `followglobaltempo` must be enabled first.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### originaltempo `(float, get/set)`

*Original Tempo*

Original Tempo

The original tempo of the the audio file. Used by `followglobaltempo` to calculate the speed in relation to the global transport speed. Setting the `originaltempo` will calculate the `originallength`. `followglobaltempo` must be enabled first.

Default: `120.`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### pitchcorrection `(int, get/set)`

*Pitch Correction*

Turn on pitch correction

Enable/disables the formant-corrected chromatic intonation correction. `timestretch` must be enabled first. For more extensive real-time intonation correction, use the `retune~` object.

Default: `0`

### pitchshift `(float, get/set)`

*Pitch Shift Factor*

Pitch Shifting Factor

Specify pitchshift as a factor of the original pitch (i.e. 2.0 = doubling of pitch,.5 = halving of the original pitch, etc.). `timestretch` must be enabled first.

Default: `1.`

### pitchshiftcent `(int, get/set)`

*Pitch Shift in Cents*

Pitch Shifting in Cents

Specify pitchshift as positive or negative cent values (i.e. 100 = semitone up, -1200 = octave down). Cents may be specified as ints or floats. `timestretch` must be enabled first.

Default: `0`

### quality `(symbol, get/set)`

*Timestretching Quality*

Timestretching Quality

Choose the quality for timestretching output.

Values:
- `basic` — TEXT_HERE
- `good` — TEXT_HERE
- `better` — TEXT_HERE
- `best` — TEXT_HERE

### reportprogress `(int, get/set)`

*Report Progress*

Report Progress

Report the progress (0. - 1.) of the currently playing media file via the notification output.

Default: `0`

### selectioncolor `(float, size 4, get/set)`

*Selection Color*

Selection Color

Set the color of selections.

### shadowalpha `(float, get/set)`

*Shadow Alpha*

Shadow Alpha

TEXT_HERE

Default: `0.`

### shadowblend `(float, get/set)`

*Shadow Blend*

Shadow Blend

TEXT_HERE

Default: `0.`

### shadowproportion `(float, get/set)`

*Shadow Proportion*

Shadow Proportion

TEXT_HERE

Default: `0.`

### showname `(int, get/set)`

*Show File Name*

Show File Name

Show the file name for each clip.

Default: `1`

### slurtime `(float, get/set)`

*Slur Time*

Slur time

Set the time it takes for the correction to reach the full corrected amount. Typically, notes are a bit unstable at the beginning, because the attack phase of a sound has a higher amount of noise, and because singers gradually adjust their tuning after the onset of the note. The slur time makes the pitch correction sound natural because it models this effect. Higher values will yield a slower adaptation time and it will take longer for the correction to produce the corrected pitch. However, longer slur times will also preserve vibrato better. `timestretch` and `pitchcorrection` must be enabled first.

Default: `0.`

### speed `(float, get/set)`

*Speed*

Playback speed

Set the playback speed. 1.0 = original speed, 0.5 = half-speed, etc.

### style `(symbol, get/set)`

*Style*

Object style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Set the color of the file name text.

### timestretch `(int, get/set)`

*Enable Timestretching*

Turn on timestretching

Disable/enable timestretching. When timestretch is set to 1, you can control the quality of the conversion with the `mode`, `quality`, and `formant` attributes.

Default: `0`

### waveformdisplay `(int, get/set)`

Display style for waveforms

Display style for waveforms that represent each clip.

Default: `1`

Values:
- `Bi-Polar` — TEXT_HERE
- `Rectified` — TEXT_HERE

## See Also

- [mc/mc_multichannel_sources](mc/mc_multichannel_sources.md)
- [mc](mc.md)
- [playlist~](playlist~.md)
- [jit.playlist](jit.playlist.md)
- [sfplay~](sfplay~.md)
- [mc.sfplay~](mc.sfplay~.md)
- [waveform~](waveform~.md)
