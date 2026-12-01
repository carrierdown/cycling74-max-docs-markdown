# jit.wake

**Module:** jit · **Category:** Jitter Blur/Sharpen, Jitter Special FX

> Feedback with convolution stage

Use the `jit.wake` object to perform video feedback with a convolution stage.

The feedback, feed forward, gain, and convolution kernel values down, left, right, and up) for red, green, and blue planes are all separately controllable. Additional controls for feedback, feed forward, and gain for all colors considered together, as well as convolution kernel value control for all colors (upper, lower, left, and right).

**Tags:** Jitter, Jitter Blur/Sharpen, Jitter Special FX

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

### bdownbleed `(float, get/set)`

*Blue down Convolution Value*

Lower convolution kernel value for the blue plane

The lower convolution kernel value for the blue plane (default = 0.)

### bfb `(float, get/set)`

*Blue Feedback*

Feedback level for blue plane values

The feedback level for blue plane values (default = 0.)

### bff `(float, get/set)`

*Blue Feed Forward*

Feed forward level for blue plane values

The feed forward level for blue plane values (default = 1.)

### bgain `(float, get/set)`

*Blue Gain*

Gain level for blue plane values

The gain level for blue plane values (default = 1.)

### bleed `(float, get/set)`

*Bleed*

All upper, lower, left, and right convolution kernel values

The all upper, lower, left, and right convolution kernel values

### bleftbleed `(float, get/set)`

*Blue Left Convolution Value*

Blue left convolution kernel value

The blue left convolution kernel value (default = 0.)

### brightbleed `(float, get/set)`

*Blue Right Convolution Value*

Blue right convolution kernel value

The blue right convolution kernel value (default = 0.)

### bupbleed `(float, get/set)`

*Blue Up Convolution Value*

Blue upper convolution kernel value

The blue upper convolution kernel value (default = 0.)

### fb `(float, get/set)`

*Feedback*

Feedback level for all plane values

The feedback level for all plane values (default = 0.)

### ff `(float, get/set)`

*Feed Forward*

Feed forward level for all plane values

The feed forward level for all plane values (default = 1.)

### gain `(float, get/set)`

*Gain*

Gain level for all colors

The gain level for all colors (default = 1.)

### gdownbleed `(float, get/set)`

*Green Down Convolution Value*

Lower convolution kernel value for the green plane

The lower convolution kernel value for the green plane (default = 0.)

### gfb `(float, get/set)`

*Green Feedback*

Feedback level for green plane values

The feedback level for green plane values (default = 0.)

### gff `(float, get/set)`

*Green Feed Forward*

Feed forward level for green plane values

The feed forward level for green plane values (default = 1.)

### ggain `(float, get/set)`

*Green Gain*

Gain level for green plane values

The gain level for green plane values (default = 1.)

### gleftbleed `(float, get/set)`

*Green Left Convolution Value*

Left convolution kernel value for the green plane

The left convolution kernel value for the green plane (default = 0.)

### grightbleed `(float, get/set)`

*Green Right Convolution Value*

Right convolution kernel value for the green plane

The right convolution kernel value for the green plane (default = 0.)

### gupbleed `(float, get/set)`

*Green Up Convolution Value*

Upper convolution kernel value for the green plane

The upper convolution kernel value for the green plane (default = 0.)

### normalize `(int, get/set)`

*Normalize*

Normalization flag (default = 0)

### rdownbleed `(float, get/set)`

*Red Down Convolution Value*

Lower convolution kernel value for the red plane

The lower convolution kernel value for the red plane (default = 0.)

### rfb `(float, get/set)`

*Red Feedback*

Feedback level for red plane values

The feedback level for red plane values (default = 0.)

### rff `(float, get/set)`

*Red Feed Forward*

Feed forward level for red plane values

The feed forward level for red plane values (default = 1.)

### rgain `(float, get/set)`

*Red Gain*

Gain level for red plane values

The gain level for red plane values (default = 1.)

### rleftbleed `(float, get/set)`

*Red Left Convolution Value*

Left convolution kernel value for the red plane

The left convolution kernel value for the red plane (default = 0.)

### rrightbleed `(float, get/set)`

*Red Right Convolution Value*

Right convolution kernel value for the red plane

The right convolution kernel value for the red plane (default = 0.)

### rupbleed `(float, get/set)`

*Red Up Convolution Value*

Upper convolution kernel value for the red plane

The upper convolution kernel value for the red plane (default = 0.)

## See Also

- [jit.convolve](jit.convolve.md)
- [jit.glop](jit.glop.md)
- [jit.op](jit.op.md)
