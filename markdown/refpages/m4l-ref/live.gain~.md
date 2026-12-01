# live.gain~

**Module:** m4l · **Category:** Live UI Objects, Live MSP Objects

> Decibel volume slider and monitor

`live.gain~` is a slider that scales input audio signals and provides a visual indication of the current sound level on a deciBel scale.

**Tags:** Live, Live MSP Objects, Live UI Objects

## Inlets

- **0** (signal): Audio Signal to be Scaled (ch 1), (Int/Float) Parameter Value (-70.00-6.00)
- **1** (signal): Audio Signal to be Scaled (ch 2)

## Outlets

- **0** (signal): Scaled Signal (ch 1)
- **1** (signal): Scaled Signal (ch 2)
- **2** (int/float): Parameter Value (-70.00-6.00)
- **3** (int/float): Parameter Raw Value (0.-1.)
- **4** (float/list): Amplitude of Both Channels (in dB)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send the current value out the outlet

Sends the current value out the outlet.

### `int db-input`

Set the level (in dB)

The number received in the inlet sets the level (in dB).

### `float db-input`

Set the level (in dB)

The number received in the inlet sets the level (in dB).

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.gain~` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restore and output the initial value

Restore and output the initial value.

### `(mouse)`

Click and drag to change the amplification.

Click and drag the slider to change the amplification. Hold down the Shift key for more precise mouse control.

### `outputvalue`

Send the current value out the outlet

Sends the current value out the outlet.

### `rawfloat input`

Store a raw normalized value, convert to real, display, and output

A raw normalized value (between 0. and 1.) received in the inlet is converted to a real value, stored, displayed by `live.gain~` object, and the current value is sent out the outlet.

### `set set-slider-value`

Set the current value without causing output

Sets the current value without causing output.

### `signal`

Function depends on inlet

In left inlet: The input signal (left channel) to be scaled. In right inlet: The input signal (right channel) to be scaled.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When the `active` attribute is set to 0, mouse action does not cause output and the inactive colors are used.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### channels `(int, get/set)`

*Channels*

Channels

Sets the number of channels (up to 64). For more channels, you can use `mc.live.gain~`.

Default: `2`

### clip_size `(int, get/set)`

*Clip Size*

Clip size

Sets the clipping zone size.

Default: `0`

Values:
- `Normal` — Normal
- `Extended` — Extended

### coldcolor `(float, size 4, get/set)`

*Cold Signal Color*

Cold signal color

Sets the Cold signal color in RGBA format.

### display_range `(float, size 2, get/set)`

*Display Range (dB)*

Display range (dB)

Sets the range, in deciBels, displayed by the `live.gain~` object. By default, the the display range is set to the same values as the range of the object itself (-70dB - +6dB).

Default: `-70. 6.`

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the display color for the `live.gain~` object's border in RGBA format.

### hotcolor `(float, size 4, get/set)`

*Warning Signal Color*

Warning signal color

Sets the Warning signal color in RGBA format.

### inactivecoldcolor `(float, size 4, get/set)`

*Inactive Cold Signal Color*

Inactive cold signal color

Sets the Cold signal (inactive) color in RGBA format.

### inactivewarmcolor `(float, size 4, get/set)`

*Inactive Warm Signal Color*

Inactive warm signal color

Sets the Warm signal (inactive) color in RGBA format.

### interp `(float, get/set)`

*Ramp Time (ms)*

Ramp time

Sets the ramp time in milliseconds. The default is 10 milliseconds.

Default: `10.`

### interval `(int, get/set)`

*Refresh Interval in Milliseconds*

Refresh interval

Sets the update time interval of the meter display, in milliseconds. The minimum update interval is 10 milliseconds, the maximum is 2 seconds. This message also sets the rate at which the `live.gain~` object sends out the list of peak values (in dB) for each channel received in that time interval.

Default: `20`

### livemode `(int, get/set)`

*Live Mode*

Live Mode

When enabled, the live.gain~ UI displays a db level label.

### metering `(int, get/set)`

*Metering*

Metering

Specifies whether the `live.gain~` object displays and outputs the signal level pre-fader (0) or post-fader (1).

Default: `1`

Values:
- `Pre Fader` — TEXT_HERE
- `Post Fader` — TEXT_HERE

### mode `(int, get/set)`

*Mode*

Metering display mode

The `mode` attribute allows you to specify metering to be displayed.

Default: `0`

Values:
- `deciBel` — DeciBel display
- `Linear` — Linear display

### modulationcolor `(float, size 4, get/set)`

*Modulation Color*

Modulation color

Sets the modulation color of `live.gain~` object in RGBA format.

### orientation `(int, get/set)`

*Orientation*

Display orientation

Sets the `slider` object to a horizontal or vertical data display.

Default: `0`

Values:
- `Vertical` — Vertical display
- `Horizontal` — Horizontal display

### overloadcolor `(float, size 4, get/set)`

*Overload Signal Color*

Overload signal color

Sets the Overload signal color in RGBA format.

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### relative `(int, get/set)`

*Mousing Mode*

Mousing Mode

Sets the mode for mouse behavior.

Default: `0`

Values:
- `Absolute` — Absolute mode
- `Relative` — Relative mode

### showname `(int, get/set)`

*Display Parameter Name*

Display parameter name

Toggles the display of the parameter name. The default is 1 (on).

Default: `1`

### shownumber `(int, get/set)`

*Display Parameter Value*

Display parameter value

Toggles the display of the gain parameter value. The default is 1 (on).

Default: `1`

### slidercolor `(float, size 4, get/set)`

*Slider Background color*

Slider background color

Sets the slider background color in RGBA format.

### textcolor `(float, size 4, get/set)`

*Text Color*

Text color

Sets the display color for the `live.gain~` object's text in RGBA format.

### thickness `(int, get/set)`

*Meter Thickness*

Meter Thickness

Sets the thickness (width or height, depending on the orientation) of each channel's meter in pixels. The default is 5, the minimum is 1, and the maximum is 40 pixels. Reducing the thickness can be helpful when working with large numbers of channels.

Default: `5`

### threshold_db `(float, get/set)`

*Redraw Threshold (dB)*

Set the redraw threshold for dB display

Sets the redraw threshold for dB display. This allows you to balance the redrawing / efficiency. The maximum refresh rate is set by the `interval` attribute.

Default: `1.`

### threshold_linear `(float, get/set)`

*Redraw Threshold (Linear)*

Set the redraw threshold for linear display

Sets the redraw threshold for linear display. This allows you to balance the redrawing / efficiency. The maximum refresh rate is set by the `interval` attribute.

Default: `0.01`

### tribordercolor `(float, size 4, get/set)`

*Triangle Border Color (No Focus)*

Triangle border color (no focus)

Sets the triangle border color in RGBA format. This is only used when the `live.gain~` object does not have the focus.

### tricolor `(float, size 4, get/set)`

*Triangle Color (No Focus)*

Triangle color (no focus)

Sets the triangle color in RGBA format. This is only used when the `live.gain~` object does not have the focus.

### trioncolor `(float, size 4, get/set)`

*Triangle Color (Focus)*

Triangle color (focus)

Sets the triangle color in RGBA format. This is only used when the `live.gain~` object does have the focus.

### warmcolor `(float, size 4, get/set)`

*Warm Signal Color*

Warm signal color

Sets the Warm signal color in RGBA format.

## See Also

- [gain~](gain~.md)
- [meter~](meter~.md)
