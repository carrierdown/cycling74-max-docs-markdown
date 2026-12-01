# flonum

**Module:** max · **Category:** U/I

> Display and output a number

Display, input, and output floating-point numbers in a number box.

Note: The way floating-point numbers are stored on your computer means that not all numbers can be represented. This means that you will often see values such as 2.3 displayed as 2.29999. Clicking in the `Float Display Correction` checkbox in the [Interface pane](interface_pane) of the Max Preferences Window will make the Max application round numbers and truncates them at what it guesses is the least significant digit.

**Tags:** Max, U/I

## Inlets

- **0**: Set Displayed Number and Repeat to Output

## Outlets

- **0**: Output Incoming or Entered Number
- **1**: bang When Tab Key Pressed

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current value

Sends the currently displayed number out the outlet.

### `int input`

Convert, store, display and output value

The number received in the inlet is stored and displayed in the [number box](flonum) and sent out the outlet.

### `float input`

Store, display and output value

The number received in the inlet is stored and displayed in the [number box](flonum) and sent out the outlet.

### `max maximum-value`

Set the maximum value limit

The word `max`, followed by a number, sets the maximum value that can be displayed or sent out by the [number box](flonum). The word `max` by itself sets the maximum to None (removes a prior maximum value constraint).

### `min minimum`

Set the minimum value limit

The word `min`, followed by a number, sets the minimum value that can be displayed or sent out by the [number box](flonum). The word `min` by itself sets the minimum to None (removes a prior minimum value constraint).

### `(mouse)`

Edit and output the float value

Clicking and dragging up and down on the number box with the mouse (when the patcher window is locked) moves the displayed value up and down, and outputs the new values continuously. In the float number box, dragging to the left of the decimal point changes the value in increments of 1. Dragging to the right of the decimal point changes the fractional part of the number in increments of 0.01. When the active patcher window is locked, numbers can be entered into a number box by clicking on it with the mouse and typing in a number on the computer keyboard. Typing the Return or Enter keys on Macintosh or the Enter key on Windows, or clicking outside the number box, sends the number out the outlet.

### `select`

Select for keyboard input

The word `select` will make the number box active so that you can type numbers straight into it (click on any empty space in a locked patcher to deselect it).

### `set input`

Store and display value with no output

The word `set`, followed by a number, sets the stored and displayed value to that number without triggering output.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the color for the [number box](flonum) object's displayed/unclicked background.

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border Color

Sets the color for the [number box](flonum) object's outline.

### cantchange `(int, get/set)`

*Can't Change*

Can't Change

Toggles the ability to disallow changes with the mouse or the computer keyboard. The default is 0 (mouse/keyboard output active).

Default: `0`

### hbgcolor `(float, size 4, get/set)`

*Highlighted Background Color*

Highlighted Background Color

Sets the RGBA values for the background of the [number box](flonum) when it is highlighted or being updated.

### htextcolor `(float, size 4, get/set)`

*Highlighted Text Color*

Highlighted Text Color

Sets the RGBA values for the number values displayed by the [number box](flonum) when it is highlighted or being updated.

### htricolor `(float, size 4, get/set)`

*Highlighted Triangle Color*

Highlighted Triangle Color

Sets the highlight color for the triangle inside the [number box](number) object that indicates that the contents are editable.

### maximum `(atom, get/set)`

*Maximum*

Maximum

Sets the maximum value that can be displayed or sent out by the [number box](flonum).

Default: `<none>`

### minimum `(atom, get/set)`

*Minimum*

Minimum

Sets the minimum value that can be displayed or sent out by the [number box](flonum).

Default: `<none>`

### mouseup `(int, get/set)`

*Send Value on Mouse Up*

Send Value on Mouse Up

Toggles the ability to send a number only when the mouse button is released, rather than continuously. The default is 0 (continuous display).

Default: `0`

### numdecimalplaces `(int, get/set)`

*Number of Decimal Places*

Number of Decimal Places

Specifies the number of decimal places used when displaying a value.

Default: `0`

### outputonclick `(int, get/set)`

*Send Value on Mouse Click*

Send Value on Mouse Click

Toggles outputting a value on mouse click.

Default: `0`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

Enables use of this object with [Max for Live Parameters](live_parameters) and allows for [setting initial parameter values](parameter_enable) in the Max environment.

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the color for the [number box](flonum) object's displayed/unclicked number values.

### triangle `(int, get/set)`

*Draw Triangle*

Draw Triangle

Toggles the drawing of a triangular arrow pointing to the number in the number box. The default is 1 (draw the triangle).

Default: `1`

### tricolor `(float, size 4, get/set)`

*Triangle Color*

Triangle Color

Sets the color for the triangle inside the [number box](number) object that indicates that the contents are editable.

### triscale `(float, get/set)`

*Triangle Scale Factor*

Triangle Scale Factor

Scales the size of the triangle drawn in the number box.

Default: `1.`

## See Also

- [float](float.md)
- [int](int.md)
