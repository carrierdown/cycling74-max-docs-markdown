# jit.buffer~

**Module:** jit · **Category:** Jitter Audio

> Access an MSP buffer~ in matrix form

Represents audio in a `float32` matrix with time across dim[0]. Multi-channel audio uses a separate plane for each channel. The object arguments are the same as those for the `buffer~` object. `jit.buffer~` responds to all the same messages as `buffer~`.

**Tags:** Jitter, Jitter Audio

## Inlets

- **0** (matrix): dim[0]

## Outlets

- **0** (matrix): value
- **1** (matrix): dumpout
- **2** (matrix):

## Arguments

### buffer_name

The name of the buffer~ to access

### filename

Optional filename to read

### length

Optional length in milliseconds

### channels

Optional number of channels (default=1)

## Messages

### `anything`

Message pass-through

Any message not specifically handled by the `jit.buffer~` object will be passed along to its child `buffer~` object.

### `(mouse)`

View the buffer contents

Double-clicking on a `jit.buffer~` object opens a display window where you can view its contents.

### `getframes`

Output the number of frames

Outputs the number of frames.

### `getlength`

Output the length of the buffer~

Outputs the length of the buffer~ in milliseconds.

### `output`

Output buffer~ ranges

`float32` matrix containing the range of the buffer~ specified by the `outputstart`, `outputlength`, `outputfirst` and `outputlast` attributes will be output out the left outlet.

### `viz`

Output a visualization matrix

Outputs a visualization matrix from the second outlet. In opaque mode the matrix will be of type `char` and in statistical mode the matrix will be of type `float32`. In both modes each channel of audio results is mapped to a separate plane of the matrix.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### inputfirst `(int, get/set)`

Frame starting point for matrix writes

An input matrix will be written to the buffer~ starting at this frame

### inputstart `(float, get/set)`

Time starting point for matrix writes

An input matrix will be written to the buffer~ starting at this position in milliseconds

### outputfirst `(int, get/set)`

Frame for collection start

Frame at which to start collecting data from the buffer~ for an output matrix

### outputlast `(int, get/set)`

Frame for collection end

Frame at which to finish collecting data from the buffer~ for an output matrix

### outputlength `(float, get/set)`

Time for collection length

The length in milliseconds of the output matrix collected from the buffer~

### outputstart `(float, get/set)`

Time for collection start

The position in milliseconds to start collecting data from the buffer~ for an output matrix

### vizchecktime `(int, get/set)`

Visualization check time

How often in milliseconds the visualization engine should check the status of the buffer~ and re-render the cache if necessary (default=250)

### vizfirst `(int, get/set)`

Visualization start point (frame)

Frame at which to start render of the visualization output matrix

### vizheight `(int, get/set)`

Visualization output height

The height of the visualization output matrix (default=160)

### vizmode `(int, get/set)`

Opaque rendering mode

A value of 1 turns on opaque rendering mode. A value of 2 turns on statistical rendering mode, which has greater detail but is more expensive to render. A value of 0 turns off visualization and all background processing of cached speedup data. (default=0)

### vizlast `(int, get/set)`

Visualization end point (frame)

Frame at which to end render of the visualization output matrix

### vizlength `(float, get/set)`

Visualization length (ms)

The length in milliseconds to render for the visualization output matrix

### vizmemoryratio `(float, get/set)`

Data cache size

Specifies the size of the data cache used to speed up rendering of the visualization matrix as a fraction of the data size of the buffer~ (default=0.5)

### vizstart `(float, get/set)`

Visualization start point (ms)

The position in milliseconds to start the render of the visualization output matrix

### vizwidth `(int, get/set)`

Visualization output width

The width of the visualization output matrix (default=320)

## See Also

- [buffer~](buffer~.md)
- [jit.catch~](jit.catch~.md)
- [jit.graph](jit.graph.md)
- [jit.peek~](jit.peek~.md)
- [jit.poke~](jit.poke~.md)
- [jit.release~](jit.release~.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
