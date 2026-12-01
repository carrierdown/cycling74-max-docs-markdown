# jit.qt.record

**Module:** jit · **Category:** Jitter Generators

> Record a movie

The `jit.record` object take a sequence of Jitter matrices as input, saving the sequence to disk as a movie.

This document refers to the qt engine version of `jit.record`.

**Tags:** Jitter

## Inlets

- **0** (matrix): in
- **1** (matrix):

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `stop`

Stop recording

Stop recording.

## Attributes

### adapt `(int, get/set)`

Adapt output matrix dimensions

Adapt output matrix dimensions to matrix input. If dimension arguments provided, default = 0, otherwise default = 1.

### engine `(symbol, get/set)`

Video engine backend.

Video engine backend. This argument can only be set in the max box. If not specified, it is determined by the Video Engine Max preference. As of this writing, possible values include `avf` (Mac only), and `qt`.

### preview `(int, get/set)`

Preview flag

Preview flag (default = 0 (off)) Typically, the `jit.record` object passes input matrices directly to the outlet without any processing. Enabling `preview` during recording permits viewing of the compressed frames as they are recorded.

### dstrect `(int, size 4, get/set)`

The portion of the output matrix written to by the input frame

The portion of the output matrix written to by the input frame (default = 0 0 (matrix width) (matrix height)). The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the object's viewing area.

### interp `(int, get/set)`

Interpolation flag

Interpolation flag (default = 0) When the flag is set, the incoming matrix is interpolated when scaling to display.

### planemap `(int, size 4, get/set)`

Plane mapping from input matrix to output movie

The plane mapping from input matrix to output movie (default = 0 1 2 3)

### realtime `(int, get/set)`

Realtime recording mode flag (default = 0 (off))

### srcrect `(int, size 4, get/set)`

The portion of the input matrix used when copying an input matrix to the internal matrix

The portion of the input matrix used when copying an input matrix to the internal matrix. (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the viewing area of the input matrix.

### time `(int, get)`

Current duration of media written to disk (QT units)

The current duration, in time units, of media written to disk (default = operation-specific) The `time` attribute only returns data during `write` operations.

### usedstrect `(int, get/set)`

Destination rect flag

Destination rect flag (default = 0) When the flag is set, the `dstrect` attributes are used when copying an input matrix to the internal matrix.

### usesrcrect `(int, get/set)`

Source rect flag

Source rect flag (default = 0) When the flag is set, the `srcrect` attributes are used when copying an input matrix to the internal matrix.

### fps `(float, get/set)`

*Frames Per Second*

Frames Per Second

TEXT_HERE

### codec `(symbol, get/set)`

*Codec*

Codec

TEXT_HERE

Values:
- `jpeg` — TEXT_HERE
- `h264` — TEXT_HERE
- `prores4444` — TEXT_HERE
- `prores422` — TEXT_HERE

## See Also

- [jit.qt.movie](jit.qt.movie.md)
- [jit.qt.record](jit.qt.record.md)
- [jit.vcr](jit.vcr.md)
