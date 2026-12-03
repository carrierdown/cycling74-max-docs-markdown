# mc.sfrecord~

**Module:** msp · **Category:** MC, MSP I/O

> Record to audio file on disk (multi-channel)

Use the `mc.sfrecord~` object to record and save multi-channel MSP output as an audio file.

**Tags:** MC

## Inlets

- **0** (multi-channel signal): (multi-channel signal) Record Input, 1/0 Record On/Off

## Outlets

- **0** (signal): (signal) elapsed time (ms)

## Arguments

### number-of-channels `int` *(optional)*

Number of channels

Sets the number of channels to record via the one multi-channel inlet. The maximum number of channels is 64, and the default is 1. The audio file created will have the same number of channels as this argument, unless you set a lower number with the `nchans` attribute. Whether you can actually record the maximum number of channels is dependent on the speed of your processor and hard disk.

### buffer-size `int` *(optional)*

Buffer size

An optional second argument sets the buffer size. The defult value is 20160.

## Messages

### `int recording-start/stop-flag (0 or nonzero)`

Start/stop recording

If a file has been opened with the `open` message, a non-zero value begins recording, and `0` stops recording and closes the file. `mc.sfrecord~` requires another `open` message to record again if a `0` has been sent. Recording may also stop spontaneously if there is an error, such as running out of space on your hard disk.

### `loop looping-flag (0 or 1)`

Trigger recording with a looping length

If a file has been opened with the `open` message, the word `loop`, followed by a number that specifies the loop length in milliseconds, begins recording for the specified amount of time, repeating within the specified area. `loop 0` turns off recording.

### `open file-type? filename?`

Open a file for recording

In left inlet: Opens a file for recording. By default, the file type is AIFF, but `sfrecord~` also supports WAVE, OGG, FLAC, and Raw Data. The word `open`, without an argument, brings up a standard Save As dialog allowing you to choose a filename. The optional symbols `aiff`, `wave`, `ogg`, `flac`, or `raw` specify the file format (which can also be set in the Save As dialog with a Format pop-up menu). If `open` is followed by a second symbol, it creates a file in the current default volume. An existing file with the same name will be overwritten. The format symbol (e.g., `aiff`) can follow the optional filename argument. If only one argument is given to the `open` message, which is a filename, the file type is determined from the file extension (e.g., "open test.wav" sets the file type to `wave`).

### `print`

Output status information about recording progress

Outputs cryptic status information about the progress of the recording.

### `record recording-time`

Record for a specified amount of time

If a file has been opened with the `open` message, the word `record`, followed by a time in milliseconds, begins recording for the specified amount of time. The recording can be stopped before it reaches the end by sending `mc.sfrecord~` a `0`.

### `samptype sample-type byte-swap-flag`

Specify the sample type to use when recording

The word `samptype`, followed by a symbol, specifies the sample type to use when recording the audio file. The following types of sample data are supported: `int8`: 8-bit integer `int16`: 16-bit integer `int24`: 24-bit integer `int32`: 32-bit integer `float32`: 32-bit floating-point `float64`: 64-bit floating-point `mulaw`: 8-bit "mu"-law encoding `alaw`: 8-bit a-law encoding The optional second argument, a 0 or 1, specifies whether or not byte-swapping should be used, which is only useful when writing a 'raw' audio file.

### `signal`

Multi-channel signal

`mc.sfrecord~` accepts a multi-channel signal via the one inlet, which is recorded to an audio file when recording is turned on.

### `start ARG_NAME_0`

TEXT_HERE

### `stop`

TEXT_HERE

## Attributes

### beginramp `(float, get/set)`

*Beginning Ramp Time (ms)*

Beginning Ramp Time (ms)

TEXT_HERE

### bitdepth `(int, get/set)`

*Bits Per Sample*

Bits Per Sample

TEXT_HERE

### dither `(int, get/set)`

*Dither PCM Output*

Dither PCM Output

Enable triangular dithering (TPDF) when writing PCM (integer) files.

Default: `0`

Values:
- `Off` — TEXT_HERE
- `Dither` — TEXT_HERE
- `Dither + Noise Shaping` — TEXT_HERE

### endramp `(float, get/set)`

*Ending Ramp Time (ms)*

Ending Ramp Time (ms)

TEXT_HERE

### nchans `(int, get/set)`

*Channels*

Sets the number of channels to record

Sets the number of channels to record, from 1-64. The default is 1. In order to record more than 1 channel, the maximum number of channels must first be set via the `number-of-channels` argument. Using the `nchans` attribute you can then specify any number of channels to record that is equal to or less than the `number-of-channels` argument.

### quantization `(int, get/set)`

*PCM Quantization Rule*

PCM Quantization Rule

Select the quantization rule when writing PCM (integer) files.

Default: `0`

Values:
- `Round` — Round when quantizing to integer values.
- `Floor` — Floor when quantizing to integer values.

### resample `(float, get/set)`

*Resample Factor*

Resample Factor

TEXT_HERE

### sortloop `(int, get/set)`

*Save Loop Recording In Order*

Save Loop Recording In Order

TEXT_HERE

Default: `0`

## See Also

- [sfplay~](sfplay~.md)
- [mc.sfplay~](mc.sfplay~.md)
- [sfrecord~](sfrecord~.md)
