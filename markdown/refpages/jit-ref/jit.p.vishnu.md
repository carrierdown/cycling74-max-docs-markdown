# jit.p.vishnu

**Module:** jit · **Category:** Jitter Particles

> Apply single force to particles

The `jit.p.vishnu` object takes a Jitter particle systems matrix as input, and applies a specific single force world model to it.

In order to do so, it interprets the matrix's planes in a particular way: if the incoming matrix is 5-plane, planes 2-4 are interpreted as 3-dimensional position data (x, y, z); if the incoming matrix is 8-plane, planes 2-4 are considered position data, and planes 5-7 as velocity data (in the 5-plane model, velocity is derived from an analysis of positional change). The world of the `jit.p.vishnu` object is fairly simple: particles, born in the `jit.p.shiva` object are animated by applying force to them. New particles (i.e., particles with identical values in both rows 0 and 1) are given an initial position with the `pos` attribute. Next they are assigned an initial velocity, through the `pitch`, `yaw` and `speed` attributes. Finally, each time the particle passes through the object, the velocity is altered by the world's `force`.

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

### force `(float, size 30, get/set)`

*Force*

World force per-plane

The world force per-plane (default = 0. -0.001 0.)

### mode `(int, get/set)`

*Mode*

Generation mode flag

Generation mode flag (default = 0 (use `pos` attribute)) When the flag is set, any pre-existing values in the matrix are used as initial positions. Otherwise, the `pos` attribute is used to generate an initial position for new particles.

### pitch `(float, get/set)`

*Pitch*

Initial angle of deviation from the horizontal plane

The initial angle of deviation from the horizontal plane (in radians) (default = 1.5708)

### pitch_var `(float, get/set)`

*Pitch Var*

The amount of variance in `pitch` attribute output values

The amount of variance in `pitch` attribute output values (default = 0.6981)

### pos `(float, size 30, get/set)`

*Pos*

Initial position, per-plane

The initial position, per-plane (default = 0. -0.5 -0.5)

### pos_var `(float, size 30, get/set)`

*Pos Var*

Amount of variance in `pos` attribute output values

The amount of variance in `pos` attribute output values (default = 0. 0. 0.)

### speed `(float, get/set)`

*Speed*

Initial speed

The initial speed (default = 0.05)

### speed_var `(float, get/set)`

*Speed Var*

Amount of variance in `speed` attribute output values

The amount of variance in `speed` attribute output values (default = 0.01)

### yaw `(float, get/set)`

*Yaw*

Initial angle of deviation from the vertical plane

The initial angle of deviation from the vertical plane (in radians) (default = 0.)

### yaw_var `(float, get/set)`

*Yaw Var*

Amount of variance in `yaw` attribute output values

The amount of variance in `yaw` attribute output values (default = 6.2832)

## See Also

- [jit.p.bounds](jit.p.bounds.md)
- [jit.p.shiva](jit.p.shiva.md)
