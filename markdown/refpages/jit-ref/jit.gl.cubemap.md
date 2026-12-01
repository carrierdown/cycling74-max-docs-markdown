# jit.gl.cubemap

**Module:** jit · **Category:** Jitter OpenGL

> Manage a cubemap texture target

Maintains a cubemap texture target in an OpenGL context. It has 6 inputs -- one for each face of the cube. Cubemaps are typically used to map an environment for material effects such as reflection and refraction. When sent a texture to any inlet, jit.gl.cubemap adapts to the input type of the texture.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: Positive X Matrix
  Sets the cube face on the positive X side of the cube.
- **1**: Negative X Matrix
  Sets the cube face on the negative X side of the cube.
- **2**: Positive Y Matrix
  Sets the cube face on the positive Y side of the cube.
- **3**: Negative Y Matrix
  Sets the cube face on the negative Y side of the cube.
- **4**: Positive Z Matrix
  Sets the cube face on the positive Z side of the cube.
- **5**: Negative Z Matrix
  Sets the cube face on the negative Z side of the cube.

## Outlets

- **0**: matrix output if enabled
  This outlet is not used by `jit.gl.cubemap`
- **1**: dumpout
  Outputs the results of 'get' messages.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(drag)`

TEXT_HERE

### `bind`

Bind cubemap to texture geometry

Sets binding of the cubemap to texture geometry.

### `equirect_matrix`

TEXT_HERE

### `panorama_matrix`

Load a panorama formatted matrix

Load a matrix formatted in a cross shape containing every face of the cubemap. The panorama matrix layout is a cross shape holding the 6 faces of the cube. The faces are in a 4x3 grid where the rows are formatted as follows: ** py ** ** nx pz px nz ** ny ** **

### `read`

Read in a panorama formatted image file.

TEXT_HERE

### `unbind`

Unbind the cubemap

Unbinds the cubemap after a bind operation.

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

### autotype `(symbol, get)`

*Autotype*

Autotype

TEXT_HERE

### bordercolor `(float, size 4, get/set)`

*Border Color*

Texture border color

Sets the texture bordercolor

### edge_length `(int, get/set)`

*Edge Length*

Cube edge length

The length in pixels of a cube edge. Each face of the sube will be edge_length*edge_length in dimension.

### file `(symbol, get/set)`

*File*

Sets an image file to read that is in panorama format

TEXT_HERE

### filter `(symbol, get/set)`

*Filter*

Texture filter

Filter applied to the texture.

### gamma_correct `(int, get/set)`

TEXT_HERE

### gamma_correction `(int, get/set)`

*Gamma Correction*

Gamma Correction

TEXT_HERE

### level `(int, get/set)`

*Mipmap Level*

Mipmap Level to Write

Specify mipmap level to write input data (default = 0). When level is non-zero inputs will overwrite the mipmap image at the specified mipmap level, where 1 is the largest resolution/nearest level. If necessary the data will be scaled for the appropriate level. The height and width of each level in the mipmap is a factor of two smaller than the previous level.

### matrix_name `(symbol, size 6, get)`

*Matrix Name*

Named matrix

The named matrix to access (default = none)

### mipmap `(symbol, get/set)`

*Mipmap*

Texture mipmap interpolation style

Texture mipmap interpolation style (default = none). A mipmap is a pre-calculated sequence of images, each of which is a progressively lower resolution. Mipmap interpolation is used for minification filtering, a technique for increasing efficiency by changing the amount of texture information displayed based on the position of the textured object in a 3D scene. When the area of the fragment in texture space is larger than a texel, a filtered (reduced size) copy of the texture is used instead. Thus objects that are close can use the highest resolution image, then swap for lower resolution copies as the object gets farther away. Setting mipmap to bilinear (better performance) or trilinear (better image quality) will enable automatic mipmap generation whenever the texture is updated.

Values:
- `none` — TEXT_HERE
- `nearest` — TEXT_HERE
- `linear` — TEXT_HERE
- `bilinear` — TEXT_HERE
- `trilinear` — TEXT_HERE

### type `(symbol, get/set)`

*Texture Type*

Texture Type

Force incoming textures to a particular type. If set to auto, jit.gl.cubemap will adapt to the incoming type, otherwise they will be forced to the type specified.

Values:
- `auto` — TEXT_HERE
- `char` — TEXT_HERE
- `float16` — TEXT_HERE
- `float32` — TEXT_HERE

### wrap `(symbol, size 3, get/set)`

*Wrap*

Texture wrapping mode

Texture wrapping mode.

## See Also

- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.material](jit.gl.material.md)
- [jit.gl.pbr](jit.gl.pbr.md)
- [jit.gl.skybox](jit.gl.skybox.md)
- [jit.gl.environment](jit.gl.environment.md)
