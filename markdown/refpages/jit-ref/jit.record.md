# jit.record

**Module:** jit · **Category:** Jitter Generators

> Record a movie

The `jit.record` object take a sequence of Jitter matrices as input, saving the sequence to disk as a movie. Currently only 4 plane, char type matrix input is supported.

This document refers to the avf engine version of `jit.record`.

**Tags:** Jitter

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `stop`

Stop recording

Stop recording.

### `write movie-name? FPS codec quality timescale`

Write input to a disk file as a movie

Writes the sequence of incoming Jitter matrices to a disk file as a movie. The default is to write a `30` fps `prores4444` codec `max` quality file with a timescale of `600`. Note, quality is ignored when using the engine. See the `codec` attribute for list of possible codec values.

## Jitter Messages

### `clear`

### `exportattrs`

### `importattrs`

### `outputmatrix`

## Attributes

### adapt `(int, get/set)`

*Adapt*

Adapt output matrix dimensions

Adapt output matrix dimensions to matrix input. If dimension arguments provided, default = 0, otherwise default = 1.

### codec `(symbol, get/set)`

*Codec*

Set movie codec for recording

Set movie codec for recording (default = prores4444).

Values:
- `jpeg` — TEXT_HERE
- `h264` — TEXT_HERE
- `prores4444` — TEXT_HERE
- `prores422` — TEXT_HERE

### dstrect `(int, size 4, get/set)`

*Dest Rect*

The portion of the output matrix written to by the input frame

The portion of the output matrix written to by the input frame (default = 0 0 (matrix width) (matrix height)). The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the object's viewing area.

### engine `(symbol, get/set)`

*Engine*

Video engine backend.

Video engine backend. This argument can only be set in the max box. If not specified, it is determined by the Video Engine Max preference. As of this writing, possible values include `avf` (Mac only), and `qt`.

### fps `(float, get/set)`

*Frames Per Second*

Movie recording fps

Movie recording frames per second (default = 30).

### interp `(int, get/set)`

*Interp*

Interpolation flag

Interpolation flag (default = 0) When the flag is set, the incoming matrix is interpolated when scaling to display.

### planemap `(int, size 4, get/set)`

*Plane Map*

Plane mapping from input matrix to output movie

The plane mapping from input matrix to output movie (default = 0 1 2 3)

### preview `(int, get/set)`

*Preview*

Preview flag

Preview flag (default = 0 (off)). Enable to pass input matrices while recording.

### realtime `(int, get/set)`

*Real Time*

Realtime recording mode flag (default = 0 (off))

TEXT_HERE

### srcrect `(int, size 4, get/set)`

*Source Rect*

The portion of the input matrix used when copying an input matrix to the internal matrix

The portion of the input matrix used when copying an input matrix to the internal matrix. (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the viewing area of the input matrix.

### time `(int, get)`

*Time*

Current duration of media written to disk (QT units)

The current duration, in time units, of media written to disk (default = operation-specific) The `time` attribute only returns data during `write` operations.

### usedstrect `(int, get/set)`

*Use Dest Rect*

Destination rect flag

Destination rect flag (default = 0) When the flag is set, the `dstrect` attributes are used when copying an input matrix to the internal matrix.

### usesrcrect `(int, get/set)`

*Use Source Rect*

Source rect flag

Source rect flag (default = 0) When the flag is set, the `srcrect` attributes are used when copying an input matrix to the internal matrix.

## See Also

- [jit.qt.grab](jit.qt.grab.md)
- [jit.qt.movie](jit.qt.movie.md)
- [jit.vcr](jit.vcr.md)
