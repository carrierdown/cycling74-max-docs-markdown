# jit.matrixset

**Module:** jit · **Category:** Jitter Data

> A set of matrices for storage/resequencing

The `jit.matrixset` object keeps a set of internal matrices which may be written to or read from. This may be useful for data storage and/or matrix resequencing.

**Tags:** Jitter, Jitter Data

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send a matrix out the left outlet.

Sends a matrix out the left outlet.

### `clear`

Set all values to zero

Sets all values to zero.

### `exportmovie filename? FPS codec`

Export a matrix as a movie

Exports a matrix as a movie. The `exportmovie` message takes an optional argument to specify a file name. If no filename is specified, a file dialog will open to let you choose a file. The default *FPS* is 30. frames per second The default *codec* is `h264`. For a list of supported codecs check the `jit.record` `codec` attribute.

### `importmovie filename? time-offset index-ffset number-of-frames`

Import a movie

Imports a movie into the matrix set. If no filename is specified, a file dialog will open to let you choose a file. The *time-offset* and *index-offset* arguments may be used to set a time and index offset for the movie being imported (the default is 0 for both arguments). The *number-of-frames* argument specifies the number of frames to import (the default is set to the value specified by the *matrixcount* attribute). Note that the importmovie message will not resize the jit.matrixset.

### `read filename?`

Read Jitter binary data files (.jxf)

Reads Jitter binary data files (.jxf) into a matrix set. If no filename is specified, a file dialog will open to let you choose a file.

### `write filename?`

Write matrix set as a Jitter binary data file (.jxf)

Writes matrix set as a Jitter binary data file (.jxf). If no filename is specified, a file dialog will open to let you choose a file.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### dim `(int, size 32, get/set)`

*Dimensions*

Matrix dimensions

The dimensions of matrix data (default = 1 1)

### dstdimend `(int, size 32, get/set)`

*Destination Dimension End*

Destination dimension end position

The destination dimension end position (default = all `dim` values minus 1)

### dstdimstart `(int, size 32, get/set)`

*Destination Dimension Start*

Destination dimension start position

The source dimension start position (default = all 0)

### index `(int, get/set)`

*Index*

Matrix to be written to

The which of the matrices an incoming matrix will be written to (default = 0)

### interp `(int, get/set)`

*Interpolate*

Interpolation flag

Interpolation flag (default = 0) When the flag is set, an input matrix is interpolated when copied to internal matrices.

### matrixcount `(int, get/set)`

*Matrix Count*

Number of matrices in the matrix set

The number of matrices in the matrix set (default = 1)

### planecount `(int, get/set)`

*Plane Count*

Number of planes in matrix data

The number of planes in matrix data (default = 4)

### planemap `(int, size 32, get/set)`

*Plane Map*

Plane mapping

Maps input planes to output planes (default = 0 1 2 3...)

### thru `(int, get/set)`

*Thru*

Thru mode flag

Thru mode flag (default = 1) When the flag is set, a matrix is output when another one is received.

### type `(symbol, get/set)`

*type*

Matrix data type

The type of matrix data (default = `char`)

Values:
- `char` — TEXT_HERE
- `long` — TEXT_HERE
- `float32` — TEXT_HERE
- `float64` — TEXT_HERE

### srcdimend `(int, size 32, get/set)`

*Source Dimension End*

Source dimension end position

The source dimension end position (default = all `dim` values minus 1)

### srcdimstart `(int, size 32, get/set)`

*Source Dimension Start*

Source dimension start position

The source dimension start position (default = all 0)

### usedstdim `(int, get/set)`

*Use Destination Dimensions*

Destdim use flag

Destdim use flag (default = 0) When the flag is set, the destination dimension's attributes are used when copying an input matrix to an internal matrix.

### usesrcdim `(int, get/set)`

*Use Source Dimensions*

Srcdim use flag

Srcdim use flag (default = 0) When the flag is set, the source dimension's attributes are used when copying an input matrix to an internal matrix.

## See Also

- [jit.matrix](jit.matrix.md)
