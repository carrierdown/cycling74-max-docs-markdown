# jit.graph

**Module:** jit · **Category:** Jitter Generators

> Perform floating-point data visualization

Renders floating point data as a two-dimensional plot.

**Tags:** Jitter, Jitter Generators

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

### brgb `(int, size 3, get/set)`

*Background Color*

Background color

Three chars represent the red, green and blue values of the background color to render

### clearit `(int, get/set)`

*Clear Background*

Clear non-zero cells

If non-zero the cells of the matrix will be cleared to the brgb color before rendering.

### frgb `(int, size 4, get/set)`

*Foreground Color*

Foreground color

Four chars represent the alpha, red, green and blue values of the color to render

### height `(int, get/set)`

*Height*

Output matrix height

The height of the output matrix (default=240)

### mode `(int, get/set)`

*Drawing Mode*

Render mode

Five different modes are possible: mode 0 renders points, mode 1 renders lines, mode 2 renders area between the float value and the horizontal axis at 0.0, and mode 3 renders the area in a bipolar way (reflected in the horizontal axis). Unlike the other modes, which all expect one-dimensional matrices, mode 4 expects a two dimensional matrix, with one row of upper and one row of lower values, which it then renders as vertical bars, coloring the space between the lower and upper values.

Values:
- `Points` — TEXT_HERE
- `Lines` — TEXT_HERE
- `Area` — TEXT_HERE
- `Bi-Polar Area` — TEXT_HERE
- `Bar` — TEXT_HERE

### rangehi `(float, get/set)`

*Range High*

Range top value

The floating point value to map to the top of the graph (default=1.0)

### rangelo `(float, get/set)`

*Range Low*

Range bottom value

The floating point value to map to the bottom of the graph (default=-1.0)

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.buffer~](jit.buffer~.md)
- [jit.catch~](jit.catch~.md)
- [jit.peek~](jit.peek~.md)
- [jit.poke~](jit.poke~.md)
- [jit.release~](jit.release~.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
