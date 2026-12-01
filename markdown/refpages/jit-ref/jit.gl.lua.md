# jit.gl.lua

**Module:** jit · **Category:** Jitter OpenGL

> Script OpenGL and Jitter with Lua.

`jit.gl.lua` provides and interface to both OpenGL and Jitter through the Lua scripting language. `jit.gl.lua` is similar to the `js` object for JavaScript.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: script outlet
- **1**: matrix output if enabled

## Messages

### `int`

Send an int to the msg_int function.

### `float`

Send an int to the msg_float function.

### `list`

Send an int to the msg_list function.

### `anything`

Call a function with arbitrary arguments.

### `call`

Explicitly call a function with arbitrary arguments.

### `closebang`

Called on patcher close

When the closebang message is triggered, `jit.gl.lua` will look for a closebang() function in the currently running Lua script and call it.

### `(mouse)`

Double-click to open Lua editing window

TEXT_HERE

### `loadbang`

Called on patcher load

When the loadbang message is triggered, `jit.gl.lua` will look for a loadbang() function in the currently running Lua script and call it.

### `open`

Open a window for Lua editing

Opens the text window where the object's Lua source file can be edited.

### `read`

Read a Lua script

TEXT_HERE

### `wclose`

Close the editing window

Closes the text window where the object's Lua source file is edited.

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

### `summary`

### `update_node`

## Attributes

### args `(atom, size 16, get/set)`

*Args*

Script arguments

any symbols or numbers can be entered that will be assigned to the Lua variable 'args'. args[1] is the first typed-in argument.

### autowatch `(int, get/set)`

*Autowatch*

Enable autowatching of the loaded script file.

### file `(symbol, get/set)`

*File*

The file to load.

### gc `(int, get/set)`

*GC*

Garbage collection flag.

### inlets `(int, get/set)`

*Inlets*

The number of inlets.

### last_inlet `(int, get)`

*Last Inlet*

The index of the last inlet used.

With scripts with multiple inlets, this attribute tracks what inlet was last used by an incoming message, enabling scripts to generate different behavior depending on what inlet a message is sent to.

### outlets `(int, get/set)`

*Outlets*

The number of outlets.

### path `(symbol, get)`

*Path*

The path of the loaded script.

## See Also

- [lua/jit_gl_lua_color_bindings](lua/jit_gl_lua_color_bindings.md)
- [lua/jit_gl_lua_opengl_bindings](lua/jit_gl_lua_opengl_bindings.md)
- [lua/jit_gl_lua_overview](lua/jit_gl_lua_overview.md)
- [lua/jit_gl_lua_vector_math](lua/jit_gl_lua_vector_math.md)
- [js](js.md)
- [jit.gl.sketch](jit.gl.sketch.md)
