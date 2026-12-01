# jit.gl.pix.codebox

**Module:** jit · **Category:** Jitter Code Generation

> Generates pixel processing shaders from GenExpr code

The `jit.gl.pix.codebox` object generates new pixel processing shaders from GenExpr code. `jit.gl.pix.codebox` is essentially a `jit.gl.slab` object whose shader files are generated from GenExpr code.

**Tags:** Jitter

## Inlets

- **0**: in0
- **1**: in1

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

### `getparamlist`

Sends the names of all the internal `jit.gl.shader` object shader parameters out the right-most outlet.

### `getparamtype`

Sends the name of the datatype for the indicated shader parameter for the internal `jit.gl.shader` object out the right-most outlet.

### `getparamval`

Sends the data values for the indicated shader parameter for the internal `jit.gl.shader` object out the right-most outlet.

### `open`

Open the Gen patcher window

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

### `compile`

Compile the Gen patcher

### `getparamdescription`

Get a parameter description

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the color for the object's background frame.

### linenumbers `(int, get/set)`

*Show Line Numbers*

Show Line Numbers

Show lefthand column containing line numbers for non empty lines.

Default: `1`

### linenumberwidth `(int32, get/set)`

*Line Number Width*

Line Number Width

Set the width of lefthand line number column in pixels.

Default: `20`

### margin `(int32, get/set)`

*Side Margin*

Side Margin

Set the width of the left and righthand margin in pixels

Default: `4`

### style `(symbol, get/set)`

*Style*

Style

TEXT_HERE

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

The default textcolor (typically overridden by syntax coloring)

### displaylist `(int, get/set)`

*Displaylist*

Displaylist

TEXT_HERE

### edges `(int, size 4, get/set)`

*Edges*

Edges

TEXT_HERE

### file `(symbol, get/set)`

*File*

File

TEXT_HERE

### shape `(symbol, get/set)`

*Shape*

Shape

TEXT_HERE

### subdiv `(int, size 2, get/set)`

*Subdiv*

Subdiv

TEXT_HERE

### wrap `(int, size 4, get/set)`

*Wrap*

Wrap

TEXT_HERE

### title `(symbol, get/set)`

Gen patcher title

### t `(symbol, get/set)`

Gen patcher title

### dirty `(int, get)`

Gen patcher dirty flag

### type `(symbol, get/set)`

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

### thru `(int, get/set)`

Enable thru mode

Enable thru mode (default = 1). When the flag is set, texture output is sent whenever input is received.

### texrect `(float, size 4, get/set)`

Texture rectangle

Texture rectangle mapping values (default = 0 0 1 1...). The four values represent texture mapping coordinates for the left, bottom, right and top sides of the geometry rectangle, and can be used to easily crop the input image. There are four values for each texture input.

### rectangle `(long, get/set)`

Enable texture rectangle mode (default = 1)

Enable texture rectangle mode on internal texture objects(default = 1). When enabled the internal GL texture is treated as a rectangular texture, and must be referenced using sampler2DRect and sampled using texture2DRect when sampled from a GLSL shader. When disabled the texture dimensions are upsampled to the nearest power of two value, and must be referenced and sampled using sampler2D and texture2D. Certain texture attributes and GLSL effects require rectangle mode disabled.

### rect `(float, size 4, get/set)`

Geometry rectangle

Geometry rectangle (default = 0 0 1 1). The four values represent normalized coordinates for the left, bottom, right and top sides of the geometry rectangle. To flip the image horizontally use *rect 1 0 0 1* or to flip vertically use *rect 0 1 1 0*.

### outputs `(int, get/set)`

*Outputs*

Number of texture outputs

Number of texture outputs (default = 1). Texture outputs correspond to gen patcher outs.

### out_name `(symbol, get)`

Output texture name

### inputs `(int, get/set)`

Input count (default = 2)

### gen `(symbol, get/set)`

The name of the gen patcher to use.

### exportfolder `(symbol, get/set)`

*Folder to export into*

Folder to export into

Sets the folder to export gen patchers into when using the `exportcode` message.

### dimscale `(float, size 2, get/set)`

Output dimension scaling factor

The output dimension scaling factor of the output (default = 1 1). Useful for upsampling or downsampling texture output. output.dim = input.dim*dimscale

### dim `(int, size 2, get/set)`

Texture output dimensions

The texture output dimensions when `adapt` is disabled (default = 256 256)

### depth `(float, get/set)`

The depth or z-offset for the slab geometry.

The depth or z-offset for the slab geometry. (default = 0.0)

### colormode `(symbol, get/set)`

Texture color mode

Texture color mode (default = argb)

Values:
- `argb` — TEXT_HERE
- `uyvy` — TEXT_HERE

### adapt `(long, get/set)`

Enable adapt to input

Enable adapt to input (default = 1). When enabled the texture output dimensions will match the input dimensions.

### activeinput `(int, get/set)`

Current input number

The current input used for texture and matrix messages (default = 0). Useful when calling input messages from Java or JavaScript.

### filter `(symbol, get/set)`

Texture filter mode

Set texture filter mode on internal texture objects (default = linear). This controls the magnification filter used when a texture is rendered at a size larger than its native resolution. The filter determines how a texture's pixels, or texels, are interpolated to fill the larger screen space.

Values:
- `none` — No filtering applied (same as nearest)
- `nearest` — Uses the color of the single nearest pixel
- `linear` — Calculates a weighted average of the four closest texels

## See Also

- [jit.gen](jit.gen.md)
- [jit.pix](jit.pix.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.gen.codebox](jit.gen.codebox.md)
- [jit.pix.codebox](jit.pix.codebox.md)
