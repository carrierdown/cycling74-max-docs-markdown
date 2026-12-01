# jit.p.bounds

**Module:** jit · **Category:** Jitter Particles

> Limit particles to a region of space

The `jit.p.bounds` object creates limits in a particle system. Limits may be applied to any of the qualities of the system (with the exception of the reserved life and ID qualities).

**Tags:** Jitter, Jitter Particles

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

### bounds_hi `(float, size 30, get/set)`

*Bounds High*

Upper limit value

The upper limit value, per plane, starting at plane 2 (planes 0 and 1 are reserved) (default = 1.) A symbol may be used to indicate that the bound is disabled.

### bounds_lo `(float, size 30, get/set)`

*Bounds Low*

Upper limit value

The lower limit, per plane, starting at plane 2 (default = -1.) A symbol may be used to indicate that the bound is disabled.

### mode `(int, get/set)`

*Mode*

Boundary handling mode

Boundary handling mode (default = 0 (bounce)) 0 = bounce: Values are reflected back in the direction from which they came 1 = kill: Particle `life` is immediately set to 0 2 = wrap: Values reaching a bound value wrap to the other bound value 3 = clip: Values reaching a bound value stay at that value)

### squish `(float, size 30, get/set)`

*Squish*

Amount of "bounciness" of the bound

The amount of "bounciness" of the bound (default = 1.)

### squish_var `(float, size 30, get/set)`

*Squish Var*

Per-collision variance calculated for `squish` response

The amount of per-collision variance calculated for `squish` response (default = 0.)

## See Also

- [jit.p.shiva](jit.p.shiva.md)
- [jit.p.vishnu](jit.p.vishnu.md)
