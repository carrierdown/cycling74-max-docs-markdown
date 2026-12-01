# jit.str.tosymbol

**Module:** jit · **Category:** Jitter Strings

> Convert Jitter string matrix to Max symbol

Use the `jit.str.tosymbol` object to convert a string matrix into a Max symbol.

A word on Jitter strings: In Jitter, any 1 plane char matrix may be manipulated as a string. String matrices may have one or two dimensions. If 1-dimensional, the string is considered terminated at the first 0 (like in C). If 2-dimensional, the string may be considered a multi-line string, with the first 0 encountered on each row treated as a carriage return. The jit.textfile and jit.str.op objects will accept and output 2D matrices. jit.str.fromsymbol only outputs 1D matrices and jit.str.tosymbol only accepts 1D matrices (or the first row of a 2D matrix).

**Tags:** Jitter, Jitter Strings

## Inlets

- **0** (matrix): in

## Outlets

- **0** (symbol): out
- **1** (symbol): dumpout

## Jitter Messages

### `bang`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### outsym `(symbol, get/set)`

*Output Symbol*

The current symbol

TEXT_HERE

## See Also

- [jit.str.fromsymbol](jit.str.fromsymbol.md)
- [jit.str.op](jit.str.op.md)
- [jit.str.regexp](jit.str.regexp.md)
- [jit.textfile](jit.textfile.md)
- [tosymbol](tosymbol.md)
