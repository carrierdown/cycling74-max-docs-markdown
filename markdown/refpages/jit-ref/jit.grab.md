# jit.grab

**Module:** jit · **Category:** Jitter Generators, Jitter QuickTime

> Digitize video from an external source

Use the `jit.grab` object to digitize video from any video digitizer and decompress the signal into a Jitter matrix or GL texture.

**Tags:** Jitter, camera

## Inlets

- **0**: bang, messages in

## Outlets

- **0** (matrix / texture): out
- **1** (matrix / texture): dumpout

## Messages

### `int`

Opens and closes the digitizer

Opens and closes the digitizer. See the `open` and `close` messages for more info.

### `close`

Close an open sequence grab component

Closes an open sequence grab component. The component is automatically closed when the object is freed.

### `exportimage filename file-type`

Export the current frame as an image file

Export the current frame as an image file with the name specified by the first argument. The second argument sets the file type (default = png). Available file types are `png`, `tiff`, and `jpeg`. You can use the Max Preferences to [specify a default image resolution](preferences_and_settings#interface) for PNG images.

### `getformatlist`

Report the available digitizer formats

Reports the list of available digitizer formats from the object's right outlet, preceded by the word `formatlist`.

### `getframeratelist`

Report the available digitizer framerates

Reports the list of available digitizer framerates from the object's right outlet, preceded by the word `frameratelist`.

### `getinputlist`

Report all video digitizer inputs

Reports the list of available inputs to the video digitizer from the object's right outlet, preceded by the word `inputlist`. Note that the digitizer must be `open` in order for this method to function.

### `getvdevlist`

Report all available video digitizers

Reports the list of available video digitizers from the object's right outlet, preceded by the word `vdevlist`.

### `open`

Open a sequence grab component

Opens a sequence grab component. A component must be explicitly opened before the `jit.grab` object will began digitizing.

## Jitter Messages

### `clear`

### `exportattrs`

### `importattrs`

### `outputmatrix`

## Attributes

### adapt `(int, get/set)`

*Adapt*

Adapt output matrix dimensions to native device dimensions.

Adapt output matrix dimensions to native device dimensions. Enabled by default if no `dim` specified.

### automatic `(int, get/set)`

*Automatic*

Enable automatic matrix output.

Enable automatic matrix output when bound to `jit.world`.

### colormode `(symbol, get/set)`

*Colormode*

Color encoding for output matrix

The output matrix's color encoding (default = argb)

Values:
- `monochrome` — TEXT_HERE
- `argb` — ARGB (alpha, red, green, blue) colormode
- `uyvy` — UYVY (YUV 4:2:2 packed) colormode

### drawto `(symbol, get/set)`

*Drawto*

Render context name

A render context name, used when `output_texture` is enabled.

### dstrect `(int, size 4, get/set)`

*Dest Rect*

The portion of the output matrix used for decompressing media to the internal matrix. (default = 0 0 (matrix width) (matrix height))

The portion of the output matrix used for decompressing media to the internal matrix. (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the viewing area of the output matrix.

### engine `(symbol, get/set)`

*Engine*

Video engine backend.

Video engine backend. This argument can only be set in the max box. If not specified, it is determined by the Video Engine Max preference. As of this writing, possible values include `avf` (Mac only), `qt`, and `viddll`.

### format `(int, get/set)`

*Format*

Video format selection

The video digitizer format selection (default = digitizer-specific). For a list of supported formats, send the message `getformatlist`.

### framerate `(float, get/set)`

*Frame Rate*

Video digitizer frame rate

The video digitizer frame rate (default = digitizer-specific). The digitizer has to be closed and re-opened before changes to `framerate` take effect.

### framereport `(int, get/set)`

*Frame Report*

Frame reporting flag

Frame reporting flag (default = 0) When enabled, the message `framecalc` will be sent from the rightmost outlet of the `jit.grab` object as each frame is processed, followed by the number of milliseconds spent doing so.

### input `(int, get/set)`

*Input*

Current video digitizer input

The current video digitizer input (default = digitizer-specific)

### interp `(int, get/set)`

*Interp*

Image interpolation flag

Image interpolation flag (default = 0)

### output_texture `(int, get/set)`

*Output Texture*

Enable OpenGL texture output

Enable OpenGL texture output (default = 0). When enabled an OpenGL texture is output instead of a Jitter matrix. The object's `drawto` attribute must be set to a valid gl context. An RGBA texture is output using the movie's native dimensions. When enabled, the following attributes have no effect: `adapt` `colormode` `dim` `dstrect` `srcrect` `usedstrect` `usesrcrect`

### srcrect `(int, size 4, get/set)`

*Source Rect*

Source Rect

The portion of the capture matrix to copy to the internal matrix. (default = 0 0 1 1) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are in pixels and relative to the top left corner of the incoming matrix.

### texture_name `(symbol, get/set)`

*Texture Name*

Output texture name

Output texture name, when `output_texture` is enabled.

### unique `(int, get/set)`

*Unique*

Unique frame filter flag

Unique frame filter flag (default = 0 (disabled)) When the flag is set, only new frames from the digitizer are output when the object receives a bang. If no new frame has been received from the digitizer, the `jit.grab` object will not respond to the bang.

### uniqueid `(symbol, get/set)`

*Unique ID*

Unique ID of current device

The unique ID string for the currently selected video device, as generated by the video engine. This attribute helps distinguish between devices with the same name in systems with multiple video devices. The ID remains consistent across application launches and system reboots.

### usedstrect `(int, get/set)`

*Use Dest Rect*

Destination rect flag

Destination rect flag (default = 0) When the flag is set, the `dstrect` attributes are used when copying an input matrix to the internal matrix.

### usesrcrect `(int, get/set)`

*Use Source Rect*

Source rect flag

Source rect flag (default = 0) When the flag is set, the `srcrect` attributes are used when copying an input matrix to the internal matrix.

### vdevice `(int, get/set)`

*Vdevice*

Current video digitizer

The current video digitizer (default = 0)

## See Also

- [jit.qt.movie](jit.qt.movie.md)
- [jit.qt.record](jit.qt.record.md)
