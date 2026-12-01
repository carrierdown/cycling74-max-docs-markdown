# jit.peek~

**Module:** jit · **Category:** Jitter Audio

> Read matrix data as an audio signal

`jit.peek~` reads the value of one plane of a matrix cell at the position specified by the `signal` inputs. This value is output as a `signal`. The object arguments are *[matrix_name]* *[dim_inputcount]* *[plane]*.

**Tags:** Jitter, Jitter Audio

## Inlets

- **0** (signal): dim[0]
- **1** (signal): dim[1]

## Outlets

- **0** (signal): value
- **1** (signal): dumpout

## Arguments

### matrix_name

Matrix to read from

The named matrix to access (default = none)

### dim_inputcount

Number of dimensions

The number of dimensions in the matrix (default = 2)

### plane

Plane to read from

The plane in a cell whose value is output (default = 0)

## Messages

### `signal`

Set the dimensional location of the data to be read

All inlets: Signal values arriving in these inlets specify the dimensional location of the data to be stored for the plane specified. A signal inlet is provided for each dimension specified by the `dim_inputcount` argument (i.e., `jit.peek~ bigcube 3` has 3 inlets -- one for each of the 3 dimensions of the matrix).

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### interp `(int, get/set)`

*Interp*

Interpolation flag

Interpolation flag (default = 0)

### matrix_name `(symbol, get/set)`

*Matrix Name*

Named matrix to access

The named matrix to access (default = none)

### normalize `(int, get/set)`

*Normalize*

Normalizated input coordinates flag

Normalizated input coordinates flag (default = 0)

### plane `(int, get/set)`

*Plane*

Plane to read from

The plane in a cell whose value is output (default = 0)

## See Also

- [jit.poke~](jit.poke~.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
- [jit.buffer~](jit.buffer~.md)
