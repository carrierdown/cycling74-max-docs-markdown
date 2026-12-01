# jit.gl.bfg

> Procedural basis function texture generator

Generates OpenGL texture output from a library of procedural basis functions. The functions are processed on the graphics card as OpenGL GLSL shaders. The three categories of functions include noise, fractal and distorted.

**Tags:** TEXT_HERE

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: texture output 0
- **1**: dumpout

## Messages

### `full_source_code`

Open an editor window containing the generated JXS shader code based on object state.

TEXT_HERE

### `getparamdefault name`

Report shader parameter's default value

TEXT_HERE

### `getparamdescription name`

Get a parameter description

TEXT_HERE

### `getparamlist`

Report shader parameter names

TEXT_HERE

### `getparamtype name`

Report shader parameter's type

TEXT_HERE

### `getparamval name`

Report shader parameter's value

TEXT_HERE

### `param name message values?`

Set a shader parameter value

TEXT_HERE

### `sendinput index? message values?`

Sends an input texture a message

Sends an input `jit.gl.texture` object a message.

### `sendoutput message values?`

Sends the output textures a message

Sends the output `jit.gl.texture` object a message.

### `sendshader message values?`

Sends the internal shader a message

Sends the internal `jit.gl.shader` object a message

## Jitter Messages

### `bang`

### `draw`

### `drawimmediate`

### `drawraw`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_gl_texture`

### `jit_matrix`

### `summary`

## Attributes

### activeinput `(int, get/set)`

*Active Input*

Active Input

TEXT_HERE

### adapt `(int, get/set)`

*Adapt To Input*

Enable adapt to input

Enable adapt to input (default = 1). When enabled the texture output dimensions will match the input dimensions.

Default: `1`

### basis `(symbol, get/set)`

*Basis*

Basis function name

The name of the basis function to use for the evaluation. (default = noise.perlin)

Values:
- `noise.perlin` — Classic Perlin noise, periodic variant
- `noise.simplex` — Simplex weighted pseudo-random values
- `noise.cell` — Coherent blocky noise
- `noise.checker` — Periodic checker squares
- `fractal.multi.rigid` — Multiplicative fractal with sharp ridges
- `fractal.multi.hybrid` — A hybrid additive and multiplicative fractal
- `fractal.fbm` — Fractal Brownian motion
- `fractal.multi` — Multiplicative fractal with varying simularity across scales
- `fractal.hetero` — Heterogenous multiplicative fractal
- `noise.voronoi` — Distance weighted pseudo-random feature points
- `noise.voronoi.crackle` — Variation of Voronoi
- `noise.voronoi.smooth` — Variation of Voronoi with distance filtering
- `noise.voronoise` — Generalized Voronoi and Noise
- `noise.voronoi.id` — Voronoi variation with cells colorized by ID
- `distorted` — Domain distorted combinational noise
- `distorted.2axis` — Distortion along 2 axes
- `input.distorted` — Distortion of input texture
- `input.distorted.2axis` — Distortion of input texture along 2 axes

### basis.inner `(symbol, get/set)`

*Inner Basis*

Inner Basis function for distorted functions

Set the innter basis function when `basis` is a distorted type function (default = noise.perlin).

Values:
- `noise.perlin` — TEXT_HERE
- `noise.simplex` — TEXT_HERE
- `noise.cell` — TEXT_HERE
- `noise.checker` — TEXT_HERE
- `fractal.multi.rigid` — TEXT_HERE
- `fractal.multi.hybrid` — TEXT_HERE
- `fractal.fbm` — TEXT_HERE
- `fractal.multi` — TEXT_HERE
- `fractal.hetero` — TEXT_HERE
- `noise.voronoi` — TEXT_HERE
- `noise.voronoi.crackle` — TEXT_HERE
- `noise.voronoi.smooth` — TEXT_HERE
- `noise.voronoise` — TEXT_HERE
- `noise.voronoi.id` — TEXT_HERE

### basis.outer `(symbol, get/set)`

*Outer Basis*

Outer Basis function for distorted functions

Set the outer basis function when `basis` is a distorted type function (default = noise.simplex).

Values:
- `noise.perlin` — TEXT_HERE
- `noise.simplex` — TEXT_HERE
- `noise.cell` — TEXT_HERE
- `noise.checker` — TEXT_HERE
- `fractal.multi.rigid` — TEXT_HERE
- `fractal.multi.hybrid` — TEXT_HERE
- `fractal.fbm` — TEXT_HERE
- `fractal.multi` — TEXT_HERE
- `fractal.hetero` — TEXT_HERE
- `noise.voronoi` — TEXT_HERE
- `noise.voronoi.crackle` — TEXT_HERE
- `noise.voronoi.smooth` — TEXT_HERE
- `noise.voronoise` — TEXT_HERE
- `noise.voronoi.id` — TEXT_HERE

### colorize `(int, get/set)`

*Colorize*

Colorize the output texture

Colorize the output texture using a cosine function (default = 0). See the `palette` attribute for making adjustments to the colorization.

### colormode `(symbol, get/set)`

*Texture Colormode*

Colormode

TEXT_HERE

Values:
- `argb` — TEXT_HERE
- `uyvy` — TEXT_HERE

### dim `(int, size 2, get/set)`

*Texture Dim*

Texture output dimensions

The texture output dimensions when `adapt` is disabled (default = 256 256)

### dimscale `(float, size 2, get/set)`

*Dim Scale Factor*

Output dimension scaling factor

The output dimension scaling factor of the output (default = 1 1). Useful for upsampling or downsampling texture output. output.dim = input.dim*dimscale

### distortion `(float, get/set)`

*Distortion*

Adjust the amount of distortion

Adjust the amount of distortion for distorted type functions (default = 1).

### file `(atom, get/set)`

File

TEXT_HERE

### filter `(symbol, get/set)`

*Filter Mode*

Filter Mode

TEXT_HERE

Values:
- `none` — TEXT_HERE
- `nearest` — TEXT_HERE
- `linear` — TEXT_HERE

### fractal_params `(float, size 4, get/set)`

*Fractal Parameters*

Fractal Parameters

Adjust parameters of fractal type functions. The parameters correspond to h, lacunarity, offset, and gain. Not all fracal functions respond to all parameters. Unused paramters are set to 0. fractal.multi.rigid uses h, lacunarity, offset, gain fractal.multi, fractal.hetero and fractal.multi.hybrid uses h, lacunarity, offset fractal.fbm uses h, lacunarity

### inputs `(int, get/set)`

*Inputs*

Inputs

TEXT_HERE

### offset `(float, size 2, get/set)`

*Offset*

Dimensional offsets

The dimensional offsets to use for generating the spatial grid coordinates (default = 0 0).

### out_name `(symbol, size 32, get)`

Output texture name

TEXT_HERE

### outputs `(int, get/set)`

*Outputs*

Outputs

TEXT_HERE

### palette `(float, size 3, get/set)`

*Palette Values*

Palette colorization values

Adjust the colorization effect when `colorize` is enabled (default = 0 1 2).

### rect `(float, size 4, get/set)`

*Rectangle Bounds*

Slab geometry rectangle

Slab geometry rectangle (default = 0 0 1 1). The four values represent normalized coordinates for the left, bottom, right and top sides of the geometry rectangle. To flip the image horizontally use *rect 1 0 0 1* or to flip vertically use *rect 0 1 1 0*.

### rectangle `(int, get/set)`

*Rectangle*

Enable texture rectangle mode (default = 1)

Enable texture rectangle mode on internal texture objects(default = 1). When enabled the internal GL texture is treated as a rectangular texture, and must be referenced using sampler2DRect and sampled using texture2DRect when sampled from a GLSL shader. When disabled the texture dimensions are upsampled to the nearest power of two value, and must be referenced and sampled using sampler2D and texture2D. Certain texture attributes and GLSL effects require rectangle mode disabled.

### scale `(float, size 2, get/set)`

*Scale*

Dimensional scale factors

The dimensional scale factors to use for generating the spatial grid coordinates (default = 1 1).

### time `(float, get/set)`

*Time*

Time animation parameter

### type `(symbol, get/set)`

*Texture Type*

Output texture data type

The output texture data type (default = auto). When type is `auto` the type is set by the input texture or matrix type.

Values:
- `auto` — Adapt to input data type
- `char` — 8bit unsigned byte
- `long` — 32bit integer
- `half` — 16bit float
- `float` — 32bit float
- `float16` — 16bit float
- `float32` — 32bit float

### voronoi_crackle `(float, size 3, get/set)`

*Voronoi Crackle Values*

Voronoi Crackle Values

Voronoi crackle effect values (default = 8.0 2.0 0.5). Only used when `basis` is *noise.voronoi.crackle*

### voronoi_jitter `(float, get/set)`

*Voronoi Jitter*

Voronoi jitter amount

Voronoi jitter amount (default = 1). Only used when `basis` is a *noise.voronoi* type function.

### voronoi_shade `(float, get/set)`

*Voronoi Shade*

Voronoi shade amount

Simulate cell shading effect when `basis` is *noise.voronoi.id* (default = 0.5).

### voronoi_smooth `(float, get/set)`

*Voronoi Smooth*

Voronoi smooth amount

Adjust the smoothing factor when `basis` is *noise.voronoi.smooth* (default = 64).

### voronoise_amt `(float, get/set)`

*Voronoise Amount*

Voronoise mix value

Adjust the mix between the Voronoi and noise functions when `basis` is *noise.voronoise* (default = 0).

### zoom `(float, get/set)`

*Zoom*

Dimensional zoom factor

Adjust both the `scale` and `offset` values to simulate zooming in and out of the function center (default = 1).

## See Also

- [jit.bfg](jit.bfg.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.texture](jit.gl.texture.md)
