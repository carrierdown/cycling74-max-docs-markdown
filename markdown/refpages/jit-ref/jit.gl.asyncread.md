# jit.gl.asyncread

**Module:** jit · **Category:** Jitter OpenGL

> Read back from an OpenGL framebuffer

Uses Pixel Buffer Objects (PBOs) to perform asynchronous reads of the OpenGL context at high framerates. The performance gain comes from using two pixel buffer objects in tandem to amortize the cost of the read operation over time without blocking other rendering commands from executing as is typically the case when naive methods are used.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: matrix output if enabled
  Outputs a Jitter matrix equivalent in size to `jit.window` object it is reading.
- **1**: dumpout
  Outputs 'get' queries.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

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

### `summary`

## Attributes

### adapt `(int, get/set)`

*Adapt*

Adapt texture dims to input

Adapt the readback texture dimensions to the input texture dimensions (default = 1).

### dim `(int, size 2, get/set)`

*Readback Dimensions*

Readback texture dimensions

Readback texture dimensions, used when `adapt`= 0 (default = 640 480).

### matrixoutput `(int, get/set)`

*Matrix Output*

Output a copy of the frame buffer

Output a copy of the frame buffer (OpenGL render context). The output matrix dimensions adapt to the size of the window.

### mode `(symbol, get/set)`

*Mode*

Reading mode

Sets the reading mode (default = interleaved).

Values:
- `interleaved` — Reads an entire frame into each internal buffer, switching buffers every other frame. In interleaved mode, the readback is delayed for one frame.
- `split` — Reads a single frame in two passes and the output is concurrent.

### out_name `(symbol, get)`

The internal frame buffer name

Returns the name of the internal frame buffer (OpenGL render context).

### texture `(symbol, get/set)`

*Texture*

Sets the texture to readback

Sets the name of the texture to readback. If not set, the readback is performed on the the `drawto` context.

## See Also

- [jit.gl.node](jit.gl.node.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.world](jit.world.md)
