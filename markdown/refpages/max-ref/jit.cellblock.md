# jit.cellblock

**Module:** max · **Category:** U/I

> Edit rows and columns of data

Provides storage, viewing and editing of two-dimensional data. The format is similar to the "grid" display tools found in many other development environments. The current cell location, format, display and contents within `jit.cellblock` can be set with the mouse or by using Max messages.

**Tags:** Max, Jitter UI, U/I

## Inlets

- **0**: anything in, bang outputs value
- **1** (list): sync input

## Outlets

- **0** (list): column, row and value
- **1** (list): edit values for cell
- **2** (list): sync output
- **3** (list): dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current cell contents

Sends the contents out the object's left outlet, and sends a message through the third outlet in the form set value-list.

### `list column row`

Select a cell

Selects a cell within the cellblock. The message list col-number row-number is equivalent to the message select col-number row-number.

### `append input`

Append data to a cell

The word `append`, followed by a data element or a list of elements, will add the specified valid Max data to the contents of the currently selected cell.

### `cell column row setting value`

Control the appearance of a cell

The `cell` message allows you to control the appearance of a single cell within the cellblock. Using the `cell` message will override changes for both row and col message.

### `clear option?`

The clear message removes data from the cellblock.

The `clear` message removes data from the cellblock. The message `clear`<col-number row-number> clears the contents of the specified cell. `clear all` will clear the entire contents of the cellblock. The message `clear current` will clear the contents of the currently selected cell(s). The `clear` message with no arguments is equivalent to the message `clear current`.

### `col column setting value`

Control the appearance of a column

The col message allows you to control the appearance of a single column within the cellblock. Using the col message to override color settings will override any color changes made with the row message. Using the cell message will, however, override color changes for both col and row messages.

### `deref`

Remove reference to a coll

Disconnects a `jit.cellblock` object from any attached `coll` objects.

### `dump`

Output all non-empty cell contents

Sends a listing of the contents of all non-empty cells out the object's left outlet, one line per cell. Each output line takes the form col-number row-number cell-contents.

### `jit_deref`

Remove reference to a jit.matrix

The message `jit_deref` will dereference the currently referenced `jit.matrix` object.

### `jit_matrix name`

Create reference to a jit.matrix

The message `jit_matrix` will cause the `jit.cellblock` object's display/edit to directly reference the received `jit.matrix` rather than maintaining its own data structure.

### `mode operational-mode`

Set operational modes

### `plane input`

Select a jit.matrix plane to display

The word `plane` followed by an integer that specifies a numbered plane in a `jit.matrix` object, will display that plane. The special message `plane -1` will display all four planes of an RGBA `jit.matrix` object simultaneously.

### `prepend input`

Prepend data to a cell's contents

Adds the specified valid Max data to the beginning of the currently selected cell contents.

### `read filename?`

Read cellblock contents from a file

Opens and reads the contents of a cellblock file from disk if a filename is specified. No attempts are made to verify the contents. If no filename is specified, a file dialog box will be displayed to allow selection of a saved cellblock file.

### `refer name`

Create a reference to a coll object

The word `refer`, followed by the name of a `coll`, object, displays the contents of the named `coll` object's internal list. Changes to the data in the `jit.cellblock` will change the contents of the attached `coll` object.

### `refresh`

Force a redraw

Causes the `jit.cellblock` object to be redrawn.

### `row row setting value`

Control the appearance of a row

The row message allows you to control the appearance of a single row within the cellblock.

### `rowblend foreground background`

Set row/column color blending

The word `rowblend`, followed by two numbers in the range 0-100 specifying foreground and background blend percentages. blends the foreground and background colors for the cellblock object.

### `select column-number row-number`

Select a cell

The select message, followed by a column number and row number, will select the requested cell using the current selmode. The leftmost outlet of `jit.cellblock` outputs a message in the format of `[column, row, cell contents]`. The third outlet outputs a message in the format of `sync select [column, row]`, which can be connected to another `jit.cellblock` for synchronization between two cellblocks.

### `send name option`

Send data to a receive object

The word `send`, followed by the name of a `receive` object, will transmit cellblock values without using connected patch cords; it is the equivalent of sending the output through a `send` object. send receive-object col-number row-number will send the data in the specified cell to the specified received object. send receive-object all sends all non-empty cell contents to the specified receive object as a series of lists in the form cell-data-type value.

### `set input`

Replace cell data

Replaces a cell's data with the data specified. Two forms are supported: set current value replaces the currently selected cell's contents. set col-number row-number values replaces the specified cell's contents.

### `setwithoutdirty message`

Send message without dirtying patcher

The word `setwithoutdirty` followed by any message to `jit.cellblock`, executes that message without dirtying the patcher. Example: `setwithoutdirty col 0 just 1` sets the text justification of column 0 without dirtying the patcher, which would normally occur when sending this message. You can also disable patcher dirtying permanently by enabling the `neverdirty` attribute. Ironically, doing so will itself dirty the patcher.

### `signal`

Display signal input

Displays signal input based on the `signalmode` attribute setting.

### `sync messages`

Allow synchronization between jit.cellblock objects

Receives input in the `jit.cellblock` object's right inlet from another `jit.cellblock` object, so that two cellblocks can maintain location and selection synchronization. Synchronization allows for multiple `jit.cellblock` objects to react as if connected. One use of synchronization is used to force external cellblock objects to act as header rows and columns for a main `jit.cellblock`. For more information on setting synchronization, see the `mode` message.

### `text input`

Replace cell contents with text

Replaces the value of the currently selected cell with the incoming text values. This is provided as a convenient way of receiving the output of a `textedit` object.

### `write filename?`

Write all data to a disk file

Opens a file and writes the contents of a cellblock file to disk. If a filename is specified, that file is created and written. If no filename is specified, a file dialog box will be displayed to allow selection of a pathname and file.

### `writeagain`

Repeat the previous file write

If a file has been written, the `writeagain` message will allow it to be rewritten without further user interaction.

## Attributes

### automouse `(int, get/set)`

*Scroll/Select Cells With Drag*

Automatic scrolling and selection with the mouse

Enables/disables scrolling or selecting cells by clicking and dragging with the mouse. The default is 1 (enabled).

Default: `1`

### bblend `(int, get/set)`

*Background blending %*

Background blend percentage

Specifies the percentage of background blending for the `jit.cellblock` object's display.In cases where there are both column and row background color overrides, this message will allow you to "blend" the colors. Column colors have a higher priority than row colors; if you have a row and column color that affect a cell, only the column color will normally be displayed. The `bblend` message allows you to make the column color transparant using a percentage value, thereby allowing the row color to be displayed. This message applies the color transparency to all column colors without discrimination.

Default: `0`

### bgcolor `(float, size 4, get/set)`

*Default Background Color*

Background color

Sets the default background color of the `jit.cellblock` object in RGBA format.

### border `(int, get/set)`

*Draw Border*

Border draw

Toggles drawing a border edge around the `jit.cellblock`.

Default: `1`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the default border color of the `jit.cellblock` object in RGBA format.

### colhead `(int, get/set)`

*Show Column Header*

Display first column as header

Toggles the behavior of the first column. If the header option is selected, the first column will change color to the rgba setting, and will not be directly editable in selmode 5.

Default: `0`

### cols `(int, get/set)`

*Number of Columns*

Number of columns

Sets the number of columns that are visible within the `jit.cellblock`. If the number of columns is greater than can be displayed, scrollbars will be shown.

Default: `10`

### colwidth `(int, get/set)`

*Default Column Width*

Default column width

Sets the default column width of the individual cells. Changing these settings may change whether the scrollbars are displayed.

Default: `66`

### datadirty `(int, get/set)`

*Mark Patcher Dirty When Cell Data Changes?*

Patcher dirty flag

Enables or disables the patcher-dirty flag. The default is 0 (disabled). When enabled, the `jit.cellblock` object will dirty the patch whenever its cell data changes.

Default: `0`

### fblend `(int, get/set)`

*Foreground blending %*

Foreground blend percentage

Specifies the percentage of foreground blending for the `jit.cellblock` object's display.In cases where there are both column and row foreground color overrides, this message will allow you to "blend" the colors. Column colors have a higher priority than row colors; if you have a row and column color that affect a cell, only the column color will normally be displayed. The `fblend` message allows you to make the column color transparent using a percentage value, thereby allowing the row color to be displayed. This message applies the color transparency to all column colors without discrimination.

Default: `0`

### fgcolor `(float, size 4, get/set)`

*Default Foreground Color*

Foreground color

Sets the default foreground color of the `jit.cellblock` object in RGBA format.

### grid `(int, get/set)`

*Draw Grid*

Grid border draw

Toggles drawing a border edge around each individual cell.

Default: `1`

### gridlinecolor `(float, size 4, get/set)`

*Grid Color*

Grid line color

Sets the default grid line color of the `jit.cellblock` object in RGBA format.

### hcellcolor `(float, size 4, get/set)`

*Selection Background Color*

Highlighted cell color

Sets the default selected cell color of the `jit.cellblock` object in RGBA format.

### headercolor `(float, size 4, get/set)`

*Header Color*

Default header color

Sets the default header color of the `jit.cellblock` object in RGBA format.

### hscroll `(int, get/set)`

*Display Scrollbar - Horz*

Horizontal scroll bar behavior

Toggles horizontal scroll bar behavior. When set to 0, this attribute will override the `jit.cellblock` object’s automatic handling of scrollbar display when there is more information to show than the current settings can manage.

Default: `1`

### hsync `(int, get/set)`

*Sync Horizontal?*

Horizontal synchronization

Toggles synchronizing horizontal movement with another `jit.cellblock` object whose third outlet is connected to the right-most inlet of the `jit.cellblock` object.

Default: `1`

### interval `(int, get/set)`

*Coll/Matrix Display Interval (ms)*

Refresh interval

Sets the interval, in milliseconds, at which the display of the contents of a `coll` or `jit.matrix` object is updated.

Default: `250`

### just `(int, get/set)`

*Justification*

Default cell justification

Sets the default text justification of all cells - left (0), center (1) or right (2).

Default: `0`

Values:
- `Left` — TEXT_HERE
- `Center` — TEXT_HERE
- `Right` — TEXT_HERE

### neverdirty `(int, get/set)`

*Property Changes Never Dirty Patcher*

Property Changes Never Dirty Patcher

When `neverdirty` is enabled, changes to column, row, or cell properties do not dirty the patcher.

Default: `0`

### outmode `(int, get/set)`

*Output Mode*

Output mode

Sets the output mode of the cellblock. The output mode settings are: 0. separate values: Each cell is sent separately, and each data item within the cell is sent as a separate value. 1. as one list: If more than one cell is selected, all cell contents are formatted into a single list and output as a single cell output. 2. as one symbol: If more than one cell is selected, or if a cell has more than one value (e.g. a list), all values are combined into a single, space-separated symbol for output.

Default: `0`

Values:
- `Individual cells` — TEXT_HERE
- `As one list` — TEXT_HERE
- `As one symbol` — TEXT_HERE

### precision `(int, get/set)`

*Displayed Float Precision*

Default float display precision

Sets the default floating point precision for all cells. This does not alter the actual contents of the cell - it only changes the displayed precision of those contents.

Default: `2`

### readonly `(int, get/set)`

*Read Only*

Read-only flag

Sets the read-only mode of the `jit.cellblock` object. The mode settings are: -1: Eliminate any readonly setting. This option removes the cell/col/row from the structure, preventing any intrusion of the cell/col/row setting on the overall cellblock setting. 0: readonly off 1: readonly on

Default: `0`

### rowhead `(int, get/set)`

*Show Row Header*

Draw first row as header

Toggles the behavior of the first row. If the header option is selected, the first row will change color to the rgba setting, and will not be directly editable in selmode 5.

Default: `0`

### rowheight `(int, get/set)`

*Default Row Height*

Default row height

The word `rowheight`, followed by a number, sets the default row height of the individual cells. Changing these settings may change whether the scrollbars are displayed.

Default: `18`

### rows `(int, get/set)`

*Number of Rows*

Number of rows

Sets the number of columns and rows that are visible within the `jit.cellblock`. If the number of rows is greater than can be displayed, scrollbars will be shown.

Default: `10`

### savemode `(int, get/set)`

*Save Cell Data with Patcher?*

Patcher embed flag

Toggles the ability save the `jit.cellblock` object's cell contents as part of the main patcher. The default behavior is 0 (save the data as a separate file).

Default: `0`

### sccolor `(float, size 4, get/set)`

*Scroller Background Color*

Scroller Background Color

Sets the default text background color of the scroller in RGBA format.

### selmode `(int, get/set)`

*Selection Mode*

Selection mode

Sets the selection mode of the cellblock. The selection mode settings are: 0. no selection 1. select a single cell 2. select an entire column 3. select an entire row 4. select a single cell unless a column or row header is selected, in which case the entire column or row is selected. 5. in-place editing. A single cell is selected and values can be typed directly into the cell.

Default: `1`

Values:
- `No Selection` — TEXT_HERE
- `One Cell` — TEXT_HERE
- `Column` — TEXT_HERE
- `Row` — TEXT_HERE
- `Header Select` — TEXT_HERE
- `Inline Edit` — TEXT_HERE

### selsync `(int, get/set)`

*Sync Selection?*

Selection synchronization

Toggles synchronizing selection with another `jit.cellblock` object whose third outlet is connected to the right-most inlet of the `jit.cellblock` object.

Default: `1`

### sgcolor `(float, size 4, get/set)`

*Scroller Gutter Color*

Scroller gutter color

Sets the default text color of the scroller gutter in RGBA format.

### signalmode `(symbol, get/set)`

*Signal Analysis Mode*

Signal Analysis Mode

TEXT_HERE

Default: `monitor`

Values:
- `monitor` — Current values
- `peak` — Peak values
- `average` — Averaged values
- `rms` — Root-mean-square

### signalusecols `(int, get/set)`

*Signals Use Columns*

Signals Use Columns

TEXT_HERE

Default: `0`

### stcolor `(float, size 4, get/set)`

*Scroller Thumb Color*

Scroller thumb color

Sets the default text color of the scroller handle (thumb) in RGBA format.

### textcolor `(float, size 4, get/set)`

*Header Text Color*

Default text color

Sets the default text color of the `jit.cellblock` object in RGBA format.

### vscroll `(int, get/set)`

*Display Scrollbar - Vert*

Vertical scroll bar behavior

Toggles vertical scroll bar behavior. When set to 0, this attribute will override the `jit.cellblock` object’s automatic handling of scrollbar display when there is more information to show than the current settings can manage.

Default: `1`

### vsync `(int, get/set)`

*Sync Vertical?*

Vertical synchronization

Toggles synchronizing vertical movement with another `jit.cellblock` object whose third outlet is connected to the right-most inlet of the `jit.cellblock` object.

Default: `1`

## See Also

- [coll](coll.md)
- [maximum](maximum.md)
- [minimum](minimum.md)
