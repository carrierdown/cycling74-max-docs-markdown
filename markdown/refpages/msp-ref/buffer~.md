# buffer~

**Module:** msp · **Category:** MSP Sampling

> Store audio samples

Use the `buffer~` object as a buffer of memory in which samples are stored to be saved, edited, or referenced.

The `buffer~` object is used in conjunction with many different objects, including `play~`/ `groove~` (plays the buffer), `record~` (records into the buffer), `info~` (reports information about the buffer), `peek~` (writes into/reads from the buffer like the `table` object), `lookup~` (uses the buffer for waveshaping), `cycle~` (specifies a 512-point waveform), and `wave~` (specifies a waveform).

**Tags:** MSP, MSP Sampling

## Inlets

- **0**: size Resizes, File Operations: read, write

## Outlets

- **0**: msec Mouse Position in Editing Window
- **1**: bang when File Read or File Write operation completed

## Arguments

### name `symbol`

Buffer name

The first argument is a name used by other objects to refer to the `buffer~` to access its contents. For information about using named objects in Max for Live, click [here](m4l/live_symbols).

### filename `symbol` *(optional)*

Audio file to be loaded

After the `buffer~` object's name, you may type the name of an audio file to load when the `buffer~` is created.

### duration `number` *(optional)*

Duration to load

After the optional filename argument, a duration may be provided, in milliseconds, to set the size of the `buffer~`, which limits the amount of sound that will be stored in it. (A new duration can be specified as part of a `read` message, however.) If no duration is typed in, the `buffer~` has no sample memory. It does not, however, limit the size of an audio file that can be read in.

### channels `int` *(optional)*

Number of audio channels

After the duration, an additional argument may be typed in to specify the number of audio channels to be stored in the `buffer~`. (This is to tell `buffer~` how much memory to allocate initially; however, if an audio file with more channels is read in, `buffer~` will allocate more memory for the additional channels.) buffer~ may have an arbitrary number of channels, only limited by the amount of RAM available. By default, `buffer~` has one channel.

## Messages

### `bang`

Redraw the waveform display window

Redraws the contents of the `buffer~` object's waveform display window. You can open the display window by double-clicking on the `buffer~` object.

### `(remote)`

Alter or play back the loaded buffer

The contents of `buffer~` can be altered by the `peek~` and `record~` objects or referenced/played-back by the `2d.wave~`, `play~`, `wave~`, `groove~`, `buffir~`, `cycle~`, and `lookup~` objects.

### `(drag)`

Drag from the File Browser to load an audio file

When an audio file is dragged from the Max File Browser to a `buffer~` object, the file will be loaded.

### `apply function-and-parameters`

Apply a function to a buffer's contents

The word `apply`, followed by list consisting of one to three symbols or numbers, will apply a windowing function to the current contents of a `buffer~`. The word `apply`, followed by a single symbol that designates a windowing function, will apply that function to the current contents of the `buffer~`. Supported functions include triangle, hamming, hanning, blackman, welch, and kaiser. An additional second symbol argument of `half` (e.g. `apply blackman half`) will calculate the function and apply only the second half to the whole `buffer~`. Note: The kaiser function requires a second floating point argument that specifies the beta parameter and precedes an optional `half` argument (e.g. `apply kaiser 4.5 half`). The word `apply`, followed by the word `gain` and a floating-point number that specifies a gain value, will scale every sample by the gain coefficient. `offset` and a floating-point number that specifies a constant value that will be added to every sample in the buffer~. The word `apply`, followed by the word `getdeltas`, will replace every sample value with the a new value representing the difference from the previous sample.

### `clear`

Erase the contents of the `buffer~`

Erases the contents of `buffer~`.

### `clearlow`

Erase the contents of the `buffer~` as a low-priority task

Erases the contents of the buffer like the `clear` message, but performs the clear as a low-priority task.

### `crop start and end times (ms)`

Trim the `buffer~` contents to new start and end points

The `crop` message, followed by two numbers that specify start and end time in milliseconds, will trim the audio data in the buffer. It resizes the buffer~ to the selection length.

### `crop_samples start and end times (samples)`

Trim the `buffer~` contents to new start and end points (as samples)

The `crop` message, followed by two numbers that specify start and end time in samples, will trim the audio data in the buffer. It resizes the buffer~ to the selection length.

### `(mouse)`

Open a file buffer display window

Double-clicking on `buffer~` opens a display window where you can view the contents of the `buffer~`. When the user clicks or drags with the mouse in the `buffer~` object's editing window, the cursor's time location in the `buffer~`, in milliseconds, is sent out the outlet.

### `duplicate buffer-name`

Import the contents of another `buffer~`

The word `duplicate`, followed by a symbol that specifies the name of a `buffer~`, will import the contents of the named buffer.

### `enumerate`

Post messages identifying all `buffer~` objects which reference the same data

Posts information in the Max Console identifying all `buffer~` objects which reference the same data stored in the `buffer~` object which received the `enumerate` message.(The labelling information: "(this one)", will appear next to the address of the `buffer~` object which received the `enumerate` message).

### `fill constant/function`

Fill a `buffer~` object with a constant or a mathematical function

The word `fill`, followed by list consisting of one to three symbols or numbers, specifies how the contents of a `buffer~` object will be filled. The word `fill`, followed by a single floating-point number, will set every sample in the `buffer~` to that value. The word `fill`, followed by a symbol that designates a function, will fill the `buffer~` with one cycle of that function. Supported functions include sin (sine), cos, (cosine), and sinc. An optional second argument (e.g. `fill sin 2`) can be used to define the number of cycles of the function used to fill the `buffer~`. An additional optional third argument defines a rational number of cycles with which to fill the `buffer~` (e.g. `fill cos 1 4` will fill a `buffer~` with a quarter cycle of the cosine function). Note: the sinc function requires two `int` arguments that specify the number of zero crossings and an additional flag that toggles starting the function at zero (e.g. `fill sinc 4 1`).

### `import filename`

Import a file

The word `import`, followed by a filename, reads that file into `buffer~` immediately if it exists in Max's search path without opening the Open Document dialog box. Without a filename, import brings up an Open Document dialog box allowing you to choose a file. The imported file retains the sampling rate and word size of the original file, but looping points and markers are not imported. The filename may be followed by a float indicating a starting time in the file, in milliseconds, to begin reading. (The beginning of the file is 0.) The starting time may be followed by a second argument - a floating point value that specifies the duration of sound, in milliseconds, to be read into `buffer~`. This duration overrides the current size of the object's sample memory. If the duration is specified by a negative value, `buffer~` reads in the entire file and resizes its sample memory and adjusts the number of channels in the file accordingly. The duration may be followed by a third argument that specifies the number of channels to be read in. If the number of channels is not specified (i.e., if the message includes only offset and duration information), `buffer~` reads in the number of channels indicated in the header of the audio file. If only two arguments are specified, `buffer~` imports the number of channels indicated in the header of the audio file. If three arguments are specified, `buffer~` imports the number of channels specified by the third argument. If the third argument is 0, `buffer~` imports the number of channels indicated in the header of the audio file.

### `importreplace filename`

Import a file with automatic resizing

The word `importresize`, followed by a filename, reads that file into `buffer~` immediately if it exists in Max's search path without opening the Open Document dialog box. Without a filename, import brings up an Open Document dialog box allowing you to choose a file. The imported file retains the sampling rate and word size of the original file, but looping points and markers are not imported. The `importreplace` is functionally identical to the `import` message, except that imports are performed with automatic duration and channel resizing enabled by default. Unless otherwise specified, the duration and channel count of the imported file will be used to resize the buffer's internal sample memory.

### `name buffer-name`

Change the `buffer~` object name

The word `name`, followed by a `symbol`, changes the name by which other objects such as `cycle~`, `groove~`, `lookup~`, `peek~`, `play~`, `record~`, and `wave~` can refer to the `buffer~`. Objects that were referring to the `buffer~` under its old name lose their connection to it. Every `buffer~` object should be given a unique name; if you give a `buffer~` object a name that already belongs to another `buffer~`, that name will no longer be associated with the `buffer~` that first had it.

### `normalize normalization_factor`

Normalize the `buffer~` contents

The word `normalize`, followed by a floating point number, will scale the sample values in the `buffer~` object so that the highest peak matches the value given by the argument. This can cause either amplification or attenuation of the audio, but in either case, every value is scaled.

### `open`

Open the `buffer~` display window

Opens the `buffer~` sample display window or brings it to the front if it is already open.

### `printmodtime`

Post information about `buffer~` data modification

Posts information in the Max Console about when the `buffer~` was last modified (i.e. written into, or modified in attributes).

### `read filename`

Read an AIFF/Next/Sun/WAV file

Reads an AIFF, Next/Sun, or WAV file into the sample memory of the `buffer~`. The word `read`, followed by a filename, reads that file into `buffer~` immediately if it exists in Max's search path without opening the Open Document dialog box. Without a filename, `read` brings up an Open Document dialog box allowing you to choose a file. The imported file retains the sampling rate and word size of the original file, but looping points and markers are not imported. The filename may be followed by a float indicating a starting time in the file, in milliseconds, to begin reading. (The beginning of the file is 0.) The starting time may be followed by a second argument - a floating point value that specifies the duration of sound, in milliseconds, to be read into `buffer~`. This duration does not override the current size of the object's sample memory. It clears the current buffer~ data, then fills the requested amount at the beginning of the buffer~. However, if the duration is specified by a negative value, `buffer~` reads in the entire file and resizes its sample memory. The duration may be followed by a third integer argument that specifies the number of channels to be read in. If only two arguments are specified, `buffer~` reads in only the number of channels that the `buffer~` currently has. If the audio file has more channels than the `buffer~` currently has, the audio from all channels will be summed. If three arguments are specified, `buffer~` reads the number of channels specified by the third argument. If the third argument is 0, `buffer~` reads in the number of channels indicated in the header of the audio file.

### `readagain filename`

Re-read the most recently loaded file

Reads sound data from the most recently loaded file (specified in a previous `read` or `replace` message).

### `readraw filename? sample-rate? channels? format? byte-offset? duration-in-frames? little-endian-flag?`

Reads the contents of an arbitrary file on disk, interpreting the data as audio into the `buffer~` object.

Reads the contents of an arbitrary file on disk, interpreting the data as audio into the `buffer~` object. The arguments determine how `buffer~` interprets the data in the file. The optional arguments are: `filename`: a filename or filepath to read into `buffer~` (default = open file dialog) `sample-rate`: the sample-rate of the data to be read (default = `44100`) `channels`: the number of channels of the data to be read (default = `1`) `format`: the format to read; one of `int8`, `int16`, `int24`, `int32` or `float32` (default = `float32`) `byte-offset`: the byte offset in the file where reading should begin (default = `0`) `duration-in-frames`: the total number of samples to read per channel, a value of `0` reads from `byte-offset` to the end of the file (default = `0`) `little-endian-flag`: whether to read samples using big-endian (`0`) or little-endian (`0`) byte order (default = `0`)

### `replace filename`

Read an AIFF/Next/Sun/WAV file and resize the buffer

The `replace` message is equivalent to the `read` message with a negative duration argument.

### `replacechannel dst channel src file? src channel? src offset (ms)? src duration (ms)? resize to src duration flag?`

Replace the contents of an existing channel with data from another source

The `replacechannel` message can be used to copy data from one channel to another in a single buffer, or to copy data from an external file to a channel in the current buffer (if the `src file` argument is specified). Data is copied to the beginning of the specified `dst channel` and existing contents are zeroed. Optional arguments specify an offset into the source data, and a duration (in milliseconds). An optional flag determines whether the buffer will be resized to the length of the source data, or left as-is.

### `replacechannel_samples dst channel src file? src channel? src offset (ms)? src duration (ms)? resize to src duration flag?`

Replace the contents of an existing channel with data from another source (samples)

The `replacechannel` message can be used to copy data from one channel to another in a single buffer, or to copy data from an external file to a channel in the current buffer (if the `src file` argument is specified). Data is copied to the beginning of the specified `dst channel` and existing contents are zeroed. Optional arguments specify an offset into the source data, and a duration (in samples). An optional flag determines whether the buffer will be resized to the length of the source data, or left as-is.

### `samptype sample-type`

Set the sample type to use when interpreting audio sample data

In left inlet: The word `samptype`, followed by a symbol, specifies the sample type to use when interpreting an audio file's sample data (thus overriding the audio file's actual sample type). This is sometimes called "header munging." The following types of sample data are supported: `int8`- 8-bit integer `int16`- 16-bit integer `int24`- 24-bit integer `int32`- 32-bit integer `float32`- 32-bit floating-point `float64`- 64-bit floating-point `mulaw`- 8-bit "mu"-law encoding `alaw`- 8-bit a-law encoding

### `set buffer-name`

Set the `buffer~` object name

The word `set`, followed by a `symbol`, changes the name by which other objects such as `cycle~`, `groove~`, `lookup~`, `peek~`, `play~`, `record~`, and `wave~` can refer to the `buffer~`. Objects that were referring to the `buffer~` under its old name lose their connection to it. Every `buffer~` object should be given a unique name; if you give a `buffer~` object a name that already belongs to another `buffer~`, that name will no longer be associated with the `buffer~` that first had it.

### `setsize buffer-size-in-milliseconds number-of-channels?`

Set buffer length in milliseconds

Sets the length of the sample memory of the buffer in milliseconds. Optional second argument sets the number of channels in the buffer. This limits the amount of data that can be stored, unless this size limitation is overridden by a replace message or a duration argument in a read message.

### `sizeinsamps buffer-duration number-of-channels?`

Set the size of the `buffer~` object's sample memory

The word `sizeinsamps`, followed by a duration in samples, sets the size of the `buffer~` object's sample memory. This limits the amount of data that can be stored, unless this size limitation is overridden by a `replace` message or a duration argument in a `read` message.

### `trim start-pad-in-ms? end-pad-in-ms? reference-channel?`

Trim leading and trailing silence from the `buffer~` contents with optional silence padding.

The `trim` message, followed by two optional numbers that specify the duration of silence padding (start and end) in milliseconds, and an optional number specifying the channel to analyze (no channel provided: analyze all channels), will trim the audio data in the buffer, removing any silence at the start and end. If padding is specified, silence is added to the beginning and/or end. The buffer~ will be resized to the trimmed audio, plus any padding.

### `trim_samples start-pad-in-samples? end-pad-in-samples? reference-channel?`

Trim leading and trailing silence from the `buffer~` contents with optional silence padding (in samples).

The `trim` message, followed by two optional numbers that specify the duration of silence padding (start and end) in samples, and an optional number specifying the channel to analyze (no channel provided: analyze all channels), will trim the audio data in the buffer, removing any silence at the start and end. If padding is specified, silence is added to the beginning and/or end. The buffer~ will be resized to the trimmed audio, plus any padding.

### `wclose`

Close the `buffer~` display window

Closes the `buffer~` sample display window if it is open.

### `write filename`

Write the contents of `buffer~` to an audio file

Saves the contents of `buffer~` into an audio file. A standard file dialog is opened for naming the file unless the word `write` is followed by a symbol, in which case the file is saved in the current default folder, using the symbol as the filename. Unless you change the format with the Format pop-up menu in the standard Save As dialog box, the file will be saved in the format specified by the `filetype` attribute, or the file type of the most recently opened audio file. By default, `buffer~` saves in AIFF format.

### `writeaiff filename`

Write the contents of `buffer~` as an AIFF file

Saves the contents of the `buffer~` as an AIFF file. A standard Save As dialog is opened for naming the file unless the word `writeaiff` is followed by a symbol, in which case the file is saved in the current default folder, using the symbol as the filename.

### `writeflac filename`

Write the contents of `buffer~` as a FLAC file

Saves the contents of the `buffer~` into a FLAC file. A standard Save As dialog is opened for naming the file unless the word `writeflac` is followed by a symbol, in which case the file is saved in the current default folder, using the symbol as the filename.

### `writeraw filename? format? duration-in-frames? little-endian-flag?`

Write the contents of `buffer~` as a raw file with no header

Saves the contents of the `buffer~` as a raw file with no header. The default sample format is 16-bit, but the output sample format can be set with the `samptype` message. A standard Save As dialog is opened for naming the file unless the word `writeraw` is followed by a symbol, in which case the file is saved in the current default folder, using the symbol as the filename. The optional arguments are: `filename`: a filename or filepath to save the raw file (default = open save dialog) `format`: the format to write; one of `int8`, `int16`, `int24`, `int32` or `float32` (default = `float32`) `duration-in-frames`: the total number of samples to write per channel (number of channels is determined by the contents of the `buffer~` object. A value of `0` writes the entire buffer to disk (default = `0`) `little-endian-flag`: whether to write samples using big-endian (`0`) or little-endian (`1`) byte order (default = `0`)

### `writewave filename`

Write the contents of `buffer~` as a WAV file

Saves the contents of the `buffer~` into a WAV file. A standard Save As dialog is opened for naming the file unless the word `writewave` is followed by a symbol, in which case the file is saved in the current default folder, using the symbol as the filename.

## Attributes

### chans `(int, get/set)`

*Number of Channels*

Number of Channels

The number of channels in the `buffer~`.

### dither `(int, get/set)`

*Dither PCM Output*

Dither PCM Output

Enable triangular dithering when writing PCM (integer) files.

Default: `0`

Values:
- `Off` — Apply no dithering when writing PCM files
- `Dither` — Apply triangular dither (TPDF) when writing PCM files
- `Dither + Noise Shaping` — Apply triangular dither with noise shaping (HP-TPDF) when writing PCM files

### file `(symbol, get/set)`

*Filename*

Filename

Sets the name of the audio file used in the `buffer~` object. When the attribute is set, the file will be located and, if found, its contents will be read according to the current size or duration. In other words, setting the `file` attribute is the same as sending the `read` message rather than the `replace` message.

### filetype `(symbol, get/set)`

*File Type*

File Type

The audio file format used by the `buffer~` object. The default file type is AIFF.

Values:
- `aiff` — Apple Interchange File Format (default)
- `wave` — WAVE
- `raw` — raw
- `au` — NeXT/Sun

### format `(symbol, get/set)`

*File Format*

File Format

The bit depth or sample type of the buffer on disk For backward compatibility, the following numeric valus can be used to set `format`, in addition to the symbolic names below: 8 - 8-bit integer 16 - 16-bit integer 24 - 24-bit integer 32 - 32-bit integer

Values:
- `int8` — 8-bit integer
- `int16` — 16-bit integer (default)
- `int24` — 24-bit integer
- `int32` — 32-bit integer
- `float32` — 32-bit floating-point
- `float64` — 64-bit floating-point
- `mulaw` — 8-bit mu-law encoding
- `alaw` — 8-bit a-law encoding

### quantization `(int, get/set)`

*PCM Quantization Rule*

PCM Quantization Rule

Select the quantization rule when writing PCM (integer) files.

Default: `0`

Values:
- `Round` — Round when quantizing to integer values.
- `Floor` — Floor when quantizing to integer values.

### samps `(int, get/set)`

*Size in Samples*

length of the buffer~ in samples

The length of the buffer~ expressed in samples.

### size `(float, get/set)`

*Size in Milliseconds*

length of the buffer~ in milliseconds

The length of the buffer~ expressed in milliseconds.

### sr `(float, get/set)`

*Sample Rate*

Sample Rate

The sampling rate of the `buffer~`, in samples per second (Hz). By default, the sampling rate is the current output sampling rate, or the sampling rate of the most recently loaded audio file.

### url `(symbol, get/set)`

*Remote URL*

Remote URL

TEXT_HERE

## See Also

- [2d.wave~](2d.wave~.md)
- [buffir~](buffir~.md)
- [cycle~](cycle~.md)
- [groove~](groove~.md)
- [info~](info~.md)
- [lookup~](lookup~.md)
- [peek~](peek~.md)
- [play~](play~.md)
- [poke~](poke~.md)
- [polybuffer~](polybuffer~.md)
- [record~](record~.md)
- [sfplay~](sfplay~.md)
- [sfrecord~](sfrecord~.md)
- [stretch~](stretch~.md)
- [wave~](wave~.md)
