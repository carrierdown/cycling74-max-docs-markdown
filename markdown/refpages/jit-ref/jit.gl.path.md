# jit.gl.path

**Module:** jit · **Category:** Jitter OpenGL

> Generate and render a path in OpenGL

The `jit.gl.path` object generates and renders a 3D path. See the `jit.path` object for more information on the underlying path structure. The 3D visualization can be rendered as either a line, an extruded line (ribbon), an extruded circle (tube), or an extruded 2D contour. The path stores 10 values: position x/y/z, color r/g/b/a, scale x/y, and orient angle. For more information on how the extrusion is handled, see the GLE library: [http://www.linas.org/gle](http://www.linas.org/gle)

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: matrix output if enabled
- **1**: dumpout

## Messages

### `addcolor r g b a`

Add color values

Add color values to the last point in the path.

### `addcontour contour-vals`

Set the contour

Set the contour to be used for `pathstyle` `contour`. The `contour-vals` are a list of X and Y position values describing a contour in 2D space. A minimum of 4 are required.

### `addorient orient`

Add an orientation value

Add an orientation value to the last point in the path.

### `addscale scale-x scale-y`

Add scale values

Add scale values to the last point in the path.

### `append x y z r? g? b? a? scale-x? scale-y? orient?`

Append point values

Append point values to the end of the path.

### `calchandles`

Calculate the path handles

Calculate the path handles of each point in the path using the Catmull-Rom method. This will overwrite any previously stored handles.

### `clear`

Remove all points from the path

TEXT_HERE

### `closepath`

Create a closed path

Close the path by adding a point to the end equal to the first point.

### `delete index`

Delete the point at `index`

### `edit index x y z r? g? b? a? scale-x? scale-y? orient?`

Edit the point at `index`

### `edithandle index x y z r? g? b? a? scale-x? scale-y? orient?`

Edit the point handle at `index`

### `gethandle index`

Get handle values at `index`

Get handle values at `index` and output through dump outlet.

### `getpoint index`

Get point values at `index`

Get point values at `index` and output through dump outlet.

### `insert index x y z r? g? b? a? scale-x? scale-y? orient?`

Insert a new point at `index`

### `setcolor index r g b a`

Set color values at `index`

TEXT_HERE

### `setorient index orient`

Set orientation value at `index`

TEXT_HERE

### `setscale index scale-x scale-y`

Set scale values at `index`

TEXT_HERE

## Jitter Messages

### `bang`

### `anim_grow`

### `anim_move`

### `anim_reset`

### `anim_turn`

### `draw`

### `drawimmediate`

### `drawraw`

### `export_material`

### `exportattrs`

### `exportsummary`

### `get_shader`

### `getattributes`

### `getstate`

### `import_material`

### `importattrs`

### `jit_gl_texture`

### `jit_matrix`

### `summary`

### `update_node`

## Attributes

### autohandles `(int, get/set)`

*Autohandles*

Enable automatic handle calculation

Enable the calculation of handle values every time the path is edited (default = 1).

### closed `(int, get)`

*Closed*

Indicates a closed path

Indicates the path is closed (first and last points are equal).

### displaylist `(int, get/set)`

Cache in displaylist flag (default = 0)

Cache in displaylist flag (default = 0) This feature may be used to speed up rendering time by creating and storing a list of gl drawing commands on the graphics card.

### drawhandles `(int, get/set)`

*Draw Handles*

Draw handles flag

Enable drawing of path handles, for debugging (default = 0).

### endcap `(int, get/set)`

*End Cap*

Close extrusion endpoints flag

Enable the closing of extruded path endpoints. (default = 0)

### evalin `(float, get/set)`

*Eval In*

Determine where path starts

A parameter between 0 and 1 to determine where in the path rendering starts (default = 0.).

### evalout `(float, get/set)`

*Eval Out*

Determine where path ends

A parameter between 0 and 1 to determine where in the path rendering ends (default = 1.).

### extrudescale `(float, size 2, get/set)`

*Extrude Scale*

Extrusion scaling factor

2D scaling factor for extrusion contours in the form x y (default = 1. 1.).

### interpmode `(symbol, get/set)`

*Interp Mode*

Path interpolation method

Path interpolation method (default = linear).

Values:
- `linear` — Linear interpolation
- `spline` — Hermite interpolation

### joinstyle `(symbol, get/set)`

*Joint Style*

Segment join method

Extrusion segment join method (default = angle). See the GLE library for more information.

Values:
- `raw` — TEXT_HERE
- `angle` — TEXT_HERE
- `cut` — TEXT_HERE
- `round` — TEXT_HERE

### normgen `(symbol, get/set)`

*Norm Gen*

Normal generation method (default = none)

Normal generation method for extruded paths (default = none). See the GLE library for more information.

Values:
- `none` — No generation
- `facet` — Normal vector per facet
- `edge` — Normal vectors lie along edges
- `pathedge` — Normal vectors lie along edges and interpolate between segments

### pathstyle `(symbol, get/set)`

*Path Style*

Path drawing method

Path drawing method (default = line).

Values:
- `line` — TEXT_HERE
- `ribbon` — TEXT_HERE
- `tube` — TEXT_HERE
- `contour` — TEXT_HERE

### pointcount `(int, get)`

*Point Count*

Number of path points

Number of path points (default = 0).

### segments `(int, get/set)`

*Segments*

Number of segments between points

Number of segments between points (default = 20).

### texscale `(float, size 3, get/set)`

*Tex Scale*

The scaling factor for textures

The 3D scaling factor for textures in the form x y z (default = 1. 1. 1.).

### texturemode `(int, get/set)`

*Texture Mode*

Texture coord generation

Texturing coord generation method for extruded paths (default = 1). See the GLE library for more information.

Values:
- `none` — No texture coord generation
- `vertex_flat` — Vertex X is U, accumulated segment length is V
- `normal_flat` — Normal vector X is U, accumulated segment length is V
- `vertex_cylinder` — Vertex cylinder mapping for U, accumulated segment length for V
- `normal_cylinder` — Normal cylinder mapping for U, accumulated segment length for V
- `vertex_sphere` — Vertex sphere mapping
- `normal_sphere` — Normal sphere mapping
- `vertex_model_flat` — same as vertex_flat but with untransformed vertices
- `normal_model_flat` — same as normal_flat but with untransformed vertices
- `vertex_model_cylinder` — same as vertex_cylinder but with untransformed vertices
- `normal_model_cylinder` — same as normal_cylinder but with untransformed vertices
- `vertex_model_sphere` — same as vertex_sphere but with untransformed vertices
- `normal_model_sphere` — same as normal_sphere but with untransformed vertices

## See Also

- [jit.path](jit.path.md)
- [jit.anim.path](jit.anim.path.md)
- [jit.gl.sketch](jit.gl.sketch.md)
