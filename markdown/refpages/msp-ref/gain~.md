# gain~

**Module:** msp · **Category:** MSP U/I

> Gain control

`gain~` is a slider that scales signals. It can also make a smooth transition as you move from one value of the slider to the next.

Parameters of line's formula that translates between slider values and the signal scalar can be changed via messages or by selecting the object and choosing `Get Info...` from the Max menu. The formula values are the same as for the `linedrive` object. The default values of range (158), base value (7.94231), and increment (1.071519) provide for a slider where 128 is full scale (multiplying by 1.0), 0 produces a zero signal, and 1 is 75.6 dB below the value at 127. A change of 10 in the slider produces a 6 dB change in the output. In addition, since the range is 158, slider values from 129 to 157 provide 17.4 dB of headroom. When the slider is at 157, the output signal is 17.4 dB louder than the input signal.

**Tags:** MSP, MSP U/I

## Inlets

- **0** (signal): Input to Scale, int Sets Value

## Outlets

- **0** (signal): Scaled Output
- **1** (signal): Slider Value

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send current slider value out right outlet

Sends current slider value out right outlet.

### `int slider-value`

Set a new audio gain/output value

In left inlet: Sets the value of the slider, ramps the output signal to the level corresponding to the new value over the specified ramp time, and outputs the slider's value out the right outlet.

### `float slider-value`

Set a new audio gain/output value

In left inlet: Converted to `int`. Sets the value of the slider, ramps the output signal to the level corresponding to the new value over the specified ramp time, and outputs the slider's value out the right outlet.

### `list slider-value`

Receive messages from `pattr` objects.

The object takes `list` messages in conjunction with `pattr` objects.

### `color value`

Set background color

Sets the `bgcolor` to a legacy color (from the 1990s) by index 0 - 15.

### `ft1 ramp-time`

Set the ramp time

In right inlet: Sets the ramp time in milliseconds. The default is 10 milliseconds.

### `(mouse)`

Click and drag to set the slider outlet

Clicking and dragging with the mouse sets the value of the slider, ramps the output signal to the level corresponding to the new value over the specified ramp time, and outputs the slider’s value out the right outlet.

### `set set-slider-value`

Set a new gain/output audio without outputting slider value

In left inlet: The word `set`, followed by a number, sets the value of the slider, ramps the output signal to the level corresponding to the new value over the specified ramp time, but does not output the slider's value out the right outlet.

### `setvalue ARG_NAME_0`

TEXT_HERE

### `signal`

Input signal to be scaled by the slider

In left inlet: The input signal to be scaled by the slider.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the first interior color (background) of the `gain~` object in RGBA format.

### bordercolor `(atom, get/set)`

Border Color

TEXT_HERE

### inc `(float, get/set)`

*Log Increment*

Set the increment value used to calculate the output scale factor based on the input value

Sets the increment value used to calculate the output scale factor based on the input value. The default value is 1.071519.

Default: `1.071519`

### interp `(float, get/set)`

*Ramp Time (ms)*

Set the interpolation ramp time in milliseconds for the `gain~` object

Sets the interpolation ramp time in milliseconds for the `gain~` object. The default is 10.

Default: `10.`

### interpinlet `(int, get/set)`

*Display Interpolation Inlet*

Display Interpolation Inlet

Toggles the display of the interpolation inlet.

Default: `0`

### knobcolor `(float, size 4, get/set)`

*Value Color*

Value Color

Sets the color of the knob and the stripes of the value color in RGBA format. The `knobcolor` attribute is mapped to the `color` style color.

### multislider `(int, get/set)`

*Multiple Sliders*

Multiple Sliders - Only applies to `mc.gain~`

This attribute only applies to `mc.gain~`. If `multislider` is enabled, the `mc.gain~` object will create a slider for each channel in its input multichannel signal, permitting independent level control of each channel. If the object is not wide or tall enough to show all the sliders, it remains in single slider mode until its size is adjusted.

Default: `0`

### orientation `(int, get/set)`

*Orientation*

Set the `gain~` object to a horizontal or vertical data display

Sets the `gain~` object to a horizontal or vertical data display. `Automatic`: (the default for `gain~` and `mc.gain~`) sets the display dependent on the size of the slider - longest side of the rectangle that describes the slider sets the orientation. `Horizontal` `Vertical`

Default: `0`

Values:
- `Automatic` — TEXT_HERE
- `Horizontal` — TEXT_HERE
- `Vertical` — TEXT_HERE

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial values of parameters](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### relative `(int, get/set)`

*Mousing Mode*

Mouse click response mode

Sets way that the `gain~` object responds to mouse clicks.

Default: `0`

Values:
- `Absolute` — Absolute mode
- `Relative` — Relative mode

### scale `(float, get/set)`

*Log Scale Value*

Base output value used to calculate the output scale factor

Sets the base output value used to calculate the output scale factor based on the input value. The default value is 7.94231. See the "Inspector" section for an explanation of the calculation. The word `size`, followed by a number, sets the range of `gain~` to the number. The values of the slider will then be 0 to the range value minus 1. The default value is 158.

Default: `7.94321`

### size `(int, get/set)`

*Number of Steps*

Number of steps (range)

Sets the number of steps (range) of the `gain~` object. The default value is 158.

Default: `158`

### stripecolor `(float, size 4, get/set)`

*Off Color*

Off Color

Sets the "off" color for the slider in RGBA format. The `stripecolor` attribute is mapped to the `elementcolor` style color.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [linedrive](linedrive.md)
