# number~

**Module:** msp · **Category:** MSP U/I

> Signal monitor and constant generator

Use the `number~` object to display signal values or generate them.

The `number~` object has two different display modes. In Signal Monitor Mode it displays the value of the `signal` received in the left inlet. In Signal Output Mode it displays the value of the `float` or `int` most recently received in the left inlet, or entered directly into the `number~` box (the signal being sent out the left outlet). When a `number~` object is highlighted (indicated by a yellow downward arrow), numerical keyboard input changes its value. Clicking the mouse or pressing Return or Enter stores a pending typed number and sends it out the left outlet as the new signal value.

**Tags:** MSP, MSP U/I

## Inlets

- **0** (signal): Input to Display
- **1** (float): Ramp time in Milliseconds

## Outlets

- **0** (signal): Number Value as a Signal
- **1** (float): Signal Value

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current signal value

In signal output mode, a `bang` message will output the current signal value.

### `int input`

Function depends on inlet

Converted to `float`. In left inlet: The value is sent out the left outlet as a constant signal. When `number~` is in Signal Output display mode, the value is displayed. If the current ramp time is non-zero, the output signal will ramp between its previous value and the newly set value. In right inlet: Sets a ramp time in milliseconds. The default time is 0.

### `float input`

Function depends on inlet

In left inlet: The value is sent out the left outlet as a constant signal. When `number~` is in Signal Output display mode, the value is displayed. If the current ramp time is non-zero, the output signal will ramp between its previous value and the newly set value. In right inlet: Sets a ramp time in milliseconds. The default time is 0.

### `list input-value ramp-time`

Set a signal value and ramp time

The first number sets the value of the signal sent out the left outlet, and the second number sets the ramp time in milliseconds.

### `allow display-mode-availability`

Specicy allowable display modes

The word `allow`, followed by a number, sets what display modes can be used. `allow 1` restricts `number~` to signal output display mode. `allow 2` restricts `number~` to input monitor display mode. `allow 3` allows both modes, and lets the user switch between them by clicking on the left triangular area of `number~`.

### `flags appearance/behavior`

Legacy support

The `flags` message is provided for legacy support of the `number~` object; all the original functionality is now provided by object attributes.

### `ft1 input`

Set the ramp time

In right inlet: Sets a ramp time in milliseconds. The default time is 0.

### `max maximum-value`

Set the maximum output value

The word `max`, followed by an optional number, sets the maximum value of `number~` for signal output. Note that unlike a floating-point number box, the maximum value of `number~` is not restricted to being an integer value. If the word `max` is not followed by a number, any maximum value is removed.

### `min minimum-value`

Set the maximum output value

The word `min`, followed by an optional number, sets the minimum value of `number~` for signal output. Note that unlike a floating-point number box, the minimum value of `number~` is not restricted to being an integer value. If the word `min` is not followed by a number, any minimum value is removed.

### `mode display-mode`

Set the current display mode

The word `mode`, followed by a number, sets the current display mode, if it is currently allowed (see the `allow` message). `mode 1` sets signal output display mode. `mode 2` sets signal input monitor display mode.

### `(mouse)`

Click to choose monitor/output display modes

Clicking on the triangular area at the left side of `number~` will toggle between Signal Monitor display mode (green waveform) and Signal Output display mode (yellow or green downward arrow). When in Signal Output display mode, clicking in the area that displays the number changes the value of the signal sent out the left outlet of `number~` and/or selects it for typing.

### `set set-input`

Display a number without causing output

The word `set` followed by a number sets the `number~` object to display that number without causing output.

### `signal`

Signal input to be sampled and output

Any signal, the value of which is sampled and sent out the right outlet at regular intervals. When `number~` is in Signal Monitor display mode, the signal value is displayed.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Displayed/unclicked background color

Sets the color for the `number~` box object's displayed/unclicked background.

### bgcolor2 `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### ft1 `(float, get/set)`

*Ramp Time in Milliseconds*

Interpolation ramp time

The word `ft1`, followed by a number, sets the interpolation ramp time in milliseconds. The default time is 0.

Default: `0.`

### hbgcolor `(atom, get/set)`

TEXT_HERE

### htextcolor `(atom, get/set)`

TEXT_HERE

### interval `(float, get/set)`

*Update Interval in Milliseconds*

Display update interval

Sets the update interval, in milliseconds. This controls the rate at which the display is updated when `number~` is input monitor display mode, as well as the rate that numbers are sent out the object's right outlet.

Default: `100.`

### maximum `(atom, get/set)`

*Maximum*

Maximum display/output value

Sets the maximum value that can be displayed or sent out by the object.

Default: `<none>`

### minimum `(atom, get/set)`

*Minimum*

Minimum display/output value

Sets the minimum value that can be displayed or sent out by the object.

Default: `<none>`

### monitormode `(int, get/set)`

*Permit Signal Monitor Mode*

Signal monitor mode toggle

Toggles the signal monitor mode. The default is 1 (on).

Default: `1`

### numdecimalplaces `(int, get/set)`

*Number of Decimal Places*

Number of Decimal Places

Number of decimal places displayed

Default: `0`

### sigoutmode `(int, get/set)`

*Permit Signal Output Mode*

Signal output mode toggle

Toggles the signal output mode. The default is 1 (on).

Default: `1`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Number value text color

Sets the color for the `number~` box object's displayed/unclicked number values. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

## See Also

- [line~](line~.md)
- [sig~](sig~.md)
- [snapshot~](snapshot~.md)
