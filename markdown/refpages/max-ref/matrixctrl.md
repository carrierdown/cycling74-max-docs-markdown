# matrixctrl

**Module:** max · **Category:** U/I

> Matrix switch control

Provides a user interface control containing a group of cells in a grid. Cell states can either be on/off or incremental steps. This object is especially useful for controlling the `matrix~` object.

`matrixctrl` is a user interface object that consists of a rectangular grid of switch-like controls called cells. All of the cells in a `matrixctrl` object have the same appearance and behavior. Each cell has two or more states. By default, the cells have two states, representing "off" and "on." You can create cells with any number of states. Clicking on a cell increases its state by one. After a cell reaches its last state, it returns to its zero state when clicked again--thus, a cell with only two states will toggle back and forth between these states with each mouse click. `matrixctrl` was originally constructed to control the MSP object `matrix~`, but is useful for other user interface applications, such as groups of switches, groups of visual indicators, and drum-machine-oriented sequencers. Note: The `matrixctrl` object customarily uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows, we recommend that you install QuickTime and choose a complete install of all optional components to work with images other than PNG or PICT files.

**Tags:** Max, U/I

## Inlets

- **0**: bang Outputs All Cells, list Sets Cells

## Outlets

- **0**: Cell Value (Column, Row, Value)
- **1**: Row/Column Values As list

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output all cell states

`bang` causes `matrixctrl` to dump its current state in lists of three values for each cell pair, in the format horizontal-coordinate vertical-coordinate value

### `list values`

Set a group of cell states

A list of ints sets cells in the `matrixctrl` object using the format <horizontal-coordinate vertical-coordinate value>. Multiple triplets of values can be used to set more than one cell. Coordinates for the cells start at 0 in the upper-left hand corner and the values for each cell start at 0 and go up to the value range minus one, set by the object's inspector. Substituting the symbols `inc` and `dec` in place of the value will increment or decrement that cell coordinate by a value of one. Changing the cell state with a list causes the list to be output from `matrixctrl`.

### `bkgndpicture filename`

Set background image (obsolete)

This is a legacy message - it has been superseded by the `bkgndpict` attribute.

### `cellpicture filename`

Set cell image (obsolete)

This is a legacy message - it has been superseded by the `cellpict` attribute.

### `clear`

Clear all cell states

The word `clear` will set the value of all cells to 0.

### `dictionary dictionary name`

Set cell states

The word `dictionary` followed a symbol naming a Max dictionary object, replaces all existing cell states with the ones in the dictionary. If the dictionary has no cell states, the existing connections are cleared. The format of the dictionary is an entry named "connections" containing an array of dictionaries, each one with entries for "in" (row), "out" (column), and "gain" (cell value).

### `disable coordinates`

Disable cells for editing

Performs the same as `disablecell`.

### `disablecell coordinates`

Disable cells for editing

The word `disablecell`, followed by a list of number pairs which specify the horizontal and vertical coordinates of a cell or cells, sets the designated cell or cells so that they do not respond to mouse clicks. The `disablecell` message expects at least one pair of numbers, but more may be added to disable multiple cells (e.g., `disable 0 0 3 4 9 12`). Although disabled cells will ignore mouse clicks, their values can be set using messages.

### `enablecell coordinates`

Enable a disabled cell

The word `enablecell`, followed by a list of number pairs which specify the horizontal and vertical coordinates of a cell or cells, will set any designated cell or cells which have been disabled using the `disablecell` message to respond to mouse clicks again. The `enablecell` message expects at least one pair of numbers, but more may be added to enable multiple cells (e.g., `enable 1 1 1 2 2 2`).

### `getcolumn column`

Get all cell states in one column

The word `getcolumn`, followed by a number, sends the values of the cells in the column designated by the number out its right outlet. Column numbers start at 0.

### `getrow row`

Get all cell states in one row

The word `getrow`, followed by a number, sends the values of the cells in the row designated by the number out its right outlet. Row numbers start at 0.

### `(mouse)`

Set cell state

A mouse click on a cell will increase its value by one. Values in `matrixctrl` will wrap back to 0 once they have reached their maximum possible state. Dragging across several cells will set their values to that of the first cell clicked. Dragging across cells while holding down the Shift key will allow you to drag in straight horizontal or vertical lines only.

### `readanybkgnd filename`

Read any file for a background image

The word `readanybkgnd` followed by the name of a file will read any type of file into the `matrixctrl` object and attempt to interpret it as a background image.

### `readanycell filename`

Read any file for a cell image

The word `readanycell` followed by the name of a file will read any type of file into the `matrixctrl` object and attempt to interpret it as a cell image.

### `set input`

Set cell states with no output

The word `set`, followed by a list as described above, changes the state of `matrixctrl` without echoing the values to the output.

## Attributes

### active `(int, get/set)`

*Enabled*

Respond to mouse clicks

Toggles `matrixctrl` to ignore or respond to mouse clicks, respectively. By default, `matrixctrl` responds to mouse clicks.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### autosize `(int, get/set)`

*Autosize to Rows & Columns*

Automatic resizing

Toggles automatically resizing to rows and columns for the `matrixctrl` object's display area when a cell picture is added.

Default: `0`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the default background color in RGBA format.

### bkgndpict `(symbol, get/set)`

*Background Image File*

Background image

Designates the graphics file that the `matrixctrl` object will use for the matrix background image. By convention, the `matrixctrl` object uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows and want to to work with images other than PNG or PICT files, we recommend that you install QuickTime and choose a complete install of all optional components. The symbol used as a filename must either be the name of a file in Max's current search path, or an absolute pathname for the file (e.g. " `MyDisk:/Documents/UI Pictures/CoolBkgnd.png`"). The word `bkgndpicture` by itself puts up a standard Open Document dialog box.

Default: `<default>`

### cellpict `(symbol, get/set)`

*Cell Image File*

Cell image

Designates the graphics file that the `matrixctrl` object will use for each cell. By convention, the `matrixctrl` object uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows and want to to work with images other than PNG or PICT files, we recommend that you install QuickTime and choose a complete install of all optional components. The symbol used as a filename must either be the name of a file in Max's current search path, or an absolute pathname for the file (e.g. " `MyDisk:/Documents/UI Pictures/Cell.png`").

Default: `<default>`

### clickedimage `(int, get/set)`

*Has Clicked Image*

Clicked cell flag

Specifies that the graphics file used by the `matrixctrl` object contains an additional image to be displayed when a cell is clicked.

Default: `1`

### clickvalue `(atom_long, get/set)`

*Click Value*

Click value mode

Toggles the click value mode. If the `clickvalue` message is followed by a zero or a positive number, clicking on a cell sets its value to the given number. If `clickvalue` is followed by a negative number, the matrixctrl object reverts to its default behavior in which clicking a cell increments its value. The `clickvalue` message allows the use of the `matrixctrl` object to create grid editors by creating graphics files which contain a sequence of images, each of which is assigned to a different value; as you click through the sequence of images, the cell image will change to reflect velocity, note, etc.

Default: `-1`

### color `(float, size 4, get/set)`

*Cell Color On*

Cell Color On

Sets the default color for a cell in the "on" state in RGBA format.

### columns `(atom_long, get/set)`

*Number of Columns*

Number of columns

Sets the number of columns in the `matrixctrl` object's display.

Default: `8`

### dialmode `(int, get/set)`

*Dial Mode*

Dial Mode

Determines how individual cells in `matrixctrl` are activated and if cell values are stored as integers or floats. The default is 0 (off).

Default: `0`

Values:
- `Off` — Allows cells within the matrix to react to a simple click.
- `Indexed` — Allows the object to behave like a matrix of dials where a cell will need to be clicked and dragged on to change its value.
- `Gain` — Similar to Indexed mode, Gain causes the object to behave like a matrix of dials where a cell will need to be clicked and dragged on to change its value. However, this mode is for float gain tracking, where cell values are stored as floats.

### dialtracking `(int, get/set)`

*Dial Tracking Distance*

Dial mode mouse tracking

Sets whether or not the `matrixctrl` object will use vertical mouse tracking while it is in `dialmode`.

Default: `0`

### elementcolor `(float, size 4, get/set)`

*Cell Color Off*

Cell Color Off

Sets the default color for a cell in the "off" state in RGBA format.

### horizontalmargin `(atom_long, get/set)`

*Horizontal Margin*

Horizontal margin

Sets a horizontal margin (in pixels) between the outermost cells and the edge of the matrixctrl object's bounding box.

Default: `1`

### horizontalspacing `(atom_long, get/set)`

*Horizontal Spacing*

Horizontal spacing

Sets the horizontal distance (in pixels) between adjacent cells in the matrixctrl object.

Default: `0`

### imagemask `(int, get/set)`

*Has Image Mask*

Image mask flag

Specifies that the `matrixctrl` cell graphics file has additional rows of images for use as image masks. This attribute is present for legacy support - it has been superseded by the use of alpha channels in images.

Default: `0`

### inactiveimage `(int, get/set)`

*Has Inactive Image*

Inactive image flag

Specifies that the `matrixctrl` cell graphics file has additional rows of images for use in an inactive state (set with an `active 0` message).

Default: `1`

### invisiblebkgnd `(int, get/set)`

*Invisible Background*

Background invisible

Specifies that the `matrixctrl` will be drawn without a background image, and its cells will be superimposed over any underlying Max objects. `invisiblebkgnd 0` disables this feature.

Default: `0`

### one/column `(int, get/set)`

*One Non-Zero Cell Per Column*

One Non-Zero Cell Per Column

TEXT_HERE

Default: `0`

### one/matrix `(int, get/set)`

*One Non-Zero Cell Per Matrix*

Single cell-per-matrix mode

Toggles only allowing one cell in the entire object to have a non-zero state. Setting any other cell in the matrix to a non-zero state causes any other non-zero cells to change to the zero state. `one/matrix 0` removes this constraint.

Default: `0`

### one/row `(int, get/set)`

*One Non-Zero Cell Per Row*

Single cell-per-row mode

Toggles only allowing one cell per row to have a non-zero state. Setting any cell in a row to a non-zero state causes any other non-zero cells to change to the zero state. `one/row 0` removes this constraint.

Default: `0`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### range `(atom_long, get/set)`

*Cell Range*

Number of cell states

Sets the number of possible states each cell can have. It must be set to a value of at least 2 (for states 0 and 1).

Default: `2`

### rows `(atom_long, get/set)`

*Number of Rows*

Number of rows

Sets the number of rows in the `matrixctrl` object's display.

Default: `4`

### scale `(int, get/set)`

*Scale When Resized*

Graphic scaling flag

Toggles scaling graphics when the `matrixctrl` object's display area is resized.

Default: `1`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### verticalmargin `(atom_long, get/set)`

*Vertical Margin*

Vertical margin

Sets a vertical margin (in pixels) between the outermost cells and the edge of the matrixctrl object's bounding box.

Default: `1`

### verticalspacing `(atom_long, get/set)`

*Vertical Spacing*

Vertical spacing

Sets the vertical distance (in pixels) between adjacent cells in the `matrixctrl` object.

Default: `0`

## See Also

- [crosspatch](crosspatch.md)
- [dial](dial.md)
- [kslider](kslider.md)
- [matrix~](matrix~.md)
- [pictctrl](pictctrl.md)
- [pictslider](pictslider.md)
- [router](router.md)
- [rslider](rslider.md)
- [slider](slider.md)
- [ubutton](ubutton.md)
