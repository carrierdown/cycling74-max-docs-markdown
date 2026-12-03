# jit.vcr

**Module:** jit · **Category:** Jitter

> Record a movie with MSP audio

Use the `jit.vcr` object combine a sequence of Jitter matrices and MSP audio and save the sequence to disk as a synchronized movie. The two left inlets accept MSP audio signals (if only 1 inlet is used, the movie's audio will be monophonic). The right inlet accepts a Jitter matrix.

**Tags:** Jitter, Jitter QuickTime

## Inlets

- **0**: MSP audio in 1
- **1**: MSP audio in 2
- **2** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `signal`

The `jit.vcr` records incoming MSP signals as audio in its output file.

### `stop`

Stop recording

Stop recording.

### `write movie-name? codec`

Writes the sequence of incoming Jitter matrices to a disk file as a movie. See the `codec` attribute for supported codecs.

## Jitter Messages

### `clear`

### `exportattrs`

### `importattrs`

### `jit_matrix`

## Attributes

### adapt `(int, get/set)`

*Adapt*

Adapt output matrix dimensions

Adapt output matrix dimensions to matrix input. If dimension arguments provided, default = 0, otherwise default = 1.

### codec `(symbol, get/set)`

*Codec*

Set movie codec for recording

Set movie codec for recording. The possible values depend on the enabled [video engine](jitter/video_engine).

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

Video engine backend. This argument can only be set in the max box. If not specified, it is determined by the [Video Engine](jitter/video_engine) Max preference.

### fps `(int, get/set)`

TEXT_HERE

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

Preview flag (default = 0 (off)) Typically, the `jit.vcr` object passes input matrices directly to the outlet without any processing. Enabling `preview` during recording permits viewing of the compressed frames as they are recorded.

### srcrect `(int, size 4, get/set)`

*Source Rect*

The portion of the input matrix used when copying an input matrix to the internal matrix

The portion of the input matrix used when copying an input matrix to the internal matrix. (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the viewing area of the input matrix.

### time `(int, get)`

*Time*

Current duration of media written to disk in units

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

- [jit.movie](jit.movie.md)
- [jit.movie~](jit.movie~.md)
- [jit.record](jit.record.md)
- [jit.grab](jit.grab.md)
