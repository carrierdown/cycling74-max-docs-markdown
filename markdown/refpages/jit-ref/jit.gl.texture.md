# jit.gl.texture

**Module:** jit · **Category:** Jitter OpenGL

> Create OpenGL textures

Creates OpenGL textures - buffers of image data used in drawing 3D geometry. `jit.gl.texture` is similar to `jit.matrix` except that textures reside on the graphics card.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: matrix output if enabled
- **1**: dumpout

## Messages

### `(drag)`

Load a compatible media file

Drag and drop a compatible media file onto the object to load it.

### `begin_capture`

Start texture capture

### `bind`

Bind the texture

### `end_capture`

End texture capture

### `read filename`

Load image into texture

TEXT_HERE

### `subtex_matrix`

Submit a matrix as a subtexture

Submit a matrix as a subtexture. See the subtex.3d example patch for a demonstration.

### `tomatrix name`

Update the named `jit.matrix` with the texture

TEXT_HERE

### `unbind`

Unbind the texture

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

### adapt `(int, get/set)`

*Adapt*

Enable adapt to input

Enable adapt to input (default = 1). When enabled the texture output dimensions will match the input dimensions.

### anisotropy `(int, get/set)`

*Anisotropy*

Anisotropic filter width

Anisotropic filter width (default = 0). Anisotropic filtering is an advanced filtering technique that takes multiple samples and blends the results together. Using anisotropy requires `rectangle` mode disabled.

### autoclear `(int, get/set)`

*Autoclear On Capture*

Auto-clear texture during capture

TEXT_HERE

### autoscale `(int, get/set)`

*Auto Scale*

Auto-scale texture coordinates

TEXT_HERE

### autotype `(symbol, get)`

*Autotype*

Actual type of adapting inputs (default = char).

Returns the actual texture type used when `type` is *auto* (adapting to input).

### bordercolor `(float, size 4, get/set)`

*Border Color*

Texture border color

TEXT_HERE

### colormode `(symbol, get/set)`

*Colormode*

Texture color mode

Sets the color format of the texture (default = auto). The colormode determines the number of planes and the internal GPU format used for storing the texture data. It also determines the swizzling used when sampling in a shader. When set to `auto`, the colormode is forced to 4 plane RGBA. Changing the colormode will recreate the texture on the GPU.

Values:
- `auto` — Automatic colormode (rgba)
- `alpha` — Single channel alpha
- `depth` — Single channel depth
- `intensity` — Single channel intensity
- `luminance` — Single channel luminance
- `lumalpha` — Two channel luminance and alpha
- `rgb` — Three channel RGB
- `argb` — Four channel RGBA
- `uyvy` — YCbCr 4:2:2 video
- `srgb` — Three channel sRGB
- `srgba` — Four channel sRGB with alpha

### compare_func `(symbol, get/set)`

*Compare Function*

Shadow mapping comparison function

TEXT_HERE

Values:
- `lequal` — TEXT_HERE
- `gequal` — TEXT_HERE
- `less` — TEXT_HERE
- `greater` — TEXT_HERE
- `equal` — TEXT_HERE
- `notequal` — TEXT_HERE
- `always` — TEXT_HERE
- `never` — TEXT_HERE

### compare_mode `(symbol, get/set)`

*Compare Mode*

Shadow mapping comparison mode

TEXT_HERE

Values:
- `none` — TEXT_HERE
- `compare_r_to_texture` — TEXT_HERE

### defaultimage `(symbol, get/set)`

*Default Image*

Texture default image

TEXT_HERE

Values:
- `checker` — TEXT_HERE
- `black` — TEXT_HERE
- `white` — TEXT_HERE

### dim `(int, size 3, get/set)`

*Dimension*

Texture dimensions

The texture dimensions when `adapt` is disabled (default = 256 256 0)

### dstdimend `(int, size 3, get/set)`

*Destination Dim End*

Matrix destination dimension end position

Matrix destination dimension end position. Used when submitting a subtexture via the `subtex_matrix` message.

### dstdimstart `(int, size 3, get/set)`

*Destination Dim Start*

Matrix destination dimension start position

Matrix destination dimension start position. Used when submitting a subtexture via the `subtex_matrix` message.

### erase_color `(float, size 4, get/set)`

*Erase Color*

Capture erase color

TEXT_HERE

### file `(symbol, get/set)`

*File*

Image or file to load

TEXT_HERE

### filter `(symbol, get/set)`

*Filter Mode*

Texture filter mode

Set the texture filter mode (default = linear). This controls the magnification filter used when a texture is rendered at a size larger than its native resolution. The filter determines how a texture's pixels, or texels, are interpolated to fill the larger screen space.

Values:
- `none` — No filtering applied (same as nearest)
- `nearest` — Uses the color of the single nearest pixel
- `linear` — Calculates a weighted average of the four closest texels

### flip `(int, get/set)`

*Flip*

Flip texture

TEXT_HERE

### level `(int, get/set)`

*Mipmap Level*

Mipmap Level

TEXT_HERE

### mipmap `(symbol, get/set)`

*Mipmap Mode*

Enable mipmap interpolation

Enable mipmap interpolation (default = none). Mipmap interpolation is used for minification filtering (meaning the area of the fragment in texture space is larger than a texel). Using mipmap interpolation requires `rectangle` mode disabled.

Values:
- `none` — TEXT_HERE
- `nearest` — TEXT_HERE
- `linear` — TEXT_HERE
- `bilinear` — TEXT_HERE
- `trilinear` — TEXT_HERE

### rectangle `(int, get/set)`

*Rectangle Mode*

Enable texture rectangle mode (default = 1)

Enable texture rectangle mode (default = 1). When enabled the internal GL texture is treated as a rectangular texture, and must be referenced using sampler2DRect and sampled using texture2DRect when sampled from a GLSL shader. When disabled the texture dimensions are upsampled to the nearest power of two value, and must be referenced and sampled using sampler2D and texture2D. Certain texture attributes and GLSL effects require rectangle mode disabled.

### thru `(int, get/set)`

*Thru*

Enable thru mode

Enable thru mode (default = 1). When the flag is set, texture output is sent whenever input is received.

### slice `(int, get/set)`

*3D Texture Slice*

3D Texture Slice

TEXT_HERE

### srcdimend `(int, size 3, get/set)`

*Source Dim End*

Matrix source dimension end position

Matrix source dimension end position. Used when submitting a subtexture via the `subtex_matrix` message.

### srcdimstart `(int, size 3, get/set)`

*Source Dim Start*

Matrix source dimension start position

Matrix source dimension start position. Used when submitting a subtexture via the `subtex_matrix` message.

### type `(symbol, get/set)`

*Texture Type*

Texture data type

The texture data type (default = auto). When type is `auto` the type is set by the input texture or matrix type. If the texture is the target of a capture operation, `auto` defaults to `char`.

Values:
- `auto` — Adapt to input data type
- `char` — 8bit unsigned byte
- `long` — 32bit integer
- `half` — 16bit float
- `float` — 32bit float
- `float16` — 16bit float
- `float32` — 32bit float

### usedstdim `(int, get/set)`

*Use Destination Dim*

Enable matrix destination dimension

TEXT_HERE

### usesrcdim `(int, get/set)`

*Use Source Dim*

Enable matrix source dimension

TEXT_HERE

### wrap `(symbol, size 3, get/set)`

*Wrap Mode*

Texture wrap mode

TEXT_HERE

Values:
- `clamp` — TEXT_HERE
- `repeat` — TEXT_HERE
- `clampedge` — TEXT_HERE
- `clampborder` — TEXT_HERE
- `mirroredrepeat` — TEXT_HERE

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.handle](jit.gl.handle.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.nurbs](jit.gl.nurbs.md)
- [jit.gl.plato](jit.gl.plato.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.text2d](jit.gl.text2d.md)
- [jit.gl.text3d](jit.gl.text3d.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.volume](jit.gl.volume.md)
