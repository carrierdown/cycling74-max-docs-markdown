# mc.function

**Module:** max · **Category:** U/I

> Breakpoint function editor

Draw or store a set of x, y points as floating-point numbers. The output the entire function is useful as an input for `line~`. You can also get an interpolated y value for any x value.

**Tags:** Max, MSP U/I

## Inlets

- **0**: bang Outputs All, float Outputs Y at X, list Edits

## Outlets

- **0**: Interpolated Y (float) for Input X
- **1**: All Points in line Format
- **2**: dump Message Output (list)
- **3**: bang When Changed With Mouse
- **4**: Output Channel

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output a list of breakpoints

Triggers a list output of the current breakpoints from the middle-left outlet formatted for use by the `line~` object. As an example, if the `function` contained breakpoints at X = 1, Y = 0; X = 10, Y = 1; and X = 20, Y = 0, the output would be `0, 1 9 0 10`. If the optional output mode is enabled, the output would be `0 0 1 9 0 10`. If there are any sustain points in the function, `bang` outputs a list of all the points up to the sustain point. Additional points in the function, up to a subsequent sustain point or the end point, whichever applies, can be output by sending the next message. See the description of the `next` and `sustain` messages for additional information.

### `int x-value`

Output an interpolated y-axis value

The value is taken as an X value and outputs a corresponding Y value out the left outlet. The Y value is produced by linear floating-point interpolation of the function. If the X value lies outside the first or last breakpoint, the Y value is `0`.

### `float input`

Output an interpolated y-axis value

The value is taken as an X value and outputs a corresponding Y value out the left outlet. The Y value is produced by linear floating-point interpolation of the function. If the X value lies outside the first or last breakpoint, the Y value is `0`.

### `list x-value y-value`

Add or modify a breakpoint

If the list contains two values, a new point is added to the function. The first value is X, the second is Y. If the list contains three values, an existing point in the `function` is modified. The first value is the index (starting at 0) of a breakpoint to modify, the second is the new X value for the breakpoint, and the third is the new Y value for the breakpoint. (If the index number in the list refers to a breakpoint that does not exist, the message is ignored.)

### `clear indices`

Clear breakpoints

The word `clear` by itself erases all existing breakpoints. The word `clear` can also be followed by one or more breakpoint indices (starting at 0) to clear selected breakpoints.

### `clearchans channels`

Clear channels

The message `clearchans`, followed by a list, clears all points from the specified channels.

### `clearfix`

Clear all fixed-value states

The word `clearfix` clears all fix states (sets them to 0).

### `clearsustain`

Clear all sustain states

The word `clearsustain` clears all sustain states (sets them to 0).

### `color color index`

Set color with index (deprecated)

The `color` message sets a color with an index from 0 to 15 for breakpoints and lines against a light background. It is no longer supported.

### `copy`

Copy the points from a function

The `copy` message copies all of the current function points to the clipboard so that they can be pasted into another `function` object.

### `dump receive-name`

Output all breakpoints

Outputs a series of multiple element lists describing each break point out the `function` object's third outlet. Each list contains the breakpoints X and Y values, followed by the curve value, if present. An optional symbol argument can be used to specify a `receive` objects as a destination.

### `fix index flag`

Toggle breakpoint editing

The word `fix`, followed by a number specifying the index of a point and 0 or 1, prevents the user from changing the point if the second number is 1, and allows the user to change the point if the second number is 0. By default, points are moveable unless clickmove 0 has been sent to disable moving of all points.

### `getfix point-indices`

Report all fixed-value points

The word `getfix`. with no arguments, will cause the `function` object to send a list all fix points out the object's third outlet. If an index is provided as an argument, the fix state for that point will be output.

### `getsustain point-indices`

Report all sustain points

The word `getsustain`. with no arguments, will cause the `function` object to send a list all sustain points out the object's third outlet. If an index is provided as an argument, the sustain state for that point will be output.

### `lineout channel`

Output a list of breakpoints for an individual channel

The message `lineout`, followed by an integer specifying the channel index, is equivalent to the `bang` message for that channel.

### `listdump receive-name`

Output all breakpoints as a single list

Outputs a single list which contains all X and Y values for each of the breakpoints out the `function` object's third outlet. An optional symbol argument can be used to specify a `receive` object as a destination.

### `(mouse)`

Manually add or edit breakpoints

You can use the mouse to add or edit breakpoints. Clicking on empty space in the function adds a breakpoint. You can begin to move it immediately by dragging. Adding breakpoints can be disabled with the `clickadd` attribute. Dragging on an existing breakpoint moves the breakpoint. Modifying breakpoints can be disabled with the `clickmove` attribute. Shift-clicking on a breakpoint deletes it. Command- (Mac OS) or control-clicking (Windows) on a breakpoint toggles the sustain property of the point. Sustain point click behavior can be set with the `clicksustain` attribute. If the `mode` attribute has been set to Curve, option- (alt- on Windows) dragging on a line segment modifies the curvature of that segment.

### `next`

Continue from a sustain point

The `next` message sends a list out the second outlet that continues from the sustain point where the output of the last bang or next message ended. For instance, if the `function` contained breakpoints at (a) X = 1, Y = 0; (b) X = 10, Y = 1; and (c) X = 20, Y = 0, and point b was a sustain point, a `bang` message would output `0, 1 9` and a subsequent `next` message would output `1, 0 10.` After a `next` message reaches the end point, a subsequent `next` message is equivalent to a `bang` message. `next` is also equivalent to a `bang` when no `bang` has been sent that reached a sustain point, or when a `function` contains no sustain points.

### `nth index`

Output a breakpoint value

The word `nth`, followed by a number, uses the number as the index (starting at 0) of a breakpoint, and outputs the Y value of the breakpoint out the left outlet. If no breakpoint with the specified index exists, no output occurs.

### `paste`

Paste the points of a copied function

The `paste` message pastes all of the points of a previously copied function into a `function` object.

### `quantize_x`

Quantize points on the grid's horizontal axis

This message will cause all of the points to automatically snap to the horizontal grid as defined by the `gridstep_x` attribute.

### `quantize_y`

Quantize points on the grid's vertical axis

This message will cause all of the points to automatically snap to the vertical grid as defined by the `gridstep_y` attribute.

### `set x-y-coordinate-pairs`

Set breakpoint values

Given the number of points already defined within `function`'s graphic editor, a corresponding list of x-y-coordinate pairs will set the position of each point.

### `setcurve index curve-factor`

Draw a curve between two points

The word `setcurve`, followed by an integer that specifies the index of a function point (numbered from 1) and a floating point value that specifies a curve, will create a curved line segment between the specified point and the next point. Curve factor values from 0 to 1.0 produce an "exponential" curve when increasing in value and values from -1.0 to 0 produce a "logarithmic" curve. The closer to 0 the curve parameter is, the closer the curve is to a straight line, and the farther away the parameter is from 0, the steeper the curve. The `mode` attribute must be set to 1 (curve mode) for this message to be effective.

### `setdomain maximum`

Set the maximum X-axis value

The word `setdomain`, followed by a `float` or `int` value, sets the maximum displayed X value, then modifies the X values of all breakpoints so that they remain in the same place given the new domain.

### `setrange minimum maximum`

Set minimum and maximum Y-axis values

The word `setrange`, followed by two `float` or `int` values, sets the minimum and maximum display range for Y values, then modifies the Y values of all breakpoints so that they remain in the same place given the new range.

### `setvalue channel-value`

Create X/Y points on individual channel

The word `setvalue`, followed by both a channel index (starting at 1) and X/Y coordinates, creates a new point on the specified channel. `setvalue 0`, followed by X/Y coordinates, creates a new point on all channels.

### `sustain index flag`

Set the sustain state for a breakpoint

The word `sustain`, followed by number specifying the index of a point and zero or one, turns that point into a sustain point if the second number is 1, or into a regular point if the second number is 0. By default, points are regular (non-sustain). The behavior of sustain points is discussed in the description of the `bang` message above. Command-clicking on Macintosh or Control-clicking on Windows also toggle the sustain property of a point.

### `target channel`

Channel to which incoming messages are applied

The `target` message, followed by an integer, sets the channel to which incoming messages are applied.

### `xyc x-value y-value curve-factor`

Add a point with curve information

The word `xyc`, followed by an two numbers that specifies X and Y values and a floating point number that specifies a curve factor, will add a new point with curve information to the function. Curve factor values from 0 to 1.0 produce an "exponential" curve when increasing in value and values from -1.0 to 0 produce a "logarithmic" curve. The closer to 0 the curve parameter is, the closer the curve is to a straight line, and the farther away the parameter is from 0, the steeper the curve. The `mode` attribute must be set to 1 (curve mode) for this message to be effective.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### autosustain `(int, get/set)`

*Auto Sustain*

Automatic sustain mode

Toggles setting the sustain point to the one before last point. This feature requires that there are more than two points in the current function. The default is 0 (off).

Default: `0`

Values:
- `Off` — TEXT_HERE
- `Next-to-Last Point` — TEXT_HERE
- `Any Single Point` — TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the display color for the background in RGBA format.

### bordercolor `(atom, get/set)`

TEXT_HERE

### candycane `(int, get/set)`

*Number of Candycane Colors*

Multicolor line enable

Enables the `function` object to use multiple colors for drawing the lines of different functions in mc mode, with the color pattern repeating (like the stripes in a candycane) every N functions (indicated by the integer argument). Up to 8 different colors can be specified.

Default: `1`

### candycane2 `(float, size 4, get/set)`

*Candycane Color 1*

2nd candycane line color

Specifies the 2nd line color in candycane mode in RGBA format.

### candycane3 `(float, size 4, get/set)`

*Candycane Color 2*

3rd candycane line color

Specifies the 3rd line color in candycane mode in RGBA format.

### candycane4 `(float, size 4, get/set)`

*Candycane Color 3*

4th candycane line color

Specifies the 4th line color in candycane mode in RGBA format.

### candycane5 `(float, size 4, get/set)`

*Candycane Color 4*

5th candycane line color

Specifies the 5th line color in candycane mode in RGBA format.

### candycane6 `(float, size 4, get/set)`

*Candycane Color 5*

6th candycane line color

Specifies the 6th line color in candycane mode in RGBA format.

### candycane7 `(float, size 4, get/set)`

*Candycane Color 6*

7th candycane line color

Specifies the 7th line color in candycane mode in RGBA format.

### candycane8 `(float, size 4, get/set)`

*Candycane Color 7*

8th candycane line color

Specifies the 8th line color in candycane mode in RGBA format.

### chans `(int, get/set)`

*Channels*

Number of channels

Sets the number of channels for `mc.function`. You can switch the displayed channel by clicking on the circles at the bottom of the object's UI, or by using the `displaychan` attribute.

Default: `1`

### classic_curve `(int, get/set)`

*Classic Curve*

Classic Curve

When enabled, curves are drawn using a legacy formula; when disabled, curves are drawn in manner that more closely resembles the output of the `curve~` object typically controlled by `mc.function`.

### clickadd `(int, get/set)`

*Allow Adding Points by Clicking*

Allow Adding Points by Clicking

Toggles a user's ability to create new breakpoints by clicking and dragging with the mouse. This feature is enabled by default.

Default: `1`

### clickinactive `(int, get/set)`

*Click On Inactive Function*

Click On Inactive Function

The attribute `clickinactive` allows you to click on an inactive function (a function on a different channel than is currently displayed) and either make that the active function ("Select" mode), or make that the active function AND start editing the breakpoint right away ("Edit" mode).

Default: `0`

Values:
- `Off` — TEXT_HERE
- `Select` — TEXT_HERE
- `Edit` — TEXT_HERE

### clickmove `(int, get/set)`

*Allow Moving Points by Clicking/Dragging*

Allow Moving Points by Clicking/Dragging

Toggles a user's ability to move existing breakpoints by dragging them with the mouse. This feature is enabled by default.

Default: `1`

### clicksustain `(int, get/set)`

*Allow Changing Sustain by Clicking*

Allow Changing Sustain by Clicking

The `clicksustain` attribute controls how you can specify sustain points with your mouse. There are three possible values: off, cmd/ctrl click, and double-click. The default value is 2 (double-click).

Default: `2`

Values:
- `Off` — TEXT_HERE
- `Cmd/Ctrl Click` — TEXT_HERE
- `Double-Click` — TEXT_HERE

### constrainpointchanges `(int, get/set)`

*Constrain Point Changes*

Constrain Point Changes

TEXT_HERE

Default: `0`

### cursor `(float, get/set)`

*Cursor Position*

Cursor Position

Sets the position of the cursor along the `function` object's X axis.

Default: `-1.`

### cursorcolor `(atom, get/set)`

Cursor Color

Sets the cursor color in RGBA format.

### displaychan `(int, get/set)`

*Display Channel*

Display Channel

The `displaychan` attribute sets the channel to be displayed.

Default: `1`

### domain `(float, get/set)`

*Hi Domain Display Value (X-Axis)*

Maximum sustain value

Sets the maximum displayed X value.

Default: `1000.`

### grid `(int, get/set)`

*Display Grid*

Display Grid

Sets the grid displayed behind the function

Default: `0`

Values:
- `Off` — No grid displayed
- `Horizontal` — Horizontal grid displayed
- `Vertical` — Vertical grid displayed
- `Horizontal and Vertical` — Horizontal and vertical grid displayed

### gridcolor `(float, size 4, get/set)`

*Grid Color*

Grid Color

Sets the grid color in RGBA format

### gridstep_x `(float, get/set)`

*Horizontal Grid Step*

Horizontal Grid Step

Sets the horizontal grid spacing

Default: `100.`

### gridstep_y `(float, get/set)`

*Vertical Grid Step*

Vertical Grid Step

Sets the vertical grid spacing

Default: `0.1`

### legend `(int, get/set)`

*Display Legend at Top of Object*

Display Legend at Top of Object

Toggles the numerical display when a point is highlighted or updated

Default: `1`

### linecolor `(float, size 4, get/set)`

*Color*

Line Color

Sets the display color for line segments in RGBA format

### linethickness `(float, get/set)`

*Line Width*

Line Thickness

Sets the with of lines drawn between points

Default: `1.`

### mode `(int, get/set)`

*Mode*

Mode

Sets whether the function includes curve information. This changes both the function display and output format. When curve information is not included, the format of the second outlet is compatible with the `line` and `line~` objects. When curve information is included, the output is compatible with the `curve~` object.

Default: `0`

Values:
- `Linear` — Linear mode
- `Curve` — Curve mode

### mousemode `(int, get/set)`

*Mouse Mode*

Mouse Mode

The `mousemode` attribute determines the behavior when moving a point by dragging.

Default: `0`

Values:
- `Free` — TEXT_HERE
- `Shift` — TEXT_HERE
- `Reorder` — TEXT_HERE

### mousereport `(int, get/set)`

*Output Mouse Information*

Output Mouse Information

When enabled, the third outlet sends a three item list containing the current cursor position as well as the index of the current point under cursor (or -1 if the cursor is not over a point). Output occurs when the cursor is over the object in a locked patcher.

Default: `0`

### outputmode `(int, get/set)`

*Output Origin Point*

Output Origin Point

When enabled, the list sent out the second outlet includes the X coordinate of the first point of the function. By default `outputmode` is disabled for compatibility with the `line~` and `curve~` objects that expect a list that starts with the initial Y (target) value.

Default: `0`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### pointalign `(float, get/set)`

*Point Alignment Radius*

Point Alignment Radius

The `pointalign` attribute overrides the `pointsize` attribute for the purpose of controlling the location of points relative to the function's bounding box. Values range from 0 (no override, positioning is based on the pointsize) to 20 (where the function's points will be centered within a circle with a radius of 20 pixels).

Default: `0.`

### pointcolor `(atom, get/set)`

TEXT_HERE

### pointsize `(float, get/set)`

*Point Radius*

Point Radius

Sets the radius size for all points in `mc.function`. This value influences the position of all points in addition to their size, so that large points are not cut off. The `pointsize` ranges from 1 to 20.

Default: `2.5`

### range `(float, size 2, get/set)`

*Lo and Hi Display Range (Y-Axis)*

Y-axis display range

Sets the minimum and maximum display ranges for Y values.

Default: `0. 1.`

### shadowactive `(int, get/set)`

*Draw Shadow Alpha for Active Channel Only*

Draw Shadow Alpha for Active Channel Only

TEXT_HERE

### shadowalpha `(float, get/set)`

*Shadow Alpha*

Shadow Alpha

The `shadowalpha` attribute sets the opacity of the gradient shadow underneath the line representing the function. At 0 (the default), the gradient is invisible; at 1 it is completely opaque. `shadowalpha` must be non-zero for the other shadow drawing attributes to have an effect on the object's appearance.

Default: `0.`

### shadowblend `(float, get/set)`

*Shadow Blend*

Shadow Blend

Sets the amount of black blended with the object's `pointcolor` to create the shadow. Values of `shadowblend` closer to 0 will be darker; values closer to 1 will be lighter.

Default: `0.1`

### shadowproportion `(float, get/set)`

*Shadow Proportion*

Shadow Proportion

Sets the vertical mid point within the shadow gradient. 0 is at the bottom, 1 is at the top.

Default: `0.`

### shadowreflectionpoint `(float, get/set)`

*Shadow Reflection Point*

Shadow Reflection Point

When `shadowsigned` is enabled, `shadowreflectionpoint` determines the point where the shadow is divided and reflects symmetrcially in the vertical dimension. 0 is at the bottom (with no reflection); 1 is at the top.

Default: `0.`

### shadowsigned `(int, get/set)`

*Display Shadow as Signed Display*

Display Shadow as Signed

When enabled, the shadow can reflect around a point (`shadowreflectionpoint`) to create a mirrored effect appropriate when the range of `function` includes negative values.

Default: `0`

### snap2grid `(int, get/set)`

*Snap Mouse to Grid*

Snap Mouse to Grid

Determines whether points are constrained to grid values when they are added or moved. The behavior of `snap2grid` is independent of the grid visibility set with the `grid` attribute.

Default: `0`

Values:
- `Off` — Off
- `Horizontal` — Horizontal Only
- `Vertical` — Vertical Only
- `Horizontal and Vertical` — Both Horizontal and Vertical

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### sustaincolor `(atom, get/set)`

Grid and Sustain Color

Sets the display colors for the function grid and for indicating sustain in RGBA format.

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the display color for text in RGBA format.

### zoom_x `(float, size 2, get/set)`

*Horizontal Zoom Factors*

Horizontal zoom factor

Sets the horizontal zoom for the `function` object's display. Zoom values are set using a pair of floating point values in the range 0.0 - 1.0.

Default: `0. 1.`

### zoom_y `(float, size 2, get/set)`

*Vertical Zoom Factors*

Vertical zoom factor

Sets the vertical zoom for the `function` object's display. Zoom values are set using a pair of floating point values in the range 0.0 - 1.0.

Default: `0. 1.`

## See Also

- [mc](mc.md)
- [line](line.md)
