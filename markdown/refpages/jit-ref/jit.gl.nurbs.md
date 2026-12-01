# jit.gl.nurbs

**Module:** jit · **Category:** Jitter OpenGL

> Generate NURBS surface

Renders a Non-Uniform Rational B-Spline (NURBS) surface. A NURBS is a mathematical model that lets you represent virtually any desired shape, from points, straight lines, and polylines to conic sections (circles, ellipses, parabolas, and hyperbolas) to free-form curves with arbitrary shapes.

You can also control the shape of a curve a NURBS generates via sets of `control points` and `knots` that can be altered to control smoothness and curvature. A NURBS surface is also an economical way to represent complex shapes with very little data. A control matrix may specify the control points. The order of the curve may be specified for both the x and y axes (which are sometimes referred to as the u and v surface axes). The order of the curve must be less than the number of control points across the associated dimension. The default order is 3 (i.e., cubic). At present, the knots sequence is automatically generated based a sum equal to the curve + number of control points. Control points may be non uniformly weighted if the control matrix has 4 planes (x, y, z, w) where w is the weight value. By default, the control matrix is a random 4x4 matrix of uniformly weighted points. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

## Messages

### `ctlmatrix matrix-name`

Copy to control points

Copies the named matrix to the control point matrix. Matrices must have a `planecount` of 3 or 4, and should be `type` `float32` or `float64`

### `rand`

Generate random control points

Generates a random set of control points.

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

### auto_tangents `(int, get/set)`

*Auto Tangents*

Auto Tangents

TEXT_HERE

### closed `(int, size 2, get/set)`

*Closed*

Closed flag for each axis

The closed flag for each axis in the form `x y` (default = 0 0). If closed about an axis, the nurbs surface will knot to smoothly close the surface across that axis.

### ctlshow `(int, get/set)`

*Ctlshow*

Control point rendering

Control point rendering flag (default = 0) When the flag is set, the control points are rendered.

### dim `(int, size 2, get/set)`

*Dim*

Grid dimensions

The dimensions of the grid (default = 20 20)

### order `(int, size 2, get/set)`

*Order*

Interpolation order

The interpolation order in the form `x y` (default = 3 3). The minimum interpolation order is 1 1. The maximum order is set by the values (control; max = control matrix width-1 height-1)

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.handle](jit.gl.handle.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.plato](jit.gl.plato.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.text2d](jit.gl.text2d.md)
- [jit.gl.text3d](jit.gl.text3d.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.volume](jit.gl.volume.md)
