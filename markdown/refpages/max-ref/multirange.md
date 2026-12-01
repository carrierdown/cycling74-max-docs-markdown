# multirange

**Module:** MSP · **Category:** MC

> Graphical function breakpoint editor

multirange is designed to work with mc.evolve~ and mc.gradient to set their breakpoints

**Tags:** TEXT_HERE

## Inlets

- **0**: bang Outputs All, float Outputs Y at X, list Edits

## Outlets

- **0**: Interpolated Y1, Y2, Phase for Input X
- **1**: All Points in line Format
- **2**: dump Message Output (list)
- **3**: bang When Changed With Mouse

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Reports current state out of 2nd inlet from the left

Outputs a series of multi-element lists out the middle-left outlet. The first three lists are the inital breakpoint's phase, y2 and y1 values. The next three contain the phase, y2 and y1 values for all subsequent breakpoints.

### `int lookup`

Function lookup

Sending a value within the `multirange` object's domain returns a list with the y1, y2 and phase at that x position.

### `float lookup`

Function lookup

Sending a value within the `multirange` object's domain returns a list with the y1, y2 and phase at that x position.

### `list x-value y2-value y1-value phase?`

Add a new breakpoint

Creates a new breakpoint at the specified x-position. If the list contains only three values, the phase is set to the average of the y1 and y2 values. An optional 4th value can be used to speficy the phase value. A list with 5 values modifies the breakpoint at the index specified by the first list element (beginning with 0).

### `clear`

Clear all breakpoints

The word `clear` by itself erases all existing breakpoints. The word `clear` can also be followed by one or more breakpoint indices (starting at 0) to clear selected breakpoints.

### `dump receive-name`

Output all breakpoints

Outputs a series of multiple element lists describing each break point out the `multirange` object's middle-right outlet. Each list contains the breakpoints X, Y1, Y2 and phase values. An optional symbol argument can be used to specify a `receive` objects as a destination.

### `listdump receive-name`

Output all breakpoints as a single list

Outputs a single list which contains all X, Y and phase values for each of the breakpoints out the `multirange` object's middle-right outlet. An optional symbol argument can be used to specify a `receive` objects as a destination.

### `(mouse)`

Manually add or edit breakpoints

You can use the mouse to add breakpoints to the `multirange` function; the finished function can then be sent to a `mc.evolve~` or `mc.gradient~` object for use as a control signal in MSP. The X, Y1, Y2 and phase values of the breakpoint are displayed in the upper part of the object’s box. Clicking on empty space in the function adds a breakpoint at the current X position, which you can begin to move immediately by dragging. Clicking on the bar connecting the Y1 and Y2 nodes and dragging allows you to change the X position of the breakpoint. Clicking on either y point of a breakpoint allows you to adjust the value by dragging. Shift-clicking on a breakpoint deletes that point from the function. Command-clicking on Macintosh or Control-clicking on Windows on a breakpoint toggles the sustain property of the point. Sustain points are outlined in white. Whenever an editing operation with the mouse is completed, a bang is sent out the right outlet. Points with a Y value of 0 are outlined circles; other points are solid. This allows you to see at a glance whether a function starts or ends at Y = 0.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of the `multirange` objects display panel in the RGBA format.

### color `(float, size 4, get/set)`

*Color*

Color

Sets the color of the breakpoint and bar elements in the RGBA format.

### domain `(float, get/set)`

*Hi Domain Display Value (X-Axis)*

Hi Domain Display Value (X-Axis)

Sets the maximum displayed X value, then modifies the X values of all breakpoints so that they remain in the same place given the new domain.

Default: `1.`

### elementcolor `(float, size 4, get/set)`

*Element Color*

Element Color

Sets the color of the regions between breakpoints and bar elements in the RGBA format.

### legend `(int, get/set)`

*Display Legend at Top of Object*

Display Legend at Top of Object

Toggles the numerical display (legend) of the `multirange` object, displayed when a point is highlighted or updated.

Default: `1`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### range `(float, size 2, get/set)`

*Lo and Hi Display Range (Y-Axis)*

Lo and Hi Display Range (Y-Axis)

Sets the minimum and maximum display ranges for Y and phase values.

Default: `0. 1.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the display color for text in RGBA format.

## See Also

- [mc.evolve~](mc.evolve~.md)
- [mc.function](mc.function.md)
- [mc.gradient~](mc.gradient~.md)
- [mc.range~](mc.range~.md)
