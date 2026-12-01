# jit.release~

**Module:** jit · **Category:** Jitter Audio

> Transforms matrix data into signals

`jit.release~` takes floating-point jitter matrices as input and transforms the stream of jitter matrices into MSP signals.

The object can either be set to require a matrix element of floating point data for every signal sample that it will need to put out (locked mode), or it will smoothly adjust the playback position within the internal buffer to interpolate the data based on how much data has been made available to the object (varispeed mode).

**Tags:** Jitter, Jitter Audio

## Inlets

- **0** (matrix): incoming matrices

## Outlets

- **0** (signal): channel 1
- **1** (signal): dumpout

## Arguments

### channels

Number of channels

The number of output signals. An outlet will be created for each channel and the input matrices should be composed of a separate plane for each channel.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### mode `(int, get/set)`

Interpolation mode

Two different modes are possible: in mode 0, jit.release~ does no intepolation and expects to receive one sample of input for every sample it needs to output. In mode 1 the playback position within the internal buffer is smoothly adjusted based on how much data has been made available to the object.

### latency `(float, get/set)`

Playback latency

The amount of signal data, in milliseconds, that the object should internally buffer before starting playback. Low latency values will be more susceptible to clicking due to temporal perturbations in the event-based jitter network.

## See Also

- [jit.buffer~](jit.buffer~.md)
- [jit.peek~](jit.peek~.md)
- [jit.poke~](jit.poke~.md)
- [jit.catch~](jit.catch~.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
