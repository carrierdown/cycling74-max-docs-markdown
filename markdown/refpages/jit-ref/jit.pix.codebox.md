# jit.pix.codebox

**Module:** jit · **Category:** Jitter Code Generation

> Generate Jitter MOP pixel processing objects

Generates new Jitter Matrix Operator (MOP) objects from GenExpr code. The code describes how each cell of a `jit.matrix` will be processed.

**Tags:** Jitter

## Inlets

- **0**: in1

## Outlets

- **0**: out1
- **1**: out2

## Messages

### `anything`

Set parameter values in the Gen patcher

TEXT_HERE

### `(drag)`

Drag and drop a.genjit Gen patcher

TEXT_HERE

### `compile`

Compile the Gen patcher

TEXT_HERE

### `(mouse)`

Double-click to open gen patcher window

### `destroy`

Destroy the currently compiled Gen patcher

TEXT_HERE

### `open`

Open the Gen patcher window

### `param`

Set a parameter of the gen patcher.

### `wclose`

Close the Gen patcher window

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

### dirty `(int, get)`

Gen patcher dirty flag

TEXT_HERE

### gen `(symbol, get/set)`

The name of a.genjit gen patcher to load

TEXT_HERE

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
- [jit.gen.codebox](jit.gen.codebox.md)
- [jit.gl.pix.codebox](jit.gl.pix.codebox.md)
