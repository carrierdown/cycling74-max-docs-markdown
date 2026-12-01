# jit.scope

**Module:** jit · **Category:** Jitter UI

> Visual matrix analysis tools

`jit.scope` lets you visually inspecting matrix values and display them as waveform, vectorscope, histogram or parade visual data.

**Tags:** Jitter UI

## Inlets

- **0**: (Matrix) In

## Outlets

- **0**: (Matrix) Out
- **1**: Dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current matrix

Outputs the current matrix.

### `jit_matrix window-size`

Display the input matrix by scaling to the window size

Displays the input matrix by scaling to the window size.

### `(mouse)`

Click to display a line trace and numerical cursor

Clicking with the mouse will display a horizontal or vertical line trace and numerical cursor.

## Attributes

### accum `(int, get/set)`

Sets the amount of data, per pixel, to accumulate for display

Sets the amount of data, per pixel, to accumulate for display.

Default: `25`

### accum_desat `(float, get/set)`

Display desaturation for parade mode

When the `jit.scope` object is set to parade mode, this attribute sets the desaturation for the display (expressed as a float in the range 0. 1.0).

Default: `0.35`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of the object in RGBA format

### border `(atom, get/set)`

TEXT_HERE

### colormode `(symbol, get/set)`

Color mode

Sets the color mode. The options are: argb (the default) uyvy

Default: `argb`

Values:
- `argb` — TEXT_HERE
- `uyvy` — TEXT_HERE

### dstrect `(int, size 4, get/set)`

Portion of output matrix written to by the input frame

Specifies the portion of the output matrix written to by the input frame (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the object's viewing area.

### graphcolor `(float, size 4, get/set)`

*Graph Color*

Graph Color

Sets the Graph Color in RGBA format. The `graphcolor` attribute is mapped to the `elementcolor` style color.

### graphmode `(symbol, get/set)`

Histogram display mode

When the `jit.scope` object is set to histogram mode, this attribute sets the data to be displayed. The options are: luminance: displays a luminance (monochrome) display of histogram values rgb: displays an overlaid set of histograms for R, G, and B values.

Default: `luminance`

Values:
- `luminance` — TEXT_HERE
- `rgb` — TEXT_HERE

### hgraphcolor `(float, size 4, get/set)`

*Cursor Color*

Graph color (hover)

Sets the Graph Color displayed on hover in RGBA format. The `hgraphcolor` attribute is mapped to the `selectioncolor` style color.

### hpopupbackgcolor `(atom, get/set)`

Popup highlight background color

Sets the Popup Highlight Background Color in RGBA format.

### hpopupcolor `(atom, get/set)`

Popup highlight text color

Sets the Popup Highlight Text Color in RGBA format.

### interp `(int, get/set)`

Interpolation flag

Interpolation flag (default = 0) When the flag is set, the incoming matrix is interpolated when scaling to display.

Default: `0`

### mode `(symbol, get/set)`

Display mode

Sets the display mode of the `jit.scope` object. The modes are: waveform: signal values (y) plotted over time (x) vectorscope: an x-y plot of two signals histogram: a plot of the disbribution of values for an input signal parade: a scrolling display of R, G, and B values shown on a single screen

Default: `waveform`

Values:
- `waveform` — TEXT_HERE
- `vectorscope` — TEXT_HERE
- `histogram` — TEXT_HERE
- `parade` — TEXT_HERE

### planemap `(int, size 4, get/set)`

Plane mapping

Sets input plane to output plane mapping (default = 0 1 2 3...)

### popupbackgcolor `(atom, get/set)`

TEXT_HERE

### popupcolor `(atom, get/set)`

TEXT_HERE

### size `(int, size 2, get/set)`

Window size

Sets the window size (width and height) (default = 320 240)

### srcrect `(int, size 4, get/set)`

Portion of input matrix used when copying an input matrix

Specifies Specifies the portion of the input matrix used when copying an input matrix to the internal matrix. (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the viewing area of the input matrix.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [jit.grab](jit.grab.md)
- [jit.histogram](jit.histogram.md)
- [jit.movie](jit.movie.md)
