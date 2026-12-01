# jit.desktop

**Module:** jit · **Category:** Jitter Devices, Jitter Generators

> Copy the display into a matrix

Grabs the contents of the computer display, taking a screen shot of whatever lies at the specified screen coordinates and placing that data into a Jitter matrix.

**Tags:** Jitter, Jitter Devices, Jitter Generators

## Inlets

- **0**:

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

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

## Attributes

### rect `(int, size 4, get/set)`

*Desktop Rectangle*

Display coordinates

Coordinates of the computer display to copy into a Jitter matrix. The display area is specified by four ints corresponding to the x and y pixel offsets from the upper left of the computer screen followed by the the x and y values offset from the upper left of the computer screen of the bottom right corner of the matrix (default = 0 0 320 240).

## See Also

- [jit.displays](jit.displays.md)
