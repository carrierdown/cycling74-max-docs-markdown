# jit.str.fromsymbol

**Module:** jit · **Category:** Jitter Strings

> Convert Max symbol to Jitter string matrix

Use the `jit.str.tosymbol` object to convert Max symbols into string matrices. An optional argument can be used to specify the length of the 1-dim matrix.

A word on Jitter strings: In Jitter, any 1 plane char matrix may be manipulated as a string. String matrices may have one or two dimensions. If 1-dimensional, the string is considered terminated at the first 0 (like in C). If 2-dimensional, the string may be considered a multi-line string, with the first 0 encountered on each row treated as a carriage return. The jit.textfile and jit.str.op objects will accept and output 2D matrices. jit.str.fromsymbol only outputs 1D matrices and jit.str.tosymbol only accepts 1D matrices (or the first row of a 2D matrix).

**Tags:** Jitter, Jitter Strings

## Inlets

- **0** (anything): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `int`

Convert and output float input as a string matrix

Any int sent to the `jit.str.fromsymbol` object is converted to a string matrix and sent out the left outlet.

### `float`

Convert and output float input as a string matrix

Any float sent to the `jit.str.fromsymbol` object is converted to a string matrix and sent out the left outlet.

### `list`

Convert and output list input as a string matrix

Any list sent to the `jit.str.fromsymbol` object is converted to a string matrix and sent out the left outlet.

### `anything`

Convert and output symbol input as a string matrix

Any symbol input to the `jit.str.fromsymbol` object is converted to a string matrix and sent out the left outlet.

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `outputmatrix`

### `summary`

## See Also

- [jit.str.op](jit.str.op.md)
- [jit.str.tosymbol](jit.str.tosymbol.md)
- [jit.str.regexp](jit.str.regexp.md)
- [jit.textfile](jit.textfile.md)
