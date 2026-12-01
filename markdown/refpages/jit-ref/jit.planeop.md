# jit.planeop

**Module:** jit · **Category:** Jitter Spatial

> Operator across planes

`jit.planeop` applies an operator to all the planar elements, converting multi-plane input to single-plane output.

**Tags:** Jitter

## Inlets

- **0** (matrix): in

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

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### op `(symbol, get/set)`

*Op*

Operator

The operator to be applied across the plane (default = avg). Supported Operators: `avg`= average `*`= multiplication (also `mult`) `+`= addition (also `add`) `min`= minimum `max`= maximum

Values:
- `avg` — TEXT_HERE
- `+` — TEXT_HERE
- `*` — TEXT_HERE
- `min` — TEXT_HERE
- `max` — TEXT_HERE

## See Also

- [jit.op](jit.op.md)
- [jit.dimop](jit.dimop.md)
- [jit.expr](jit.expr.md)
