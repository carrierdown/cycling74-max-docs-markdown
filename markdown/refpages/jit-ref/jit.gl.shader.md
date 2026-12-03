# jit.gl.shader

**Module:** jit · **Category:** Jitter OpenGL

> Manage a GL shader

Manages the process of compiling, binding and submitting a shader to OpenGL. A shader consists of both a vertex program and a fragment (aka pixel) program, which can be defined in a xml shader description file (JXS), or submitted individually. Currently the high level language GLSL is supported.

Shaders can be attached to any OB3D thru the OB3D shader method. If the shader is attached to an OB3D, the OB3D will automatically manage the compiling and binding for the `jit.gl.shader` object. Shader programs can include external source code via the [JXS include tag](jitter/jxs_file_format.md#the-include-tag). Additionally, as of Max 9.1 external source code can be inlined directly via the `#include` directive. `#include "Package:/MyPackage/GLSL/myinclude.glsl"` The includer supports both [Max path prefixes](search_path.md#path-prefixes), and relative paths. The relative path will be relative to the loading shader file if it exists, or the loading Max patch if it is an embedded shader. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: matrix output if enabled
- **1**: dumpout

## Messages

### `(drag)`

Load a shader file

Dragging a JXS file from the [Max File Browser](file_browser) or desktop to a jit.gl.shader object, will load the file.

### `bind`

Binds and compiles the shader object

Manually binds and compiles the shader object.

### `compile`

Compile the shader object

Manually compiles the shader object.

### `(mouse)`

Double click to open the shader editor

Double click to open the shader editor. If no file is loaded the editor will load a starter shader to use as the basis for a new shader. This file must be saved to disk for use after the editor is closed.

### `dispose`

Dispose and unload the current shader

Dispose of and unload the current shader.

### `dump type`

Dumps shader data to the Max Console

Dumps the indicated shader data to the max console window. Valid types are params, source, assembly.

### `getparamdefault name`

Report parameter defaults

Sends the default data values for the indicated shader parameter out the right-most outlet.

### `getparamdescription`

Get a parameter description

TEXT_HERE

### `getparamlist`

Report shader parameters

Sends the names of all the shader parameters out the right-most outlet.

### `getparamtype name`

Report shader parameter data types

Sends the name of the datatype for the indicated shader parameter out the right-most outlet.

### `getparamval name`

Report current shader parameter values

Sends the data values for the indicated shader parameter out the right-most outlet.

### `link`

Link the shader object.

Manually links the shader object.

### `open`

Opens the shader editor

Opens the shader editor. If no file is loaded the editor will load a starter shader to use as the basis for a new shader. This file must be saved to disk for use after the editor is closed.

### `param`

Set a shader parameter value

Sets the given shader parameter with the given atom values as defined in a JXS (Jitter shader) file.

### `program_param`

Set a geometry shader program parameter

A geometry shader program parameter.

### `read filename`

Loads a JXS shader file from disk

Loads the given JXS shader file from disk.

### `unbind`

Unbind the shader object

Manually unbinds the shader object.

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

### `summary`

## Attributes

### autowatch `(int, get/set)`

*Autowatch Source*

Enable watching for changes in the source file

Enable watching for changes in the source file (default = 1). When file watching is on, the file is recompiled automatically when it is modified. This allows you to use an external editor for your file.

### embed `(int, get/set)`

*Embed Source*

Save file with patcher

When enabled, the shader file is saved with its patcher. If the object is loaded in a patch with no `file` argument, embed is enabled by default. If a file argument is provided, embed will be disabled unless explicitly enabled by the user.

### file `(symbol, get/set)`

*File*

Shader description file (JXS)

The shader description file (JXS) to use (default = none)

### verbose `(int, get/set)`

*Verbose*

Verbose output mode

Enables or disables verbose output to the max console window (default = 0).

## See Also

- [external_text_editor](external_text_editor.md)
- [jitter/jxs_file_format](jitter/jxs_file_format.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.material](jit.gl.material.md)
- [jit.gl.pass](jit.gl.pass.md)
