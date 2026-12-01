# jit.movie

**Module:** jit · **Category:** Jitter Generators

> Play a movie file

The `jit.movie` object plays and manipulates movie files. It comes in two forms: jit.movie, which outputs matrices, and jit.gl.movie, which outputs [OpenGL textures](jitter/textures). The OpenGL version is recommended for smoother playback and better performance.

This document refers to the avf engine version of `jit.movie`. The avf backed `jit.movie` is asynchronous when seeking (e.g. setting the `time` attribute or using the `frame` or `jump` messages). This means that the frame output immediately following a seek request is not guaranteed to be correct. Users requiring exact frame timing must use the `seeknotify` message output from the object's dump outlet to trigger frame output. As of Max 8.1.2 avf `jit.movie` natively supports playback of [Hap](https://hap.video) encoded movie files, and there is no longer a need to install a separate package for hap playback.

**Tags:** Jitter

## Inlets

- **0**: bang, messages in

## Outlets

- **0** (matrix / texture): out
- **1** (matrix / texture): dumpout

## Messages

### `(drag)`

Load a compatible media file

### `asyncread src-name?`

Read a movie from a disk file asynchronously

Asynchronously reads a movie from a disk file, if possible. If no argument is present a file selection dialog will be presented to choose a file. Any argument is assumed to be a local file name. At this time, asynchronous reading is not supported for URL-based movies

### `cancelframedump`

Stop the frame dump process

Stops the frame dump process. See `framedump`.

### `dispose`

Close the currently loaded movie

### `frame frame-number`

Jump to a frame number

Jump to a frame number. See the above Discussion for information on using `seeknotify` with this message.

### `frame_coarse`

Jump to a frame number (inaccurate but fast)

TEXT_HERE

### `framedump start-frame end-frame frame-skip`

Do a framedump

Commences a framedump, in which the movie will start from a frame specified by *start-frame* (the default is 0) and automatically output frames in sequence (no `bang` or `outputmatrix` message is necessary) up to the frame specified by *end-frame*, skipping *frame-skip* frames between each frame. The default values are 0 for the start frame, and the total framecount of the movie for the end frame. The default *frame-skip* value is 1. During operation, the message `framedump *current_frame*` is sent out the right outlet before each frame has been output. When finished, the message `framedump done` is output.

### `jump frame-offset`

Jump to a relative movie frame

Jump to a relative movie frame. See the above Discussion for information on using `seeknotify` with this message.

### `jump_coarse`

Jump to a relative movie frame (inaccurate but fast)

TEXT_HERE

### `read src-name?`

Read a movie from a disk file/URL/clipboard

Reads a movie from a disk file, URL or the clipboard. If no argument is present a file selection dialog will be presented to choose a file. If the argument is parseable as a URL, the object will attempt to load a movie from that location. Otherwise, an argument is assumed to be a local file name. If `autostart` is enabled, the movie will begin playing at once.

### `start`

Start movie playback

Starts movie playback at the current `rate` from the current time value specified by `time`.

### `stop`

Stop movie playback

Stops movie playback. `rate` is unaffected).

## Jitter Messages

### `clear`

### `exportattrs`

### `importattrs`

### `outputmatrix`

## Attributes

### adapt `(int, get/set)`

*Adapt*

Adapt output matrix dimensions to movie size flag

### automatic `(int, get/set)`

*Automatic*

Enable automatic matrix output.

Enable automatic matrix output when bound to `jit.world`.

### autostart `(int, get/set)`

*Auto start*

Autoplay on movie open flag

Autoplay on movie open flag (default = 1)

### colormode `(symbol, get/set)`

*Colormode*

Output matrix's color encoding

The output matrix's color encoding.

Values:
- `argb` — ARGB (alpha, red, green, blue) colormode
- `uyvy` — UYVY (YUV 4:2:2 packed) colormode

### drawto `(symbol, get/set)`

*Drawto*

Render context name

A render context name, used when `output_texture` is enabled.

### dstrect `(int, size 4, get/set)`

*Dest Rect*

The portion of the output matrix written to by the input frame

The portion of the output matrix used for decompressing media to the internal matrix (default = 0 0 (matrix width) (matrix height)) The bounds of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top-left corner of the viewing area of the output matrix.

### duration `(int, get)`

*Duration*

Movie duration

The duration of the movie.

### engine `(symbol, get/set)`

*Engine*

Video engine backend.

Video engine backend. This argument can only be set in the max box. If not specified, it is determined by the Video Engine Max preference. As of this writing, possible values include `avf` (Mac only), `qt` and `viddll`.

### fps `(float, get)`

*Frames Per Second*

Internal FPS for the movie

The approximate calculation of the movie's internal FPS rate.

### framecount `(int, get)`

*Frame Count*

Number of frames in the movie

### framereport `(int, get/set)`

*Frame Report*

Frame reporting flag

Frame reporting flag (default = 0). When enabled, the message `framecalc` will be sent from the rightmost outlet of the `jit.movie` object as each frame is processed, followed by the number of milliseconds spent doing so.

### interp `(int, get/set)`

*Interp*

Output interpolation flag

### loop `(int, get/set)`

*Loop*

Looping mode

Looping mode (default = 1 (start to end))

Values:
- `off` — no looping
- `normal` — normal looping (start to end)
- `palindrome` — palindrome looping (start to end to start to....)
- `playback-limits` — no looping, but use looppoints to define playback limits
- `seamless` — seamless looping of entire file (`looppoints` ignored, see `seamless_loopcount`)

### loopend `(int, get/set)`

*Loop End*

Loop point end for movie

The movie loop point end. Time is specified as `time` values.

### looppoints `(int, size 2, get/set)`

*Loop Points*

Movie loop points

The movie loop points. Time is specified as `time` values.

### looppoints_ms `(int, size 2, get/set)`

*Looppoints Milliseconds*

Movie loop points in milliseconds

TEXT_HERE

### looppoints_secs `(float, size 2, get/set)`

*Looppoints Seconds*

Movie loop points in seconds

TEXT_HERE

### loopreport `(int, get/set)`

*Loop Report*

Loop notification flag

Loop notification flag (default = 0). When enabled, the `jit.movie` object will send the message `loopnotify` when the playing movie passes the loop point. In palindrome looping mode, the message will be sent at both the beginning and the end of the movie.

### loopstart `(int, get/set)`

*Loop Start*

Movie loop point start

The movie loop point start. Time is specified as `time` values.

### milliseconds `(int, get)`

*Milliseconds*

Movie duration in milliseconds

TEXT_HERE

### movie_dim `(int, get)`

*Movie Dim*

Native movie dimensions

### moviedim `(int, size 2, get)`

*Movie Dim*

Native movie dimensions

### moviefile `(symbol, get/set)`

*Movie File*

Load a movie file from disk

### moviename `(symbol, get)`

*Movie Name*

Movie file name

Identifies the file name of a movie (Note: setting this attribute does not load a movie file).

### moviepath `(symbol, get)`

*Movie Path*

Fully specified path on disk for the movie

The movie's fully-specified path on disk, if the movie has a disk-file (Note: setting this attribute does not load a movie file).

### output_texture `(int, get/set)`

*Output Texture*

Enable OpenGL texture output

Enable OpenGL texture output (default = 0). When enabled an OpenGL texture is output instead of a Jitter matrix. The object's `drawto` attribute must be set to a valid gl context. An RGBA texture is output using the movie's native dimensions. When enabled, the following attributes have no effect: `adapt` `colormode` `dim` `dstrect` `srcrect` `usedstrect` `usesrcrect`

### position `(float, get/set)`

*Position*

Current normalized position

Current playback position, normalized between 0. and 1. See the above Discussion for information on using `seeknotify` when setting this attribute.

### rate `(float, get/set)`

*Rate*

Set playback speed

Set playback speed for a movie. (1.0 = original speed, 0.5 = half-speed, etc).

### seamless_loopcount `(int, get/set)`

*Seamless Loop Count*

Seamless Loop Count

Number of instances to add to the seamless `loop` composition (default = 32). Seamless mode looping enables an avf only feature where the entire file is added `seamless_loopcount` number of times to a virtual media composition. When enabled, looping media should exhibit less of a playback stutter when the playhead returns to the start of the file. This mode only allows forward playback looping of the entire file (`looppoints` are ignored), and is geared more towards temporal compression codec playback, such as h264. Increasing this value adds more instances to the composition, but may impact load time and memory usage.

### seconds `(float, get)`

*Seconds*

Movie duration in seconds

The movie duration in seconds.

### srcrect `(int, size 4, get/set)`

*Source Rect*

The portion of the input matrix used when copying an input matrix to the internal matrix

The portion of the movie to decompress into a matrix (default = 0 0 (movie width) (movie height)). The bounds of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top-left corner of the viewing area of the movie.

### texture_name `(symbol, get/set)`

*Texture Name*

Output texture name

Output texture name, when `output_texture` is enabled.

### time `(int, get/set)`

*Time*

Current time in the movie

The current time in the movie. Time is specified as `time` values. See the above Discussion for information on using `seeknotify` when setting this attribute.

### time_ms `(int, get/set)`

*Time Milliseconds*

Current playback time in milliseconds

Current playback time in milliseconds. See the above Discussion for information on using `seeknotify` when setting this attribute.

### time_secs `(float, get/set)`

*Time Seconds*

Current playback time in seconds

Current playback time in seconds. See the above Discussion for information on using `seeknotify` when setting this attribute.

### timescale `(int, get)`

*Timescale*

Movie timescale

The timescale for the movie (default = 600, but movie-dependent)

### unique `(int, get/set)`

*Unique*

Unique frame filter flag

Unique frame filter flag (default = 0 (disabled)). When the flag is set, only new frames from the movie are output when the object receives a bang. If no new frame has been decompressed, the `jit.movie` object will not respond to the bang.

### usedstrect `(int, get/set)`

*Use Dest Rect*

Destination rect flag

Destination rect flag (default = 0). When the flag is set, the `dstrect` attributes are used when copying an input matrix to the internal matrix.

### usesrcrect `(int, get/set)`

*Use Source Rect*

Source rect flag

Source rect flag (default = 0). When the flag is set, the `srcrect` attributes are used when copying an input matrix to the internal matrix.

### vol `(float, get/set)`

*Volume*

Movie sound volume

## See Also

- [jitter/textures?panchor=texture-output](jitter/textures?panchor=texture-output.md)
- [jitter/video_engine](jitter/video_engine.md)
- [jit.movie~](jit.movie~.md)
- [jit.playlist](jit.playlist.md)
- [jit.grab](jit.grab.md)
- [jit.record](jit.record.md)
- [jit.pwindow](jit.pwindow.md)
- [jit.window](jit.window.md)
- [jit.world](jit.world.md)
- [jit.gl.texture](jit.gl.texture.md)
