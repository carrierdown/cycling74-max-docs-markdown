# jit.plot

**Module:** jit · **Category:** Jitter Generators

> (x,y) plotting of a two-plane matrix

Use `jit.plot` to render a cartesian plot of a two-plane matrix.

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

*Background RGB*

Background color

Three chars represent the red, green and blue values of the background color to render

### clearit `(int, get/set)`

*Clear It*

Clear cells before render enable

If non-zero the cells of the matrix will be cleared to the brgb color before rendering.

### frgb `(int, size 4, get/set)`

*Foreground RGB*

Render color

Four chars represent the alpha, red, green and blue values of the color to render

### height `(int, get/set)`

*Height*

Output matrix height

The height of the output matrix (default=240)

### width `(int, get/set)`

*Width*

Output matrix width

The width of the output matrix (default=240)

### xmax `(float, get/set)`

*X Maximum*

Maximum X value for graphing range

The floating point value to map to the right of the graph (default=1.0)

### xmin `(float, get/set)`

*X Minimum*

Minimum X value for graphing range

The floating point value to map to the left of the graph (default=-1.0)

### ymax `(float, get/set)`

*Y Maximum*

Maximum Y value for graphing range

The floating point value to map to the top of the graph (default=1.0)

### ymin `(float, get/set)`

*Y Minimum*

Minimum Y value for graphing range

The floating point value to map to the left of the graph (default=-1.0)

## See Also

- [jit.buffer~](jit.buffer~.md)
- [jit.graph](jit.graph.md)
- [jit.peek~](jit.peek~.md)
- [jit.poke~](jit.poke~.md)
- [jit.release~](jit.release~.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
