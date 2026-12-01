# jit.gl.pix

**Module:** jit · **Category:** Jitter Code Generation

> Generates pixel processing shaders from a gen patcher

The `jit.gl.pix` object generates new pixel processing shaders from a patcher. `jit.gl.pix` is essentially a `jit.gl.slab` object whose shader files are generated from [Gen](gen/_gen_overview) patchers.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object
- **1**:

## Outlets

- **0**: matrix output if enabled
- **1**: dumpout

## Messages

### `anything`

Set parameter values in the Gen patcher

TEXT_HERE

### `(drag)`

Drag and drop a.genjit Gen patcher

TEXT_HERE

### `compile`

Compile the Gen patcher

### `(mouse)`

Double-click to open gen patcher window

### `exportcode target?`

Export gen patcher as shader code.

Export a gen patcher as shader code. With no arguments, jit.gl.pix will export a standard Jitter JXS shader file with GLSL code. The optional arguments can be either 'jxs' or 'webgl' or 'isf'. In the 'webgl' case, jit.gl.pix will export an.html file suitable for loading in a [WebGL context](https://www.khronos.org/webgl/). The code uses [TWGL](http://twgljs.org) as a helper library and requires the [twgl-full.min.js](https://github.com/greggman/twgl.js/blob/v4.4.0/dist/4.x/twgl-full.min.js) file be in the same directory as the exported html file. In the 'isf' case, jit.gl.pix will export a.fs fragment shader suitable for loading in a [ISF (Interactive Shader Format) context](https://www.interactiveshaderformat.com)

### `full_source_code`

Opens an editor window with generated source code

Opens an editor window with the generated source code formatted as a JXS file.

### `getparamdefault`

Sends the default data values for the indicated shader parameter for the internal `jit.gl.shader` object out the right-most outlet.

### `getparamdescription`

Get a parameter description

### `getparamlist`

Sends the names of all the internal `jit.gl.shader` object shader parameters out the right-most outlet.

### `getparamtype`

Sends the name of the datatype for the indicated shader parameter for the internal `jit.gl.shader` object out the right-most outlet.

### `getparamval`

Sends the data values for the indicated shader parameter for the internal `jit.gl.shader` object out the right-most outlet.

### `open`

Open the Gen patcher window

TEXT_HERE

### `param`

Sets the given shader parameter with the given atom values as defined in a JXS (Jitter shader)

Sets the given shader parameter with the given atom values as defined in a JXS (Jitter shader) file.

### `sendinput index? message values?`

Sends an input texture a message

Sends an input `jit.gl.texture` a message. If the first arg is an int, it specifies the texture index to send the message, otherwise all input textures receive the message.

### `sendoutput message values?`

Sends the output textures a message

Sends the output `jit.gl.texture` objects a message.

### `sendshader message values?`

Sends the internal shader a message

Sends the internal `jit.gl.shader` object a message

### `wclose`

Close the Gen patcher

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

### bypass `(int, get/set)`

*Bypass*

TEXT_HERE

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

### dim `(int, size 2, get/set)`

*Texture Dim*

Texture output dimensions

The texture output dimensions when `adapt` is disabled (default = 256 256)

### dimscale `(float, size 2, get/set)`

*Dim Scale Factor*

Output dimension scaling factor

The output dimension scaling factor of the output (default = 1 1). Useful for upsampling or downsampling texture output. output.dim = input.dim*dimscale

### dirty `(int, get)`

*Dirty*

Gen patcher dirty flag

### exportfolder `(symbol, get/set)`

*Folder to export into*

Folder to export into

Sets the folder to export gen patchers into when using the `exportcode` message.

### file `(atom, get/set)`

File

TEXT_HERE

### filter `(symbol, get/set)`

*Filter Mode*

Texture filter mode

Set texture filter mode on internal texture objects (default = linear). This controls the magnification filter used when a texture is rendered at a size larger than its native resolution. The filter determines how a texture's pixels, or texels, are interpolated to fill the larger screen space.

Values:
- `none` — No filtering applied (same as nearest)
- `nearest` — Uses the color of the single nearest pixel
- `linear` — Calculates a weighted average of the four closest texels

### gen `(symbol, get/set)`

*Gen*

The name of the gen patcher to use.

### inputs `(int, get)`

*Inputs*

Input count (default = 2)

### out_name `(symbol, size 32, get)`

Output texture name

TEXT_HERE

### outputs `(int, get)`

*Outputs*

Number of texture outputs

Number of texture outputs (default = 1). Texture outputs correspond to gen patcher outs.

### rect `(float, size 4, get/set)`

*Rectangle Bounds*

Geometry rectangle

Geometry rectangle (default = 0 0 1 1). The four values represent normalized coordinates for the left, bottom, right and top sides of the geometry rectangle. To flip the image horizontally use *rect 1 0 0 1* or to flip vertically use *rect 0 1 1 0*.

### rectangle `(int, get/set)`

*Rectangle*

Enable texture rectangle mode (default = 1)

Enable texture rectangle mode on internal texture objects(default = 1). When enabled the internal GL texture is treated as a rectangular texture, and must be referenced using sampler2DRect and sampled using texture2DRect when sampled from a GLSL shader. When disabled the texture dimensions are upsampled to the nearest power of two value, and must be referenced and sampled using sampler2D and texture2D. Certain texture attributes and GLSL effects require rectangle mode disabled.

### t `(symbol, get/set)`

Gen patcher title

### thru `(int, get/set)`

*Thru*

Enable thru mode

Enable thru mode (default = 1). When the flag is set, texture output is sent whenever input is received.

### title `(symbol, get/set)`

*Title*

Gen patcher title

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

- [gen/gen_common_operators](gen/gen_common_operators.md)
- [gen/gen_genexpr](gen/gen_genexpr.md)
- [gen/gen_jitter_operators](gen/gen_jitter_operators.md)
- [gen/gen_overview](gen/gen_overview.md)
- [jit.gen](jit.gen.md)
- [jit.pix](jit.pix.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.expr](jit.expr.md)
- [jit.matrix](jit.matrix.md)
- [gen~](gen~.md)
