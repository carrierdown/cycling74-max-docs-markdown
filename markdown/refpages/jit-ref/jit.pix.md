# jit.pix

**Module:** jit · **Category:** Jitter Code Generation

> Generates Jitter mop pixel processing objects from a patcher.

The `jit.pix` object generates new Jitter mop objects from [Gen](gen/_gen_overview) patchers specifically for pixel processing. The patcher describes how each cell of a `jit.matrix` should be processed. `jit.pix` is exactly the same as `jit.gl.pix` except that all processing happens on the CPU as with standard Jitter mop objets. `jit.pix` always outputs a 4-plane matrix.

**Tags:** TEXT_HERE

## Inlets

- **0**:

## Outlets

- **0**:
- **1**:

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

TEXT_HERE

### `param`

Set a parameter of the gen patcher.

### `wclose`

Close the Gen patcher window

TEXT_HERE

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

Gen patcher dirty flag

TEXT_HERE

### gen `(symbol, get/set)`

*Gen*

The name of a.genjit gen patcher to load

TEXT_HERE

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
- [jit.gen](jit.gen.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.expr](jit.expr.md)
- [jit.matrix](jit.matrix.md)
- [gen~](gen~.md)
