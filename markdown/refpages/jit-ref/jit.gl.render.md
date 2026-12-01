# jit.gl.render

**Module:** jit · **Category:** Jitter OpenGL

> Render Jitter OpenGL objects

Use `jit.gl.render` to render Jitter OpenGL objects to a rendering destination. `jit.gl.render` drives the rendering of 3D graphics, setting up and invoking the drawing of each frame. `jit.gl.render` can draw to `jit.window` and `jit.pwindow`.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: bang upon render completion
- **1**: dumpout

## Messages

### `drawclients`

Draw all automatic clients

TEXT_HERE

### `drawswap`

Draw all automatic clients and swap buffers

TEXT_HERE

### `erase`

Erase the render destination contents

TEXT_HERE

### `getscene_dict attribute mode?`

Outputs a dictionary of scene elements

Outputs a dictionary of scene elements out the dumpout prepended by the symbol "scene_dict". The optional argument specifies the attribute mode. If no argument is supplied only the spatial transform attributes are included. If the arg *all_attrs* is supplied all object attributes are included. If the arg *modified_attrs* is supplied any attributes with modified state are included.

### `screentoworld x y z`

Converts screen coordinates to world coordinates.

Converts screen coordinates to world coordinates, output out the dump outlet. The input x and y input coordinates are in pixels, and the input z coordinate is in normalized distance from camera (0.-1.), where 0. is the near clipping plane and 1. is the far clipping plane.

### `swap`

Swap rendering buffers

TEXT_HERE

### `worldtoscreen x y z`

Converts world coordinates to screen coordinates

Converts world coordinates to screen coordinates, output out the dump outlet. The output x and y input coordinates are in pixels, and the output z coordinate is in normalized distance from camera (0.-1.), where 0. is the near clipping plane and 1. is the far clipping plane.

## Jitter Messages

### `bang`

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

### `summary`

## Attributes

### camera `(float, size 3, get/set)`

*Camera*

Camera position

TEXT_HERE

### drawto `(symbol, get/set)`

*Drawto*

The named drawing context in which to draw

The named drawing context in which to draw (default = none) A named drawing context is a named instance of a `jit.window` or `jit.pwindow` object.

### erase_color `(float, size 4, get/set)`

*Erase Color*

Context erase color

The context RBGA erase color (default = 0.2 0.2 0.2 1)

### far_clip `(float, get/set)`

*Far Clip*

Far clipping plane distance

TEXT_HERE

### geom_rows `(int, get/set)`

Vertex connection mode

Vertex connection mode (default = 0 (connect along columns)) 0 = connect vertices in 2D geometry matrix along columns 1 = connect vertices in 2D geometry matrix along rows

### high_res `(int, get/set)`

Enable high resolution drawing

Enable high resolution accelerated drawing on supported high DPI Retina devices (default = 0) (Mac only).

### lens_angle `(float, get/set)`

*Lens Angle*

Camera lens angle

TEXT_HERE

### light_ambient `(float, size 4, get/set)`

*Light Ambient*

Ambient lighting color

TEXT_HERE

### light_diffuse `(float, size 4, get/set)`

*Light Diffuse*

Diffuse lighting color

TEXT_HERE

### light_global_ambient `(float, size 4, get/set)`

*Light Global Ambient*

Global ambient lighting color

TEXT_HERE

### light_position `(float, size 4, get/set)`

*Light Position*

Light position

TEXT_HERE

### light_specular `(float, size 4, get/set)`

*Light Specular*

Specular lighting color

TEXT_HERE

### lookat `(float, size 3, get/set)`

*Lookat*

Camera lookat position

TEXT_HERE

### near_clip `(float, get/set)`

*Near Clip*

Near clipping plane distance

TEXT_HERE

### primitive `(symbol, get/set)`

Current drawing primitive

TEXT_HERE

### rotate_order `(symbol, get/set)`

*Rotate Order*

Set the axis order of `rotatexyz`

Set the order rotations are applied for the `rotatexyz` attribute for all child gl objects (default = auto). E.G. if set to `xyz`, the object is first rotated around its X axis, then Y, and finally Z. The default of `auto` implements `yzx` ordering. To replicate Max 5, use `zyx`.

Values:
- `auto` — TEXT_HERE
- `xyz` — TEXT_HERE
- `xzy` — TEXT_HERE
- `yxz` — TEXT_HERE
- `yzx` — TEXT_HERE
- `zxy` — TEXT_HERE
- `zyx` — TEXT_HERE

### up `(float, size 3, get/set)`

*Up*

Camera up vector

TEXT_HERE

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.handle](jit.gl.handle.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.nurbs](jit.gl.nurbs.md)
- [jit.gl.plato](jit.gl.plato.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.text2d](jit.gl.text2d.md)
- [jit.gl.text3d](jit.gl.text3d.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.volume](jit.gl.volume.md)
