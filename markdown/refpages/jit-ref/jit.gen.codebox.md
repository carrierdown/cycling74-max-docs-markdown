# jit.gen.codebox

**Module:** jit · **Category:** Jitter Code Generation

> Generate new Jitter MOP objects

Generates new Jitter Matrix Operator (MOP) objects from GenExpr code. The code describes how each cell of a `jit.matrix` will be processed.

**Tags:** Jitter

## Inlets

- **0**: in1

## Outlets

- **0**: out1
- **1**: dumpout

## Messages

### `anything`

Set parameter values in the Gen patcher

TEXT_HERE

### `(drag)`

Drag and drop a.genjit Gen patcher

TEXT_HERE

### `(mouse)`

Double-click to open gen patcher window

### `open`

Open the Gen patcher window

### `param name values`

Set parameter values

### `wclose`

Close gen patcher

### `compile`

Compile gen patcher

### `destroy`

Destroy the currently compiled kernel

TEXT_HERE

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the color for the object's background frame.

### linenumbers `(int, get/set)`

*Show Line Numbers*

Show Line Numbers

Show lefthand column containing line numbers for non empty lines.

Default: `1`

### linenumberwidth `(int32, get/set)`

*Line Number Width*

Line Number Width

Set the width of lefthand line number column in pixels.

Default: `20`

### margin `(int32, get/set)`

*Side Margin*

Side Margin

Set the width of the left and righthand margin in pixels

Default: `4`

### style `(symbol, get/set)`

*Style*

Style

TEXT_HERE

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

The default textcolor (typically overridden by syntax coloring)

### gen `(symbol, get/set)`

Patcher name

Gen patcher name

### dirty `(int, get)`

Dirty flag

Gen patcher needs to recompile

### precision `(symbol, get/set)`

Kernel precision

Gen patcher kernel precision

Values:
- `auto` — Auto-choose precision
- `fixed` — Fixed point precision
- `float32` — Floating point precisions (32-bit)
- `float64` — Floating point precisions (64-bit)

### t `(symbol, get/set)`

Gen patcher title

TEXT_HERE

### title `(symbol, get/set)`

Gen patcher title

TEXT_HERE

## See Also

- [jit.gen](jit.gen.md)
- [jit.pix](jit.pix.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.pix.codebox](jit.pix.codebox.md)
- [jit.gl.pix.codebox](jit.gl.pix.codebox.md)
