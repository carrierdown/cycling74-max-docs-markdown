# jit.catch~

**Module:** jit · **Category:** Jitter Audio

> Transform signal data into matrices

Transforms MSP signals into a stream of jitter matrices.

**Tags:** Jitter, Jitter Audio

## Inlets

- **0** (signal): input channel 0

## Outlets

- **0** (matrix): a matrix of floats representing the input signal(s)
- **1** (matrix): a matrix of floats representing the input signal(s)

## Arguments

### channels

The number of input signals. An inlet will be created for each channel and the output matrices will contain the data for each channel on a separate plane.

## Messages

### `bang`

Trigger output

Receiving a bang may trigger a matrix to be output, depending on the `mode` and the amount of signal data that has been received since the last bang.

### `bufsize`

Set the sample buffer size

The word bufsize, followed by a floating-point number, sets the size of the buffer to be sampled.

### `signal`

Capture and convert an audio signal

Signal data received in any inlet of a `jit.catch~` object will be converted to a stream of Jitter matrices and sent out the object's outlet.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### downsample `(int, get/set)`

Set downsampling factor

A downsampling factor (default=1). If downsampling value is set to n, each group of n successive samples are averaged.

### framesize `(int, get/set)`

*Framesize*

Output matrix width

In some modes, the width of the output matrix. (default=320)

### mode `(int, get/set)`

*Capture Mode*

Capture and output mode

Four different modes are possible: in mode 0, all data since the last output is output in a one-dimensional matrix. In mode 1 the amount of buffered data that fits into a multiple of the `framesize` is output in two dimensions; data not output will be saved for the next time. In these first two modes, every sample collected should be output once and only once. In mode 2 a `framesize` of the most recent data is output. Mode 3 causes `jit.catch~` to behave like an oscilloscope, triggering on channel `trigchan` when the signal crosses `triglevel` in the direction `trigdir`. If the threshold has not been passed for the duration of the entire internal data buffer (100 ms), jit.catch~ reverts temporarily to mode 2 behavior and outputs the most recent data until the threshold is crossed again.

### trigdir `(int, get/set)`

Set the trigger direction

The direction to use to identify crosses in the trigger point: 0 is upwards, and 1 is downwards. (default=0)

### trigchan `(int, get/set)`

Set the channel for trigger points

In mode 3, the channel to use for trigger points (default=0)

### trigthresh `(float, get/set)`

Set the trigger signal level

The signal level at which to trigger a redraw in mode 3 (default=0.0)

## See Also

- [jit.buffer~](jit.buffer~.md)
- [jit.graph](jit.graph.md)
- [jit.gl.graph](jit.gl.graph.md)
- [jit.peek~](jit.peek~.md)
- [jit.poke~](jit.poke~.md)
- [jit.release~](jit.release~.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
