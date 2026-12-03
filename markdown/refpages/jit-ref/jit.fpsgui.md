# jit.fpsgui

**Module:** jit · **Category:** Jitter UI

> FPS meter

Reports timing and matrix or texture information. Currently available reports: fps (frames per second), ms (milliseconds between incoming data), input type, dimensions, planecount, and name.

**Tags:** Jitter, Jitter UI

## Inlets

- **0**: Messages In

## Outlets

- **0**: Passout
- **1**: Dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `anything any-message`

Calculate and display information

Any message sent to the object causes it to calculate fps and ms. The matrix attribute displays show *n/a*.

### `getstate`

Report the matrix state

Sends a sequence of lists describing the incoming matrix's state out the object's right outlet, one line per attribute. Each line listing line takes the form `attribute-name` *attribute-value1* *attribute-value2*... *attribute-valueN*.

### `jit_gl_texture name`

Calculate and display information

Causes the object to calculate fps and ms. The name attribute shows the texture name.

### `(mouse)`

Select the display mode

Clicking with the mouse lets you select the `jit.fpsgui` object's display mode.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Data Background Color*

Data background color

Sets the RGBA values for the data background color of the `jit.fpsgui` object's display.

### bgcolor2 `(float, size 4, get/set)`

*Mode Background Color*

Mode background color

Sets the RGBA values for the mode background color of the `jit.fpsgui` object's display. The `bgcolor2` attribute is mapped to the `elementcolor` style color.

### bordercolor `(atom, get/set)`

TEXT_HERE

### dim `(int, size 32, get)`

Display the current matrix dimensions

Displays the current dimensions of the incoming matrices.

### fps `(float, get)`

Display the current fps

Displays the current fps (frames per second) rate of the incoming matrices.

### htextcolor `(atom, get/set)`

TEXT_HERE

### interval `(int, get/set)`

Sampling period

The sampling period, in milliseconds, used when calculating fps and ms (default = 100)

### mode `(int, get/set)`

*Display Data*

Display mode

Sets the display mode (default = 0 (fps)) 0 = fps 1 = ms 2 = matrix type 3 = matrix dimensions 4 = matrix planecount 5 = matrix name

Default: `0`

Values:
- `fps` — TEXT_HERE
- `ms` — TEXT_HERE
- `type` — TEXT_HERE
- `dim` — TEXT_HERE
- `planes` — TEXT_HERE
- `name` — TEXT_HERE

### ms `(float, get)`

Displays the elapsed time between matrices

Displays the number of milliseconds elapsed between incoming data.

### name `(symbol, get)`

Display the current matrix name

Displays the current name of the incoming matrices.

### planecount `(int, get)`

Display the current matrix planecount

Displays the current planecount of the incoming matrices.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Highlighted text color

Sets the RGBA values for the data text color of the `jit.fpsgui` object's display. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

### timeout `(int, get/set)`

Timer reset interval

The time interval, in milliseconds, after which the timer resets (default = 2000)

### type `(symbol, get)`

Display the current matrix data type

Displays the current data type of the incoming matrices.

### usetimeout `(int, get/set)`

Timeout flag

Sets the timeout flag (default = 1). When the flag is set, use of the `timeout` attribute is enabled.

## See Also

- [jit.matrixinfo](jit.matrixinfo.md)
