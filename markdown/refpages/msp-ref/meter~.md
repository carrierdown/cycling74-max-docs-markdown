# meter~

**Module:** msp · **Category:** MSP U/I

> Visual peak level indicator

Use the `meter~` object to monitor any signal in the range -1 and 1 (other signals should be scaled first).

Each "LED" on the meter represents a change of 3dB from the previous step, by default. The red "over" LED comes on if the signal is greater than or equal to 1, and lasts for about a second. You can change the redrawing interval with the interval message. Resizing the meter gives its vertical or horizontal orientation, depending on whether its height is greater than its width or vice versa. `meter~` outputs the peak signal value received every redrawing interval. Additional appearance settings, such as number of LEDs, and their colors can be set using the object's Inspector. mc.meter~ can be used to monitor multichannel signals, and automatically adapts to the number of channels received.

**Tags:** MSP, MSP U/I

## Inlets

- **0** (signal): Input Between 0-1 to Meter

## Outlets

- **0**: Peak Value For Each Metering Interval

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int input-peak-value`

Set the meter to display a value

Converted to `float`. A value will set the meter to react as though a signal with equal amplitude peak-value has been passed to its input. Corresponding LEDs will light up and the peak-level value will be passed out the outlet (0.0 will show silence, 0.0 through 1.0 will light up to any but the overload LED, and anything above 1.0 will light all LEDs including overload).

### `float input-peak-value`

Set the meter to display a value

A float value will set the meter to react as though a signal with equal amplitude peak-value has been passed to its input. Corresponding LEDs will light up and the peak-level value will be passed out the outlet (0.0 will show silence, 0.0 through 1.0 will light up to any but the overload LED, and anything above 1.0 will light all LEDs including overload).

### `(mouse)`

Click and drag to reorient the meter display

When the patcher window is unlocked, you can reorient a `meter~` from horizontal to vertical by dragging its resize area and changing its shape.

### `signal`

Display the peak amplitude

The peak amplitude of the incoming signal is displayed by the LEDs of the on-screen level meter. When a multichannel signal is received, the peak amplitude of each channel will be displayed.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the RGBA values for the background color of the `meter~` object.

### bordercolor `(atom, get/set)`

TEXT_HERE

### coldcolor `(float, size 4, get/set)`

*Cold Signal Color*

Cold signal color

Sets the RGBA values for the cold signal color of the `meter~` object.

Default: `0. 0.6 0. 1.`

### dbperled `(int, get/set)`

*DeciBels per Led*

dB amount per LED

Sets the amount of signal level in deciBels represented by each LED. By default each LED represents a 3dB change in volume from its neighboring LEDs.

Default: `3`

### hotcolor `(float, size 4, get/set)`

*Warning Signal Color*

LED hot range color

Sets the RGBA values for the LED color for the upper "hot" range of the `meter~` object.

Default: `1. 0.6 0. 1.`

### interval `(atom_long, get/set)`

*Refresh Interval in Milliseconds*

Update interval

Sets the update-time interval, in milliseconds, of the `meter~` display. The minimum update-interval is 10 milliseconds, the maximum is 2 seconds, and the default is 50 milliseconds. This message also sets the rate at which `meter~` sends out the peak value received in that time interval.

Default: `50`

### monotone `(int, get/set)`

*Monotone*

Monotone

Toggles single-color display for level indicators

Default: `0`

### nhotleds `(int, get/set)`

*Number of Hot Leds*

Number of "hot" warning LEDs

Sets the total number "hot" warning LEDs displayed on the `meter~` object (corresponding to the color set by the `rgba2` message).

Default: `3`

### ntepidleds `(int, get/set)`

*Number of Tepid Leds*

Number of "tepid" mid-range LEDs

Sets the total number "tepid" mid-range LEDs displayed on the `meter~` object (corresponding to the color set by the `rgba5` message).

Default: `3`

### numleds `(int, get/set)`

*Total Number of Leds*

Number of LEDS

The word `numleds`, followed by a number between 10 and 20, sets the total number of LEDs displayed on the `meter~` object. The range is 10-20 LEDs.

Default: `12`

### nwarmleds `(int, get/set)`

*Number of Warm Leds*

Number of "warm" lower-mid-range LEDs

Sets the total number "warm" lower-mid-range LEDs displayed on the `meter~` object (corresponding to the color set by the `rgba4` message).

Default: `3`

### offcolor `(float, size 4, get/set)`

*Off Color*

Off Color

Sets the color for the "off" level indicators. The `offcolor` attribute is mapped to the `elementcolor` style color.

### oncolor `(float, size 4, get/set)`

*On Color*

On Color

Sets the color for the "on" level indicators. The `oncolor` attribute is mapped to the `color` style color.

### orientation `(int, get/set)`

*Orientation*

Orientation

Sets the orientation of the `meter~` object. When set to 0 (automatic), the orientation will automatically change based on the dimensions of the object.

Default: `0`

Values:
- `Automatic` — TEXT_HERE
- `Horizontal` — TEXT_HERE
- `Vertical` — TEXT_HERE

### overloadcolor `(float, size 4, get/set)`

*Overload Signal Color*

"Over" indicator color

Sets the RGBA values for the LED color for the "over" indicator of the `meter~` object.

Default: `1. 0. 0. 1.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### tepidcolor `(float, size 4, get/set)`

*Tepid Signal Color*

Lower-middle "tepid" range color

Sets the RGBA values for the LED color for the lower-middle "tepid" range of the `meter~` object.

Default: `0.6 0.73243 0. 1.`

### warmcolor `(float, size 4, get/set)`

*Warm Signal Color*

Upper-middle "warm" range color

Sets the RGBA values for the LED color for upper-middle "warm" range of the `meter~` object.

Default: `0.8545 0.8545 0. 1.`

## See Also

- [average~](average~.md)
- [gridmeter~](gridmeter~.md)
- [scope~](scope~.md)
