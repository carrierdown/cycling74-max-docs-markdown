# jit.poke~

**Module:** jit · **Category:** Jitter Audio

> Write an audio signal into a matrix

`jit.poke~` writes the value specified by the leftmost signal input into one plane of a matrix cell at the position specified by the `signal` inputs (following the leftmost input). The object arguments are *[matrix_name]* *[dim_inputcount]* *[plane]*.

**Tags:** Jitter, Jitter Audio

## Inlets

- **0** (signal): value
- **1** (signal): dim[0]
- **2** (signal): dim[1]

## Outlets

- **0**: dumpout

## Arguments

### matrix_name

Matrix name

The name of the matrix to access (default = none)

### dim_inputcount

Number of dimensions

The number of dimensions in the matrix (default = 2)

### plane

Plane for cell value to be replaced by leftmost input

The plane in a cell whose value is replaced by leftmost input (default = 0)

## Messages

### `signal`

Function depends on inlet

In left inlet: Signal values arriving in this inlet will be stored at the dimensional locations specified by the signal inputs to the remaining inlets of the `jit.poke~` object. The number of dimensional inlets will vary, depending on the value of the `[dim_inputcount]` argument. In other inlets: Signal values arriving in this inlet specify the dimensional location of the data to be stored for the plane specified. A signal inlet is provided for each dimension specified by the `[dim_inputcount]` attribute (i.e., `jit.poke~ bigcube 3` has 4 inlets -- one for input data, and one for each of the 3 dimensions of the matrix).

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### matrix_name `(symbol, get/set)`

*Matrix Name*

Matrix name

The name of the matrix to access (default = none)

### normalize `(int, get/set)`

*Normalize*

Normalized input coordinates flag

Normalized input coordinates flag (default = 0)

### plane `(int, get/set)`

*Plane*

Plane for cell value to be replaced by leftmost input

The plane in a cell whose value is replaced by leftmost input (default = 0)

## See Also

- [jit.peek~](jit.peek~.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
- [jit.buffer~](jit.buffer~.md)
