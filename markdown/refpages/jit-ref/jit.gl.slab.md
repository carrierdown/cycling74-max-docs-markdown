# jit.gl.slab

**Module:** jit · **Category:** Jitter OpenGL

> Process texture data

Generate, process and combine images efficiently using fragment shaders. Develop custom texture effects for processing on the graphics card.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object
- **1**:

## Outlets

- **0**: matrix output if enabled
- **1**: dumpout

## Messages

### `anything`

TEXT_HERE

### `(drag)`

Load a shader file

Dragging a JXS file from the [Max File Browser](file_browser) or desktop to a jit.gl.slab object, will load the file.

### `(mouse)`

Double click to open the shader editor

Double click to open the shader editor. If no file is loaded the editor will load a starter shader to use as the basis for a new shader. This file must be saved to disk for use after the editor is closed.

### `getparamdefault name`

Report slab shader parameter's default value

TEXT_HERE

### `getparamdescription`

Get a parameter description

TEXT_HERE

### `getparamlist`

Report slab shader parameter names

TEXT_HERE

### `getparamtype name`

Report slab shader parameter's type

TEXT_HERE

### `getparamval name`

Report slab shader parameter's value

TEXT_HERE

### `open`

Opens the shader editor

Opens the shader editor. If no file is loaded the editor will load a starter shader to use as the basis for a new shader. This file must be saved to disk for use after the editor is closed.

### `param name message values?`

Set a slab shader parameter value

TEXT_HERE

### `read filename`

Loads a JXS shader file from disk

Loads the given JXS shader file from disk.

### `sendinput index? message values?`

Sends an input texture a message

Sends a message to an input texture. If the first arg is an int, it specifies the texture index to send the message, otherwise all input textures receive the message.

### `sendoutput message values?`

Sends the output textures a message

Sends the output `jit.gl.texture` objects a message.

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

### autowatch `(int, get/set)`

*Autowatch Source*

Enable watching for changes in the source file

Enable watching for changes in the source file (default = 1). When file watching is on, the file is recompiled automatically when it is modified. This allows you to use an external editor for your file.

### bypass `(int, get/set)`

*Bypass*

Bypass slab processing

Bypass slab processing flag (default = 0). When enabled the input is passed through to the output without processing.

### activeinput `(int, get/set)`

*Active Input*

Current input number

The current input used for texture and matrix messages (default = 0). Useful when calling input messages from Java or JavaScript.

### adapt `(int, get/set)`

*Adapt To Input*

Enable adapt to input

Enable adapt to input (default = 1). When enabled the texture output dimensions will match the input dimensions.

Default: `1`

### colormode `(symbol, get/set)`

*Texture Colormode*

Texture color mode

Texture color mode (default = argb)

Values:
- `argb` — TEXT_HERE
- `uyvy` — TEXT_HERE

### embed `(int, get/set)`

*Embed Source*

Save file with patcher

When enabled, the shader file is saved with its patcher. If the object is loaded in a patch with no `file` argument, embed is enabled by default. If a file argument is provided, embed will be disabled unless explicitly enabled by the user.

### dim `(int, size 2, get/set)`

*Texture Dim*

Texture output dimensions

The texture output dimensions when `adapt` is disabled (default = 256 256)

### dimscale `(float, size 2, get/set)`

*Dim Scale Factor*

Output dimension scaling factor

The output dimension scaling factor of the output (default = 1 1). Useful for upsampling or downsampling texture output. output.dim = input.dim*dimscale

### file `(symbol, get/set)`

*File*

Shader description file (JXS)

The shader description file (JXS) to use (default = none)

### filter `(symbol, get/set)`

*Filter Mode*

Texture filter mode

Set texture filter mode on internal texture objects (default = linear). This controls the magnification filter used when a texture is rendered at a size larger than its native resolution. The filter determines how a texture's pixels, or texels, are interpolated to fill the larger screen space.

Values:
- `none` — No filtering applied (same as nearest)
- `nearest` — Uses the color of the single nearest pixel
- `linear` — Calculates a weighted average of the four closest texels

### inputs `(int, get/set)`

*Inputs*

Slab input count

Slab input count (default = 2). The current maximum for this value is 32.

### out_name `(symbol, size 32, get)`

Output texture name

TEXT_HERE

### outputs `(int, get/set)`

*Outputs*

Number of texture outputs

Number of texture outputs (default = 1). Texture outputs correspond to shader render targets. The current maximum for this value is 8. For an example of multiple render targets see mrt.slab.unpack

### rect `(float, size 4, get/set)`

*Rectangle Bounds*

Slab geometry rectangle

Slab geometry rectangle (default = 0 0 1 1). The four values represent normalized coordinates for the left, bottom, right and top sides of the geometry rectangle. To flip the image horizontally use *rect 1 0 0 1* or to flip vertically use *rect 0 1 1 0*.

### rectangle `(int, get/set)`

*Rectangle*

Enable texture rectangle mode (default = 1)

Enable texture rectangle mode on internal texture objects(default = 1). When enabled the internal GL texture is treated as a rectangular texture, and must be referenced using sampler2DRect and sampled using texture2DRect when sampled from a GLSL shader. When disabled the texture dimensions are upsampled to the nearest power of two value, and must be referenced and sampled using sampler2D and texture2D. Certain texture attributes and GLSL effects require rectangle mode disabled.

### thru `(int, get/set)`

*Thru*

Enable thru mode

Enable thru mode (default = 1). When the flag is set, texture output is sent whenever input is received.

### scale `(float, get/set)`

TEXT_HERE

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

## See Also

- [external_text_editor](external_text_editor.md)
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
- [jit.gl.text2d](jit.gl.text2d.md)
- [jit.gl.text3d](jit.gl.text3d.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.volume](jit.gl.volume.md)
