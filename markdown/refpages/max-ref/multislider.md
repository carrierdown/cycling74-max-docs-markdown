# multislider

**Module:** max · **Category:** U/I

> Display data as sliders or a scrolling display

Displays data as either an array of sliders or a scrolling display. When configured as sliders, the values are set (and output) as numeric lists. When configured as a scrolling display, `multislider` receives numbers, plots them, and scrolls the display area.

Slider values are set by sending lists to the `multislider` object, which automatically reconfigures itself to have the same the number of sliders as elements in the list. The number of sliders, their range, style and additional attributes can all be set from the object's Inspector. The drawing styles include bar or thin-line slider handles (when using it as a slider), or point-value or zero-to-point in scrolling mode.

**Tags:** Max, U/I

## Inlets

- **0** (list): Sets Sliders

## Outlets

- **0** (list): Values of All Sliders
- **1** (int/float): Value of One Slider

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current slider values as a list

Outputs the current slider values as a list.

### `int input`

Set all slider values and output a list

Sets all slider values and positions to the number received and outputs a list reflecting the current values. If the `multislider` data type is set to float, the values in the incoming list are converted to floats.

### `float input`

Set all slider values and output a list

Sets all slider values and positions to the number received and outputs a list reflecting the current values. If the `multislider` data type is set to int, the values in the incoming list are truncated and converted to ints.

### `list input`

Set slider values

Sets each slider to a corresponding value in the list from left to right, with the first value in the list setting the first slider. If the `multislider` has a different number of sliders than is present in the list, the number of sliders is changed to the number of items in the list. In such a case, the outside dimensions of the `multislider` will not change, only the width or height of the sliders.

### `anything list`

Function depends on compatibility mode

`anything` is used to offer backwards compatibility in conjunction with the `compatibility` message.

### `copy`

Copy `multislider` values

The `copy` message copies the values of a multislider, including the `settype`, `setstyle`, and `setminmax` attributes.

### `drawbars flag`

Display slider values as bars

The word `drawbars` followed by a non-zero number will set the `multislider` to draw bars when displaying slider values. When followed by a 0, the sliders' values will not be drawn in bars.

### `drawlines flag`

Display slider values as lines

The word `drawlines` followed by a non-zero number will set the `multislider` to draw lines when displaying slider values. When followed by a 0, the sliders' values will not be drawn in lines.

### `echo flag`

Enable echoing input lists to output

Toggles echo mode on and off. When echo mode is on, the `multislider` object will output any list received in its inlet. The default is on (1).

### `fetch slider`

Fetch and output the value of a slider

The word `fetch`, followed by a number, sends the value of the numbered slider out the right (single slider value) outlet. Slider numbering starts at 1. Any number less than 1 will report the first slider's value.

### `interp mode`

Enable interpolated output values

Sending the word `interp`, followed by a one or zero, enables or disables interpolation mode. When interpolation mode is on (the default), the `multislider` object will output interpolated values when a slider is moved. In most cases you probably will not want to disable interpolation mode.

### `max`

Set all sliders to maximum values

Sets all sliders to their maximum values.

### `maximum`

Output the largest slider value

The word `maximum` causes the value of the slider with the largest value to be sent out the right outlet.

### `min`

Set all sliders to minimum values

Sets all sliders to their minimum values.

### `minimum`

Output the smallest slider value

The word `minimum` causes the value of the slider with the smallest value to be sent out the right outlet.

### `normalize number`

Rescale slider values relative to a given value

The word `normalize`, followed by a float, will scale the sample values in the `multislider` so that the highest number matches the value given by the argument. Every value is scaled, and this activity cannot be undone. Although the `normalize` message calculates a normalized list based on the value passed as its argument, the message does not update the values in the `multislider` object itself or display them.

### `paste`

Paste `multislider` values if `settype`, `setstyle`, and `setminmax` are the same

The `paste` message pastes `multislider` values that were previously copied if the `settype`, `setstyle`, and `setminmax` attributes are the same. Pasting will fail if the `multislider` that you paste into does not have the same `settype`, `setstyle`, and `setminmax` attributes.

### `pastereplace`

Paste `multislider` values and replace `settype`, `setstyle`, and `setminmax`

The `pastereplace` message pastes `multislider` values that were previously copied and sets the `settype`, `setstyle`, and `setminmax` attributes so that they are the same as what was copied.

### `peakreset`

Reset peak values to current slider values

### `quantiles numbers`

Output the quantile for an input list

In left inlet: The word `quantiles`, followed by a list of floats between 0 and 1.0, multiplies each list element by the sum of all the values in the `multislider`. This result is then divided by 215 (32,768). Then, `multislider` sends out the address at which the sum of all values up to that address is greater than or equal to the result for each list element.

### `range minimum maximum`

Set the range for all sliders

The word `range` followed by a minimum number and a maximum number will set all sliders to operate within that range.

### `scrollclear`

Clear the `multislider` object in scrolling mode.

### `select value-pairs`

Set selected slider values

Selectively sets slider values. For example, `select 1 30 2 4 5 50` sets the first slider to 30, the second to 4, and the fifth slider to 50 (the top or leftmost slider is always number 1).

### `set slider value`

Set a slider value with no output

The word `set`, followed by a slider number and a value, sets the numbered slider to that value without triggering any output.

### `setlist values`

Set slider values from a list with no output

The word `setlist`, followed by a list of slider values, sets the sliders to the listed values without triggering any output.

### `setmax value`

Set the maximum value for all sliders

The word `setmax`, followed by a number, sets the high values for the `multislider` object.

### `setmin value`

Set the maximum value for all sliders

The word `setmin`, followed by a number, sets the low values for the `multislider` object.

### `sum`

Outputs a sum of all slider values as a float

Outputs a sum of all current slider values as a float.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Specifies the background color of the `multislider` in RGBA format. object.

### border_bottom `(atom, get/set)`

Bottom border drawing toggle

Toggles drawing a bottom border for the `multislider` object. This is useful for placing `multislider` objects next to each other.

### border_left `(atom, get/set)`

Left border drawing toggle

Toggles drawing a left border for the `multislider` object. This is useful for placing `multislider` objects next to each other.

### border_right `(atom, get/set)`

Right border drawing toggle

Toggles drawing a right border for the `multislider` object. This is useful for placing `multislider` objects next to each other.

### border_top `(atom, get/set)`

Top border drawing toggle

Toggles drawing a top border for the `multislider` object. This is useful for placing `multislider` objects next to each other.

### bordercolor `(atom, get/set)`

Border color

Specifies the object's rectangular one-pixel border in RGBA format. The default value is black (`rgb3 0 0 0`). The color can also be set using the Inspector.

### candicane2 `(float, size 4, get/set)`

*Candycane Color 1*

2nd candycane slider color

Specifies the 2nd slider color in candycane mode in RGBA format.

Default: `0.498 0.5561 0.7451 1.`

### candicane3 `(float, size 4, get/set)`

*Candycane Color 2*

3rd candycane slider color

Specifies the 3rd slider color in candycane mode in RGBA format.

Default: `0.29392 0.41441 0.71583 1.`

### candicane4 `(float, size 4, get/set)`

*Candycane Color 3*

4th candycane slider color

Specifies the 4th slider color in candycane mode in RGBA format.

Default: `0.44088 0.62161 0.07375 1.`

### candicane5 `(float, size 4, get/set)`

*Candycane Color 4*

5th candycane slider color

Specifies the 5th slider color in candycane mode in RGBA format.

Default: `0.58784 0.82881 0.43166 1.`

### candicane6 `(float, size 4, get/set)`

*Candycane Color 5*

6th candycane slider color

Specifies the 6th slider color in candycane mode in RGBA format.

Default: `0.7348 0.03601 0.78958 1.`

### candicane7 `(float, size 4, get/set)`

*Candycane Color 6*

7th candycane slider color

Specifies the 7th slider color in candycane mode in RGBA format.

Default: `0.88176 0.24321 0.14749 1.`

### candicane8 `(float, size 4, get/set)`

*Candycane Color 7*

8th candycane slider color

Specifies the 8th slider color in candycane mode in RGBA format.

Default: `0.02872 0.45042 0.50541 1.`

### candycane `(int, get/set)`

*Alternating Candycane Colors*

Multicolor slider enable

Enables the `multislider` object to use multiple colors for adjacent sliders, with the color pattern repeating (like the stripes in a candycane) every N sliders (indicated by the integer argument). The first eight colors can be set with the `frgba` and `rgba4`- `rgba10` messages, the next fifteen colors are taken from the Max application's color palette. The number of stripes in the candycane can also be set using the Inspector.

Default: `1`

### compatibility `(int, get/set)`

*Ancient Compatibility Mode*

Backwards compatibility mode

Toggles the backwards-compatibility mode for the `maximum`, `minimum` and `sum` messages. If this mode is enabled, the `multislider` object will output the single-value results of these messages out the left outlet, otherwise the values will be output out the right (single slider value) outlet, just like the `fetch` message. Patches saved before Max 4.6 will automatically open with compatibility mode enabled.

Default: `0`

### contdata `(int, get/set)`

*Mouse Output Mode*

Mouse Output Mode

Sets the mouse output mode for non-scrolling display styles. If this mode is set to `1` ( `Mouse-Down + Continuous Data`, the `multislider` object will output a list of its current slider values each time the mouse is clicked and dragged. If this mode is set to `0` ( `Mouse-Down/Up`, the `multislider` object will output a list when the mouse button is pressed and again when it is released. When set to `2` ( `Mouse-Up Only`), the `multislider` object will only output a list when the mouse button is released. The mouse output mode can also be set using the Inspector.

Default: `0`

Values:
- `Mouse-Down/Up` — Output on Mouse-Down and Mouse-Up
- `Mouse-Down + Continuous Data` — Output on Mouse-Down and Mouse-Drag
- `Mouse-Up Only` — Output on Mouse-Up Only

### drawpeaks `(int, get/set)`

*Draw Peak Values Received*

Peak output line enable

Toggles setting the `multislider` to draw peak-output lines when displaying slider values. When followed by a 0, the sliders will not show any peaks.

Default: `0`

### ghostbar `(int, get/set)`

*% Ghost Bar on Thin Line*

Ghost bar display enable

When followed by a percentage value from 1 to 100, enables the drawing of a "ghost" bar when mode the `multislider` object is in Thin Line mode. A percentage value of 1 will draw a very light bar behind the Thin Line line, a value of 50 will draw a half-dark bar, and a value of 100 will draw a bar the same color as the Thin Line slider. When the word `ghostbar` is followed by a zero, this drawing mode is disabled (which it is by default).

Default: `0`

### listresize `(int, get/set)`

*Resize When Receiving Lists*

Resize When Receiving Lists

When enabled (default), the number of sliders will change in response to an incoming list, resizing to match the list length. When disabled, the number of sliders remains stable, without regard for the length of incoming lists.

Default: `1`

### orientation `(int, get/set)`

*Orientation*

Horizontal/vertical display toggle

The word `orientation` followed by a non-zero number will set the sliders to be drawn with a vertical orientation. When followed by a 0, `multislider` will be set to draw with a horizontal orientation.

Default: `1`

Values:
- `Horizontal` — TEXT_HERE
- `Vertical` — TEXT_HERE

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

### peakcolor `(float, size 4, get/set)`

*Peak Highlight Color*

Peak indicator color

Specifies the peak indicators when Peak-Hold display is turned on (see `peakhold` and `peakreset` messages). The default value is grey (`rgb2 127 127 127`).

### setminmax `(float, size 2, get/set)`

*Range*

Low/high range values

Sets the low and high range values for the `multislider` object. The default values are -1.0 and 1.0 for floating point sliders and 0 and 127 for integer sliders.

Default: `-1. 1.`

### setstyle `(int, get/set)`

*Slider Style*

Display style

Sets the display style of the `multislider` object. The default value is Thin Line (`setstyle 0`).

Default: `0`

Values:
- `Thin Line` — TEXT_HERE
- `Bar` — Display slider values as bars
- `Point Scroll` — TEXT_HERE
- `Line Scroll` — TEXT_HERE
- `Reverse Point Scroll` — TEXT_HERE
- `Reverse Line Scroll` — TEXT_HERE

### settype `(int, get/set)`

*Sliders Output Values*

Integer/floating point mode toggle

Sets the `multislider` object for integer (0) or floating point (1) operation. The Inspector can also be used to set the `multislider` object's type. The default is integer (`settype 0`).

Default: `1`

Values:
- `Integer` — Use integer values for operation
- `Floating-point` — Use integer values for operation

### shadowalpha `(float, get/set)`

*Shadow Alpha*

Shadow Alpha

The `shadowalpha` attribute sets the opacity of the gradient shadow used to draw bars. At 0 (the default), the gradient is invisible; at 1 it is completely opaque. `shadowalpha` must be non-zero for the other shadow drawing attributes to have an effect on the object's appearance.

Default: `0.`

### shadowblend `(float, get/set)`

*Shadow Blend*

Shadow Blend

Sets the amount of black blended with the object's `linecolor` to create the shadow. Values of `shadowblend` closer to 0 will be darker; values closer to 1 will be lighter.

Default: `0.`

### shadoworientation `(int, get/set)`

*Shadow Orientation*

Shadow Orientation

TEXT_HERE

Default: `0`

Values:
- `Same` — TEXT_HERE
- `Opposite` — TEXT_HERE
- `Orthogonal` — TEXT_HERE
- `Orthogonal Opposite` — TEXT_HERE
- `Diagonal from Top Left` — TEXT_HERE
- `Diagonal from Bottom Left` — TEXT_HERE
- `Diagonal from Top Right` — TEXT_HERE
- `Diagonal from Bottom Right` — TEXT_HERE

### shadowperbar `(int, get/set)`

*Individual Bar Shadows*

Individual Bar Shadows

TEXT_HERE

Default: `1`

### shadowproportion `(float, get/set)`

*Shadow Proportion*

Shadow Proportion

Sets the vertical mid point within the shadow gradient. 0 is at the bottom, 1 is at the top.

Default: `0.5`

### signed `(int, get/set)`

*Draw Sliders as Signed Display*

Unsigned/signed display mode toggle

Sets the signed or unsigned display mode for bar sliders. The default is 0 (off), and bar sliders are drawn from the minimum value. When this mode is set to 1 (on) sliders are drawn from zero to either a positive or negative slider value.

Default: `0`

### size `(atom_long, get/set)`

*Number of Sliders*

Number of sliders

Sets the number of sliders the `multislider` object has. The default is 1, and the maximum number of sliders is 4096.

Default: `1`

### slidercolor `(float, size 4, get/set)`

*Slider Color*

Slider color

Specifies the slider color of the `multislider` object. The default value is black (`frgb 0 0 0`).

### spacing `(int, get/set)`

*Slider Spacing (Space between Sliders)*

Slider spacing

Sets the amount of space (in pixels) between sliders. The default is 0 (all sliders touching one another).

Default: `0`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### thickness `(int, get/set)`

*Thin Line Thickness*

Thin line slider thickness

Sets the pen thickness of "thin line"style sliders. The default thickness is 2 pixels.

Default: `2`

## See Also

- [itable](itable.md)
- [kslider](kslider.md)
- [matrixctrl](matrixctrl.md)
- [pictslider](pictslider.md)
- [rslider](rslider.md)
- [slider](slider.md)
