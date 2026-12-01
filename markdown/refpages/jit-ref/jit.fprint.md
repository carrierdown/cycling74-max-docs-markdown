# jit.fprint

**Module:** jit · **Category:** Jitter Utilities

> Read/write a matrix as a text file

Imports or exports a single matrix from or to a text file.

**Tags:** Jitter, Jitter Utilities

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `read filename?`

Read a matrix from a text file

Open and read a single matrix from a text file. The optional argument specifies the filename. The `jit.fprint` object expects text files to be formatted in the same fashion in which it writes them. Attempting to read unformatted text files will likely return an error.

### `write filename?`

Write a matrix to a text file

Create a new text file for writing. The optional argument specifies a filename. The text file is not written until a matrix is received by the `jit.fprint` object. After a write attempt, the message `write` followed by two `int` arguments will be sent from the object's right outlet. The first int indicates the success (1) or failure (0) of the write operation, and the second int indicates the number of bytes written to the file (if any).

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### default_dir `(symbol, get/set)`

Default directory

Equivalent to `defaultdir`.

### defaultdir `(symbol, get/set)`

Default directory

The default directory for writing files (default = default path)

### coldelim `(symbol, get/set)`

*Column Delimiter*

Column delimiter

The column delimiter (default = tab)

### planedelim `(symbol, get/set)`

*Plane Delimiter*

Matrix plane delimiter

The matrix plane delimiter (default = space)

### precision `(int, get/set)`

*Precision (Decimal Places)*

Floating-point precision

The number of characters of floating-point precision (default = 6)

### rowdelim `(symbol, get/set)`

*Row Delimiter*

Row delimiter

The row delimiter (default = carriage return)

### writemode `(int, get/set)`

*Write Mode*

Data write mode

Data write mode (default = 0 (integer)) 0 = integers used when writing matrix values 1 = floats used when writing matrix values

Values:
- `Integer` — TEXT_HERE
- `Floating-Point` — TEXT_HERE

## See Also

- [jit.print](jit.print.md)
- [jit.textfile](jit.textfile.md)
