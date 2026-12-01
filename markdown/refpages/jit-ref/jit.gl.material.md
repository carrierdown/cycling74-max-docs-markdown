# jit.gl.material

**Module:** jit · **Category:** Jitter OpenGL

> Generate materials for 3D objects

Produces shaders for high quality rendering that automatically adapt to texture inputs and the number of active lights.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: Diffuse texture or matrix
- **1** (texture/matrix): Specular texture or matrix
- **2** (texture/matrix): Ambient texture or matrix
  (texture) ambient
- **3** (texture/matrix): Emission texture or matrix
- **4** (texture/matrix): Normals texture or matrix
  (texture) normals
- **5** (texture/matrix): Environment texture or matrix
  The environment texture can be either a `jit.gl.texture` or a `jit.gl.cubemap`.
- **6** (texture/matrix): Heightmap texture or matrix
- **7** (texture/matrix): Glossmap texture or matrix

## Outlets

- **0**: dumpout
- **1**: dumpout

## Messages

### `(drag)`

Drag and drop a Jitter material file

Drag and drop a Jitter material file (.jitmtl)

### `ambient_texture name?`

Set ambient texture

TEXT_HERE

### `clear`

Clear the image map at the corresponding input

### `(mouse)`

Open the materials browser

TEXT_HERE

### `diffuse_texture name?`

Set diffuse texture

TEXT_HERE

### `emission_texture name?`

Set emission texture

TEXT_HERE

### `environment_texture name?`

Set environment texture

Set the environment texture. The environment texture can be a `jit.gl.texture` or a `jit.gl.cubemap`)

### `getparamdefault name`

Get parameter default value

TEXT_HERE

### `getparamlist`

Get list of parameter names

TEXT_HERE

### `getparamtype name`

Get parameter type

TEXT_HERE

### `getparamval name`

Get the parameter value

### `glossmap_texture`

Set glossmap texture

TEXT_HERE

### `heightmap_texture`

Set heightmap texture

TEXT_HERE

### `normals_texture name?`

Set normals texture

Set the normals texture. The normals texture will add a bump-mapping effect to the material.

### `open`

Open the materials browser

TEXT_HERE

### `param name values`

Set material parameter value

TEXT_HERE

### `reset`

Reset shading model and colors

TEXT_HERE

### `reset_colors`

Reset colors to default values

TEXT_HERE

### `reset_shading_model`

Reset shading model to default values

TEXT_HERE

### `specular_texture name?`

Set specular texture

TEXT_HERE

### `wclose`

Close material browser

TEXT_HERE

## Jitter Messages

### `bang`

### `draw`

### `drawimmediate`

### `drawraw`

### `export_material`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `import_material`

### `importattrs`

### `jit_gl_texture`

### `jit_matrix`

### `summary`

## Attributes

### darkness `(float, get/set)`

*Darkness*

Material darkness

Material darkness. Only valid when the diffuse shading model is minnaert.

### diffuse_model `(symbol, get/set)`

*Diffuse Model*

Diffuse shading model

TEXT_HERE

Values:
- `lambert` — Lambertian diffuse shading model
- `oren_nayer` — Oren-Nayer diffuse shading model
- `toon` — Toon diffuse shading model
- `minnaert` — Minnaert diffuse shading model

### diffuse_size `(float, get/set)`

*Diffuse Size*

Diffuse toon component size

Diffuse toon component size. Only valid when the diffuse shading model is toon.

### diffuse_smooth `(float, get/set)`

*Diffuse Smooth*

Diffuse toon component smoothness

Diffuse toon component smoothness. Only valid when the diffuse shading model is toon.

### drawto `(symbol, get/set)`

*Drawto*

Render context name

TEXT_HERE

### fog `(symbol, get/set)`

*Fog*

Fog type

TEXT_HERE

Values:
- `none` — No fog
- `linear` — Linear fog
- `exp` — Exponential fog
- `exp2` — Squared exponential fog

### heightmap_mode `(symbol, get/set)`

*Heightmap Mode*

Heightmap Mode

Heightmap mode to use when the heightmap input is in use (default = parallax).

Values:
- `parallax` — Parallax heightmap mode
- `vtf` — Vertex texture fetch mode
- `vtf_normals` — Vertex texture fetch with normals generation mode

### override `(int, get/set)`

*Override*

Override jit.gl object color material attributes

TEXT_HERE

### roughness `(float, get/set)`

*Roughness*

Material roughness

Material roughness. Only valid when the diffuse shading model is oren_nayer.

### shadow_eps `(float, get/set)`

*Shadow Eps*

Shadow eps

Shadow epsilon (eps) modifies the shape of shadows, and corrects self-shadowing error (default = 0.2). This value is used when the bound object is a shadow-receiver.

### shadow_hard `(float, get/set)`

*Shadow Hardness*

Shadow hardness

Adjust shadow hardness (default = 0.7). This value is used when the bound object is a shadow-receiver.

### shadow_radius `(float, get/set)`

*Shadow Radius*

Shadow radius

Adjust shadow blur radius (default = 0.3). This value is used when the bound object is a shadow-receiver.

### shadow_soft `(float, get/set)`

*Shadow Softness*

Shadow softness

Adjust shadow softness (default = 0.3). Overwrites `shadow_radius` and `shadow_hard` attributes. This value is used when the bound object is a shadow-receiver.

### specular_model `(symbol, get/set)`

*Specular Model*

Specular shading model

TEXT_HERE

Values:
- `blinn` — Blinn specular shading model
- `phong` — Phong specular shading model
- `toon` — Toon specular shading model
- `ward` — Ward specular shading model
- `cook_torrance` — Cook-Torrance specular shading model

### specular_size `(float, get/set)`

*Specular Size*

Specular toon component size

Specular toon component size. Only valid when the specular shading model is toon.

### specular_smooth `(float, get/set)`

*Specular Smooth*

Specular toon component smoothness

Specular toon component smoothness. Only valid when the specular shading model is toon.

### type `(symbol, get)`

*Type*

Material type

Material type (a descriptive name of the material).

## See Also

- [jit.gl.pbr](jit.gl.pbr.md)
- [jit.gl.cubemap](jit.gl.cubemap.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.pass](jit.gl.pass.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.environment](jit.gl.environment.md)
