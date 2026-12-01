# jit.gen

**Module:** jit · **Category:** Jitter Code Generation

> Generate new Jitter MOP objects

Generates new Jitter Matrix Operator (MOP) objects from [Gen](gen/_gen_overview) patcher and code expressions. The patcher and code describes how each cell of a `jit.matrix` will be processed by the `jit.gen` object.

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

### `compile`

Compile gen patcher

### `(mouse)`

Double-click to open gen patcher window

### `destroy`

Destroy the currently compiled kernel

TEXT_HERE

### `open`

Open the Gen patcher window

TEXT_HERE

### `param name values`

Set parameter values

### `wclose`

Close gen patcher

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

### dirty `(int, get)`

Dirty flag

Gen patcher needs to recompile

### gen `(symbol, get/set)`

*Gen*

Patcher name

Gen patcher name

### precision `(symbol, get/set)`

*Precision*

Kernel precision

Gen patcher kernel precision

Default: `auto`

Values:
- `auto` — Auto-choose precision
- `fixed` — Fixed point precision
- `float32` — Floating point precisions (32-bit)
- `float64` — Floating point precisions (64-bit)

### t `(symbol, get/set)`

Gen patcher title

TEXT_HERE

### title `(symbol, get/set)`

*Title*

Gen patcher title

TEXT_HERE

## See Also

- [gen/gen_common_operators](gen/gen_common_operators.md)
- [gen/gen_genexpr](gen/gen_genexpr.md)
- [gen/gen_jitter_operators](gen/gen_jitter_operators.md)
- [gen/gen_overview](gen/gen_overview.md)
- [jit.pix](jit.pix.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.op](jit.op.md)
- [jit.expr](jit.expr.md)
- [jit.matrix](jit.matrix.md)
- [gen~](gen~.md)
