# mc.number~

**Module:** msp · **Category:** MSP U/I

> Multichannel signal monitor and constant generator

Use the `mc.number~` object to display or generate multichannel signal values.

The `mc.number~` object operates in two different modes. Switch modes by clicking on the icon on the left side of the object box. In *signal monitor mode* (denoted by a wave) it displays the value of the multichannel signal connected to its left inlet. Click one of the dots below the number to select an input channel for display. In *signal output mode* (denoted by a downward arrow), `mc.number~` displays a value received in the left inlet or entered into the object box. This number also becomes a constant signal value for a channel in `mc.number~`'s multichannel signal output. Highlight the object for typing by clicking on the number, or scroll on the number to change its value. Click one of the dots below the number display to select a channel for generating a signal.

**Tags:** MSP, mc

## Inlets

- **0** (multi-channel signal): Input to Display
- **1** (float): Output ramp time in Milliseconds

## Outlets

- **0** (multi-channel signal): Entered or received float values as a multichannel signal
- **1** (float): Sampled values from incoming signal
- **2** (float): Output Channel for Signal Value

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Does nothing

The `bang` message currently has no effect.

### `int input-value or ramp-time`

Function depends on inlet

Converted to `float`.

### `float input-value or ramp-time`

Function depends on inlet

In left inlet: The value becomes a constant signal for the currently displayed channel in the multichannel output. When `mc.number~` is in signal output mode, the value is displayed. If the ramp time is non-zero, the output signal will ramp between its previous value and the newly set value. In right inlet: Sets a ramp time in milliseconds. The default time is 0.

### `list input-value ramp-time`

Set a signal value and ramp time

The first number sets a constant value for the output signal (see the `float` message above for details), and the second number sets the ramp time in milliseconds.

### `allow display-mode-availability`

Set allowable display modes

The word `allow`, followed by a number, sets what display modes can be used. `allow 1` restricts `mc.number~` to signal output display mode. `allow 2` restricts `mc.number~` to input monitor display mode. `allow 3` (the default) premits the use of both modes, and lets you click on the icon at the left side of the object to switch between them.

### `flags appearance/behavior`

Legacy support

The `flags` message is provided for legacy support of the `mc.number~` object; all the original functionality is now provided by object attributes.

### `ft1 ramp time`

Set the ramp time

In right inlet: Sets a ramp time in milliseconds. The default time is 0.

### `max maximum value`

Sets a maximum output value

The word `max`, followed by an optional number, sets the maximum value of `mc.number~` for signal output. The word `max` with no arguments clears any previously set maximum value.

### `min minimum value`

Set a minimum output value

The word `min`, followed by an optional number, sets the minimum value of `number~` for signal output. The word `min` with no arguments clears any previously set minimum value.

### `mode display-mode`

Set the current display mode

The word `mode`, followed by a number, sets the current display mode, if it is currently allowed (see the `allow` message). `mode 1` sets signal output mode. `mode 2` sets signal input monitor mode.

### `(mouse)`

Switch display modes

Click on the icon at the left side of `number~` to switch between *signal monitor mode* (wave) and *signal output mode* (arrow). When in signal output mode, click on the number to highlight it for typing. Scroll on the number to change it. In either mode, click the dots below the number to choose a channel value to display.

### `set set input`

Display a number without causing output

The word `set` followed by a number sets the `mc.number~` object to display that number in signal output mode without causing output.

### `signal`

Multichannel signal input to be displayed and input

`mc.number~` samples values from a connected multichannel signal at a rate specified by its `interval` attribute. Sampled values are sent out the middle outlet, preceded by a channel index out the right outlet. When `mc.number~` is in *signal monitor mode*, it displays sampled values for the currently selected display channel.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

TEXT_HERE

### bgcolor2 `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### chans `(int, get/set)`

*Channels*

Fixed channel count

When the value of `chans` is non-zero the `mc.number~` object displays and outputs a fixed number of channels regardless of the number of channels in a connected multichannel signal. When `chans` is 0 (the default), the object auto-adapts to the channel count of the connected multichannel signal.

Default: `0`

### color `(float, size 4, get/set)`

*Channel Color*

Channel color

Sets the color of the active channel indicator.

### displaychan `(int, get/set)`

*Display Channel*

Display channel

The `displaychan` attribute sets the currently selected channel for display in either signal monitor mode or signal output mode. In addition, the value of `displaychan` attribute determines the output channel whose value will be set by numbers sent to the object's left inlet.

Default: `1`

### ft1 `(float, get/set)`

*Ramp Time in Milliseconds*

Output signal ramp time

The `ft1` attribute sets the ramp time of the output signal in milliseconds. The default time is 0.

Default: `0.`

### hbgcolor `(atom, get/set)`

TEXT_HERE

### htextcolor `(atom, get/set)`

TEXT_HERE

### interval `(float, get/set)`

*Update Interval in Milliseconds*

Display update interval

Sets the `mc.number~` object's display update rate (in milliseconds). This is also the rate at which the connected multichannel signal is sampled and output as float values out the object's middle outlet.

Default: `100.`

### maximum `(atom, get/set)`

*Maximum*

Maximum display and output value

Sets the maximum value that can be displayed or output.

Default: `<none>`

### minimum `(atom, get/set)`

*Minimum*

Minimum display and output value

Sets the minimum value that can be displayed or output.

Default: `<none>`

### monitormode `(int, get/set)`

*Permit Signal Monitor Mode*

Enable signal monitor mode

The `monitormode` attribute enables or disables signal monitor mode.

Default: `1`

### numdecimalplaces `(int, get/set)`

*Number of Decimal Places*

Number of Decimal Places

Sets the number of decimal places shown for a displayed or entered value.

Default: `0`

### sigoutmode `(int, get/set)`

*Permit Signal Output Mode*

Enable signal output mode

The `sigoutmode` attribute enables or disables signal output mode.

Default: `1`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Number value text color

Sets the color for the `mc.number~` object's number values. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

## See Also

- [mc/mc_visualization](mc/mc_visualization.md)
- [number~](number~.md)
- [line~](line~.md)
- [sig~](sig~.md)
- [snapshot~](snapshot~.md)
