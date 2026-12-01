# live.grid

**Module:** m4l · **Category:** Live UI Objects

> A UI grid of steps, with constraints and directions

`live.grid` is a user interfaces object designed for use with the `chucker~` object. It provides a display grid of steps, constraints for transposition, and playback direction for use in controlling the `chucker~` object.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Message in
- **1**: Sync Messages

## Outlets

- **0** (list): Current Step Value (y value, direction)
- **1** (list): Steps Values
- **2** (list): Directions Values
- **3** (list): Mouse Over Information
- **4** (list): dumpout
- **5** (anything): Synchronisation Messages (if Linked)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int step-index`

Set, display, and output the current step

Sets, displays and outputs the current step. The list sent out the left outlet of the `live.grid` object takes the form `step(s)` `direction (optional, depending on the visibility of the directions panel)`. When the `live.grid` object is in Matrix Mode and there is no value selected in the column, a 0 is sent as the step value.

### `list input-list`

Function depends on the `direction` or `matrixmode` attributes

When the `direction` attribute is set to 0, a list of 2 values sets the step index and value. When the `direction` attribute is set to 1, a `list` of 3 values sets the step index, value and direction. When the `matrixmode` attribute is set to 1, a list of 3 values sets the object's behavior: `x`, `y`, and `state (0/1)`. An optional fourth value can be used to set direction (-1/0/1).

### `clear`

Deselect all currently set rows and columns

The `clear` message is only used when the `matrixmode` attribute is enabled, and will deselect all currently set rows and columns.

### `constraint constraint of the step`

Set the constraint for a step

Sets the constraint for a specific step. For instance, the message `constraint 3 0 0 1 1` sets the constraints of the third step (column numbering starts at 1) to 0 0 1 1.

### `directions directions`

Set a step's playback direction

Sets the grid directions, used to indicate the direction of playback of a step: `-1`: Backward `0`: Stop `1`: Forward

### `down`

Decrease all step values

Decreases (lowers) the current values of all the steps by one. New step values are sent out the second outlet. Note: The current constraints, if any, are also taken into account when altering current step values; the resulting shift might be "rounded" to the closest step.

### `freeze step-index`

Display/hide a frozen step

Set the index to 0 to hide the overlay used to indicate frozen values. Any index greater than zero sets and displays the frozen step.

### `getcell x-index y-index`

Report the value of a specified cell

The word `cell`, followed by a pair of numbers that specifies the *x* and *y* indices of a cell in the `live.grid` display, will send a list consisting of the word `cell`, a number pair that specifies the *x* and *y* indices, and the value of the cell (column numbering starts at 1).

### `getcolumn column`

Report the values for a specified column

The word `getcolumn`, followed by a number that specifies a column in the `live.grid` display, will send a list consisting of the word `column`, a number that specifies the column index, and a list of the current column values out the fourth (dumpout) outlet (column numbering starts at 1).

### `getconstraint column`

Report the constraint values for a specified column

The word `getconstraint`, followed by a number that specifies a column in the `live.grid` display, will send a list consisting of the column number followed by a list indicating the constrain state of each cell in the column, from bottom to top (column numbering starts at 1). Constraints are indicated as follows: `0`: Constraint `1`: No constraint

### `getdirections column`

Report the direction for a specified column

The word `getdirections`, followed by a number that specifies a column in the `live.grid` display, will send a list consisting of the column number followed by the direction out the fourth (dumpout) outlet (column numbering starts at 1). The direction is indicated as follows: `-1`: Backward `0`: Stop `1`: Forward

### `getrow row`

Report the values for a specified row

The word `getrow`, followed by a number that specifies a row in the `live.grid` display, will send a list consisting of the word `row`, a number that specifies the row index, and a list of the current row values out the fourth (dumpout) outlet (row numbering starts at 1).

### `init`

Restore and output the initial values

Restores and outputs the initial values.

### `left`

Left-shift values of all steps

Rotate the values of all steps to the left. New steps values are sent out the second outlet. Note: The current constraints, if any, are also taken into account when altering current step values; the resulting shift might be "rounded" to the closest step.

### `linkdump`

Synchronize a `live.grid` object to another

When the `link` attribute is set to 1, the `linkdump` message sends all messages required to synchronize one `live.grid` object to another `live.grid` object out the object's right outlet.

### `random type (optional)`

Generate new step values or step constraints

The word `random` generates new step values or step constraints, depending on the current `mode`. An optional second argument can be used to select a portion of the UI object to randomize: `steps`: Randomize the steps values `constraint`: Randomize constraints and make sure that the steps values are correct with respect to the new constraints grid `directions`: Randomize directions if the `direction` attribute is set to 1.

### `reset type (optional)`

Set the default values or clear constraints

The word `reset` sets the default values or clears the constraints, depending on the current `mode`. An optional second argument can be used to select a portion of the UI object to reset: `steps`: Reset the steps values (Note: since the reset may interact with the current constraints, a given step value may not be completely reset) `constraint`: Clear all constraints `directions`: Set all the directions to `forward` if the `direction` attribute is set to 1.

### `right`

Right-shift all step values

Rotate the values of all the steps to the right. New steps values are sent out the second outlet. Note: The current constraints, if any, are also taken into account when altering current step values; the resulting shift might be "rounded" to the closest step.

### `set step-index`

Set and display an output step without causing output

Sets and displays the current output step without causing output.

### `setcell x-index y-index value`

Set the value of the specified cell

The word `setcell`, followed by a pair of numbers that specifies the *x* and *y* indices of a cell in the `live.grid` display and a number value, will set the value of the specified cell (column numbering starts at 1).

### `steps step values`

Set the values of all the steps at once

Sets the values of all the steps at once. Value numbering starts at 1.

### `up`

Increase all step values

Increases (raises) the values of all steps. New steps values are sent out the second outlet. Note: The current constraints, if any, are also taken into account when altering current step values; the resulting shift might be "rounded" to the closest step.

## Attributes

### amountcolor `(float, size 4, get/set)`

*Amount Slider Color*

Amount Slider Color

Defines the color of the overlay in RGBA format.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### bgstepcolor `(float, size 4, get/set)`

*Background Step Color*

Background step color

Sets the background step color of the `live.grid` object in RGBA format.

### bgstepcolor2 `(float, size 4, get/set)`

*Second Background Step Color*

Second background step color

Sets the second background step color of the `live.grid` object in RGBA format.

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the border color of the `live.grid` object in RGBA format.

### bordercolor2 `(float, size 4, get/set)`

*Second Border Color*

Second border color

Sets the second border color of the `live.grid` object in RGBA format.

### columns `(int, get/set)`

*Number of Columns*

Number of columns

Sets the number of columns in the `live.grid` object's display

Default: `16`

### direction `(int, get/set)`

*Display Directions Panel*

Direction arrow display enable

Toggles the display of the directions arrows.

Default: `1`

### direction_height `(float, get/set)`

*Direction Panel Height*

Direction Panel Height

Sets the height of the direction panel.

Default: `15.`

### directioncolor `(float, size 4, get/set)`

*Direction Color*

Direction color

Sets the color of the direction's arrows in RGBA format.

### displayamount `(int, get/set)`

*Display Slider Amount*

Display Slider Amount

Enables the display the of the `amountcolor` attribute color over `live.grid` steps. This is only available in non-matrix mode.

Default: `0`

### freezecolor `(float, size 4, get/set)`

*Frozen Background Color*

Frozen background color

Sets the color of all frozen steps in RGBA format.

### hbgcolor `(float, size 4, get/set)`

*Highlighted Background Color*

Highlighted background color

Sets the highlighted background color of the `live.grid` object in RGBA format.

### link `(int, get/set)`

*Link*

Link

Toggles `link` mode. When activated, all the necessary messages to synchronize two `live.grid` objects are sent out the right outlet.

Default: `0`

### marker_horizontal `(int, get/set)`

*Column Marker*

Column marker

Defines the "first beat" indicator on the `live.grid` object's horizontal axis. The `bgstepcolor` attribute sets the display color for this indicator. To hide the indicator, set the attribute value to zero.

Default: `4`

### marker_vertical `(int, get/set)`

*Row Marker*

Row marker

Defines the "first beat" indicator on the `live.grid` object's vertical axis. The `bgstepcolor` attribute sets the display color for this indicator. To hide the indicator, set the attribute value to zero.

Default: `4`

### matrixmode `(int, get/set)`

*Matrix Mode*

Matrix mode enable

Toggles matrix mode for the object's display. In matrix mode, multiple cells in a row or column may be selected. Note: The `list` and `steps` messages change their syntax slightly when used in conjunction with this attribute. See the listing for these messages for more details.

Default: `0`

### mode `(int, get/set)`

*Display Mode*

Display Mode

Defines the current display mode.

Default: `0`

Values:
- `Step Edit` — TEXT_HERE
- `Step constraint` — TEXT_HERE

### rounded `(float, get/set)`

*Roundness of the Grid*

Roundness of grid units

Defines the roundness of the grid in pixels.

Default: `4.`

### rows `(int, get/set)`

*Number of Rows*

Number of rows

Sets the number of rows in the `live.grid` object's display. The minimum number of rows is 2 when the `matrixmode` attribute is not set, and 1 if it is.

Default: `16`

### spacing `(float, get/set)`

*Grid Spacing*

Grid spacing

Defines the grid spacing in pixels.

Default: `1.`

### stepcolor `(float, size 4, get/set)`

*Step Color*

Step color

Sets the step color of the `live.grid` object in RGBA format.

## See Also

- [live.step](live.step.md)
- [multislider](multislider.md)
- [itable](itable.md)
- [matrixctrl](matrixctrl.md)
- [chucker~](chucker~.md)
