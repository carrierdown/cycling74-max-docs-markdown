# live.meter~

**Module:** m4l · **Category:** Live UI Objects, Live MSP Objects

> Live-style visual peak level indicator

`live.meter~` is a simple mono Live-style signal level meter that can be attached to any signal whose level is between -1 and 1 (other signals should be scaled first).

The visual output of the `live.meter~` shows the current signal level, the recent peak level, and provides a red "over" indicator if the signal is greater than or equal to 1. You can change the redrawing interval with the Interval attribute, and the orientation of the meter is set using the Orientation attribute.

**Tags:** Live, Live MSP Objects, Live UI Objects

## Inlets

- **0** (float/signal): Input to Meter
  (signal) Input Between 0-1 to Meter

## Outlets

- **0** (float): Amplitude (in dB)
  Peak Value For Each Metering Interval
- **1** (int): Channel for Amplitude Output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int signal-value`

Display an input value

Converted to `float`.

### `float signal-value`

Display an input value

When no signal is connected to the `live.meter~` object's inlet, a float number will set the meter to react as though a signal with equal amplitude peak-value has been passed to its input. Corresponding LEDs will light up and the peak-level value will be passed out the outlet (0.0 will show silence, 0.0 through 1.0 will light up to any but the overload LED, and anything above 1.0 will light all LEDs including overload).

### `db db-value`

Display a deciBel input value

The word `db`, followed by a floating point number that specficies a deciBel value, will set the `live.meter~` object to react as though a signal with that dB peak-value has been passed to its input. Corresponding LEDs will light up and the value will be passed out the outlet.

### `signal`

Display peak amplitude of the signal

The peak amplitude of the incoming signal is displayed by the on-screen level meter.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Enables (1) or disables (0) the meter display.

Default: `1`

### bgcolor `(float, size 4, get/set)`

*Background color*

Background color

Sets the background color in RGBA format.

### clip_size `(int, get/set)`

*Clip Size*

Clip Size

Sets the size of the region displaying the input greater than 1.0 (signal clipping).

Default: `0`

Values:
- `Normal` — TEXT_HERE
- `Extended` — TEXT_HERE
- `Disabled` — TEXT_HERE

### coldcolor `(float, size 4, get/set)`

*Cold Signal Color*

Cold signal color

Sets the Cold signal color in RGBA format.

### display_range `(float, size 2, get/set)`

*Display Range (dB)*

Display Range (dB)

Sets the display range of the meter in dB.

Default: `-70. 6.`

### drawpeakhold `(int, get/set)`

*Draw Peak Hold*

Draw Peak Hold

When enabled, short-term signal peaks are visually "held" momentarily.

Default: `1`

### hotcolor `(float, size 4, get/set)`

*Warning Signal Color*

Warning signal color

Sets the Warning signal color in RGBA format.

### inactivecoldcolor `(float, size 4, get/set)`

*Inactive Cold Signal Color*

Inactive Cold signal color

Sets the Cold signal (inactive) color in RGBA format.

### inactivewarmcolor `(float, size 4, get/set)`

*Inactive Warm Signal Color*

Inactive Warm signal color

Sets the Warm signal (inactive) color in RGBA format.

### interval `(int, get/set)`

*Maximum Refresh Interval in Milliseconds*

Sets the maximum update-time interval, in milliseconds, of the `live.meter~` display.

Sets the maximum update-time interval, in milliseconds, of the `live.meter~` display. The minimum update-interval is 10 milliseconds, the maximum is 2 seconds, and the default is 50 milliseconds. This message also sets the rate at which `meter~` sends out the peak value received in that time interval. The threshold_db or threshold_linear attributes are used to limit the refresh and the output, depending on the setting of the mode attribute.

Default: `20`

### mode `(int, get/set)`

*Mode*

Mode

Sets the display and output mode of the `live.meter~` object.

Default: `0`

Values:
- `deciBel` — TEXT_HERE
- `Linear` — TEXT_HERE

### orientation `(int, get/set)`

*Orientation*

Meter display orientation

Sets the orientation of the meter display. The options are Horizontal or Vertical

Default: `0`

Values:
- `Vertical` — TEXT_HERE
- `Horizontal` — TEXT_HERE

### overloadcolor `(float, size 4, get/set)`

*Overload Signal Color*

Overload signal color

Sets the Overload signal color in RGBA format.

### threshold_db `(float, get/set)`

*Redraw Threshold (dB)*

Redraw Threshold (dB)

When the `live.meter~` object's mode attribute is set to 0, this attribute sets the refresh threshold in deciBels. If the signal peak delta is greater than the threshold value, the object will be redrawn and the value sent out the outlet.

Default: `1.`

### threshold_linear `(float, get/set)`

*Redraw Threshold (Linear)*

Redraw Threshold (Linear)

When the `live.meter~` object's mode attribute is set to 1, this attribute sets the refresh threshold in deciBels. If the signal peak delta is greater than the threshold value, the object will be redrawn and the value sent out the outlet.

Default: `0.01`

### warmcolor `(float, size 4, get/set)`

*Warm Signal Color*

Warm signal color

Sets the Warm signal color in RGBA format.

## See Also

- [average~](average~.md)
- [gridmeter~](gridmeter~.md)
- [meter~](meter~.md)
- [scope~](scope~.md)
