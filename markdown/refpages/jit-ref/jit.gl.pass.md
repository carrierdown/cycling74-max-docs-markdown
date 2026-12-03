# jit.gl.pass

**Module:** jit · **Category:** Jitter Code Generation

> Render scene passes with shader processing

The `jit.gl.pass` object encapsulates processing of one or more sub-passes. A sub-pass consists of a single frame of gl, and post-processing shader, and is defined in a xml pass description file (JXP). Complex scene-processing hierarchies can be obtained by chaining multiple `jit.gl.pass` objects.

For a detailed discussion of the JXP file format see the [Render Passes](jitter/render_passes.md) user guide. For an example of creating custom pass effects, see the pass.custom.effects example patch. Read in JXP files by their pass name using @fxname. This is not the same as the filename, and is determined by the pass name in the JXP file. Below are included <pass> effects linking to corresponding examples: atmospheric - Atmospheric scattering and ground fog bloom-hq - Produce atmospheric light extending along the borders of bright areas fxaa - Fast approximate anti aliasing gamma - Tone mapping, gamma correction and dithering noise pass motionblur-hq - Blur effect based on pixel velocity motionglitch - Data mosh type glitch effects smear - Pixel smearing effect ssao - Screen-space ambient occlusion ssr - Screen-space reflection approximation tonemap - Modify tonal value of pixels tssao-gi - Temporal screen-space ambient occlusion with global illumination tssao-gi-ssr - Temporal screen-space ambient occlusion with global illumination and screen-space reflections dof-hq - High quality depth of field with bokeh parameters and auto-focus taa - Temporal anti aliasing gi - Global illumination via ReSTIR vignette - Cinematic vignette grain - Film grain

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: texture output
- **1**: connect to child jit.gl.pass objects
- **2**: dumpout

## Messages

### `anything`

Dynamic attributes

Get and set dynamic attributes generated from sub-pass shader parameters.

### `(drag)`

Drag and drop a.jxp file

### `(mouse)`

Open the JXP file

### `open`

Open the JXP file

### `param`

Sets the given shader parameter with the given atom values as defined in a JXS (Jitter shader)

Sets the given shader parameter with the given atom values as defined in a JXS (Jitter shader) file.

### `read`

Load a JXP file from disk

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

### amount `(float, size 4, get/set)`

Amount of blend in default pass effect

This attribute is only used by the default pass effect to control the blending amount.

### autowatch `(int, get/set)`

*Autowatch Source*

Enable watching for changes in the source file

Enable watching for changes in the source file (default = 1). When file watching is on, the file is recompiled automatically when it is modified. This allows you to use an external editor for your file.

### child `(symbol, get/set)`

*Child*

Child jit.gl.pass name

The child jit.gl.pass name (default = none). Set automatically by patchcord connection, and manually by providing a valid jit.gl.pass object name.

### embed `(int, get/set)`

*Embed Source*

Save file with patcher

When enabled, the shader file is saved with its patcher. If the object is loaded in a patch with no `file` argument, embed is enabled by default. If a file argument is provided, embed will be disabled unless explicitly enabled by the user.

### depth_drawto `(symbol, get)`

*Depth Drawto*

Depth drawto context name

Depth drawto gl context name. Unless set by user, depth_drawto equals `drawto`

### file `(symbol, get/set)`

*File*

JXP file name

JXP file name (default = none)

### fxname `(symbol, get/set)`

*FX Name*

Load a named pass effect

Load a named pass effect. Several built-in pass effects are available to load from this menu, listed below. Custom pass effects from Packages can also be loaded. The *jxp* files for these effects must be located in a *media/jitter/passes* folder inside the package folder. Toggling `fxname` will override the `file` attribute.

Values:
- `atmospheric` — TEXT_HERE
- `bloom` — TEXT_HERE
- `bloom-tonemap` — TEXT_HERE
- `bloom-hq` — TEXT_HERE
- `depth` — TEXT_HERE
- `depth2pass` — TEXT_HERE
- `dof` — TEXT_HERE
- `dof-hq` — TEXT_HERE
- `fxaa` — TEXT_HERE
- `gamma` — TEXT_HERE
- `grain` — TEXT_HERE
- `motionblur-hq` — TEXT_HERE
- `motionblur` — TEXT_HERE
- `motion-gauss-blur` — TEXT_HERE
- `motionglitch` — TEXT_HERE
- `motionglitch-ext` — TEXT_HERE
- `gi` — TEXT_HERE
- `smear` — TEXT_HERE
- `ssao` — TEXT_HERE
- `ssao-gl2` — TEXT_HERE
- `ssr` — TEXT_HERE
- `taa` — TEXT_HERE
- `tonemap` — TEXT_HERE
- `tssao-gi-ssr` — TEXT_HERE
- `tssao-gi` — TEXT_HERE
- `vignette` — TEXT_HERE

### out_name `(symbol, get)`

*Out Name*

Output texture name

Output texture name (default = UID). If there is a name collison then the UID will be appended to the name that is in conflict.

### quality `(symbol, get/set)`

*Quality*

Texture quality

Internal texture quality (deault = med). Changeing quality changes the `type` attribute of internal `jit.gl.texture` objects.

Values:
- `med` — type = float16
- `hi` — type = float32

## See Also

- [external_text_editor](external_text_editor.md)
- [jitter/render_passes](jitter/render_passes.md)
- [jit.gl.node](jit.gl.node.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.pix](jit.gl.pix.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.camera](jit.gl.camera.md)
- [jit.gl.light](jit.gl.light.md)
