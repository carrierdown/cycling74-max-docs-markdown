# jit.gl.model

**Module:** jit · **Category:** Jitter OpenGL

> Read and draw various 3D model formats

`jit.gl.model` Reads and draws a variety of 3D model formats, such as OBJ, Collada, and Blender. Only tessellated polygons are drawn, and surfaces that are not tessellated are converted before drawing. Certain model formats, such as Collada, support skinned animation.

Supported model file types include: *Graphics Library Transmission Format(glTF)* *Wavefront Object* *Collada* *Stanford Polygon Library* *Stereolithography* *Biovision BVH Motion Capture* *Ogre3D XML* *BlitzBasic 3D* *Autodesk FBX* This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

## Messages

### `(drag)`

Drag and drop model files

TEXT_HERE

### `animenable anim-index (optional) enable`

Enable model animation

Enable a model animation. If two arguments are provided, the first is the animation index to enable. Otherwise the current animation is used.

### `animloop anim-index (optional) loop-enable`

Enable animation looping

Enable/disable looping on an animation. Looping on animations is enabled by default. If two arguments are provided, the first is the animation index to enable. Otherwise the current animation is used.

### `animlooppoints anim-index (optional) loop-start loop-stop`

Set animation loop points

Set the loop points of an animation, if looping is currently enabled on that animation. If two arguments are provided, the first is the animation index to enable. Otherwise the current animation is used.

### `animrate anim-index (optional) rate`

Animation rate

Set an animation's rate. If two arguments are provided, the first is the animation index, otherwise the current animation is used.

### `animreset anim-index (optional)`

Reset an animation

Reset the state of an animation. Time is set to 0., rate to 1., weight to 1., and the loop points are set to the beginning and end of the animation. If two arguments are provided, the first is the animation index to enable. Otherwise the current animation is used.

### `animtime anim-index (optional) time`

Jump to animation time

Jump to a specific time, in seconds, of an animation. If two arguments are provided, the first is the animation index, otherwise the current animation is used.

### `animweight anim-index (optional) weight`

Set animation weight

Set an animation's weight which determines how much influence the animation has on the affected mesh. If two arguments are provided, the first is the animation index, otherwise the current animation is used.

### `copynodestoclipboard`

Copy all nodes to the clipboard

Copy all nodes in the model as `jit.anim.node` objects, to the clipboard. When the nodes are pasted in the patch, they will control the internal nodes of the model. Make sure the `name` attribute is set before using this feature.

### `dispose`

Unload the model file and free all resources

TEXT_HERE

### `getanim_dict anim-index`

Send animation description as dictionary

Send a description of the animation at `anim-index` as a dictionary out the dumpout.

### `getanimnames`

Report animation names

Sends a list of the scenes named animations out the dumpout. Some model files don't support named animations, and therefore the names will not be sent, even though animations are present.

### `getbonenames`

Report available bones

Sends a list of the bones currently loaded in the model, if any, out the dumpout.

### `getmaterial_dict drawgroup (optional)`

Send material description as dictionary

Send a description of the `drawgroup` material as a dictionary out the dumpout. If no argument, use the current `drawgroup` attribute.

### `getnodenames`

Report available scene nodes

Sends a list of the scene nodes currently loaded in the model out the dumpout.

### `gettexnames`

Report available textures

Sends a list of all the textures currently loaded in the model out the dumpout.

### `nodeanimenable model node name anim-enable`

Toggle a node animation

Toggle the animation of the named node. If disabled, model animations will have no effect on that node.

### `nodebind model node name jit.anim.node name`

Bind a node to a `jit.anim.node`

Takes two args, the name of the node in the model to bind, and the name of an `jit.anim.node` object to bind to.

### `nodereset model node name`

Reset a node's transform

Resets the named node in the model to it's initial spatial transform state.

### `nodesetinitial model node name`

Set the transform state

Sets the named nodes initial transform state to it's current transform.

### `read`

Load a model file from disk

Loads an model file from disk. The `read` message will attempt to find the model file in the Max search path and load it. If no file name is specified, a file dialog box is presented.

### `sendmaterial drawgroup message values?`

Send a material a message

Send the internal material for `drawgroup` a message. See `jit.gl.material` for possible messages and attributes.

### `sendtexture texture name message values?`

Send a named texture a message

Send the internal named texture a message. See `jit.gl.texture` for possible messages and attributes.

### `texgroup group-number texture-name`

Apply a named texture to a mesh group

The `texgroup` message is used to apply a named texture to a specific mesh within the model. The model's mesh-groups are specified in its model file. The texture applied to a group will override any textures which have been applied to the object using the `texture` attribute, and textures loaded from the model file.

## Jitter Messages

### `bang`

### `anim_grow`

### `anim_move`

### `anim_reset`

### `anim_turn`

### `draw`

### `drawimmediate`

### `drawraw`

### `export_geometry`

### `export_material`

### `exportattrs`

### `exportsummary`

### `get_shader`

### `getattributes`

### `getstate`

### `import_material`

### `importattrs`

### `jit_gl_texture`

### `rebuild_geometry`

### `summary`

### `update_node`

## Attributes

### animblendmode `(int, get/set)`

*Anim Blend Mode*

Animation blend mode

Determine how multiple enabled animations will be blended (default = 0 - Average).

Values:
- `Average` — Weights will be averaged to equal 1
- `Cumulative` — Weights will be added and can go greater than 1

### concat_geometry `(int, get/set)`

*Concat Geometry *

Concatenate drawgroup mesh geometry on matrix output

When enabled `drawgroup` mesh geometry is combined and output as a single matrix if `matrixoutput` is on (default = 1). Otherwise each drawgroup is outut as a seperate matrix in sequence. The attribute has no effect if `matrixoutput` is off.

### drawgroup `(int, get/set)`

*Draw Group*

Mesh draw group

If non-zero, draw only one mesh. If zero, draw all mesh groups in the model (default = 0).

### drawskeleton `(int, get/set)`

*Draw Skeleton*

Skeleton draw flag

If enabled draw a wireframe representation of the bones in the model (default = 0).

### file `(symbol, get/set)`

*File*

Load a model file

### find_instances `(int, get/set)`

*Find Instances*

Mesh instance removal on import

Mesh instance removal on import (default = 1). An optional post-processing step when importing the model file. Instanced meshes are removed by referencing one parent.

### fix_normals `(int, get/set)`

*Fix Normals*

Fix normals on import

Fix normals on import (default = 0). An optional post-processing step when importing the model file. Tries to fix normal vectors that are facing inwards.

### gen_normals `(int, get/set)`

*Gen Normals*

Generate normals on import

Generate normals on import (default = 1). An optional post-processing step when importing the model file.

### gen_tangents `(int, get/set)`

*Gen Tangents*

Generate tangents on import

Generate tangents on import (default = 1). An optional post-processing step when importing the model file. Calculates tangents and bitangents if possible.

### hasbones `(int, get)`

*Has Bones*

Bone nodes

Indicates whether the loaded model has bone nodes.

### index_matrixoutput `(int, get/set)`

*Index Matrixoutput*

Enable index matrixoutput

Enable index matrixoutput mode (default = 0). When enabled `matrixoutput` mode will output a list of two matrix names. The first contains unique shared vertex data, and the second contains index data as a single plane `long` data type matrix. The mesh can be reconstructed by sending the vertex data to the first inlet of `jit.gl.mesh` and the index data to last (the `index_matrix` inlet).

### material_mode `(int, get/set)`

*Material Mode*

Material mode

Mode for applying built-in material properties of a model. (default = 1 - Diffuse)

Values:
- `Ignore (Inherit Colors From OB3D)` — Material properties are ignored
- `Diffuse (Use Diffuse Only)` — Only diffuse color component is used
- `All (Use All Color Values)` — All material components are used
- `JMTL (Use Jitter Material)` — Internal `jit.gl.material` object is used

### nodeaxes `(int, get/set)`

*Node Axes*

Show axes at nodes

If non-zero, draw a RGB axes at the location of all the nodes in the model.

### normalize `(int, get/set)`

*Normalize*

Normalize model coordinates

Normalize model coordinates flag (default = 1). When enabled, the model is scaled to the range (-1.,1.) for the x, y, and z axes.

### numanimations `(int, get)`

*Num Animations*

Number of animations

Indicates the number of animations in the model.

### numgroups `(int, get)`

*Num Groups*

Number of mesh groups

Indicates the number of mesh groups. A mesh group consists of vertex data and material data.

### optimize `(int, get/set)`

*Optimize*

Optimize vertices and nodes on import

Optimize vertices and nodes on import (default = 1). An optional post-processing step when importing the model file. Identical vertices are jointed to optimize indexing, small meshes are joined if possible, and Nodes with no data assigned are collapsed and joined.

### smoothing_angle `(float, get/set)`

*Smoothing Angle*

Smoothing edge angle

Specifies the edge angle above which to smooth vertex normals (default = 89.)

### verbose `(int, get/set)`

*Verbose*

Verbose mode

Verbose mode flag (default = 0). If enabled, messages useful for debugging are printed to the Max Console.

## See Also

- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.multiple](jit.gl.multiple.md)
- [jit.gl.node](jit.gl.node.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.material](jit.gl.material.md)
- [jit.gl.camera](jit.gl.camera.md)
