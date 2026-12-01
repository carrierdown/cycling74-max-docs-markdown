# textbox

**Module:** max · **Category:** U/I

> Display and output numbers, lists, and messages

The `number` object displays and outputs either integers, floats, lists of numbers, or any message, depending on its format. `flonum` is a synonym for `number` in Float format, `listbox` is a synonym for `number` in List format, and `textbox` is a synonym for `number` in Text format.

**Tags:** Max, U/I

## Inlets

- **0**: Set Displayed Input and Repeat to Output

## Outlets

- **0**: Output Incoming or Entered Values
- **1**: bang When Tab Key Pressed
  Use this outlet to trigger a `select` message to another `number` box to create an interface for tabbing between objects.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the stored value

Sends the currently displayed value out the outlet

### `int input`

Display and output the value

An `int` value received will be displayed and sent out the outlet. The value will be converted to a `float` if the `number` box's `format` attribute is set to Float.

### `float input`

Display and output the value

`float` value received will be displayed and sent out the outlet. The value will be converted to an `int` if the `number` box's `format` attribute is set to Int or another integer-based format.

### `list ARG_NAME_0`

Display and output the value(s)

`list` received is displayed and sent out the outlet. If the `format` is set to List or Text, the entire list is stored and output. Otherwise only the first value in the list is stored and output.

### `anything ARG_NAME_0`

Display and output the value(s)

If any message is received and the `number` box's `format` is set to Text, the entire message is stored and output. If the `format` is set to Int or Float, an error message is posted to the Max console and no value is stored or output. If the `format` is set to List, no value is stored or output, but no error message is posted.

### `clear`

Clear list or message

When the `format` atrribute of `number` is set to List or Text, `clear` will clear the current list or message displayed.

### `max maximum`

Set the maximum allowed value

The word `max`, followed by a number, sets the maximum value that can be displayed or sent out by the `number` box. The word `max` by itself sets the maximum to None, removing any previously set maximum value.

### `min minimum`

Set the minimum allowed value

The word `min`, followed by a number, sets the minimum value that can be displayed or sent out by the `number` box. The word `min` by itself sets the minimum to None, removing any previously set minimum value.

### `(mouse)`

Edit and output the value

Clicking and dragging up and down on a `number` box with the mouse (when the patcher window is locked) moves the displayed value up and down, and outputs the new values continuously. In a float number box, dragging to the left of the decimal point changes the value in increments of 1. Dragging to the right of the decimal point changes the fractional part of the number in increments of 0.01. When the active patcher window is locked, numbers can be entered into a number box by clicking on it with the mouse and typing in a number on the computer keyboard. Typing the Return or Enter keys on Macintosh or the Enter key on Windows, or clicking outside the number box, sends the number out the outlet. You can also click on the number box and use the up or down arrows on your keyboard to increase or decrease the number by one. Shift+arrow jumps by tens. For the float number box, alt/option+arrow jumps by tenths. When the `format` of the `number` box is set to List, you can drag up or down on individual numbers within the list to change them. When the `format` of the `number` box is set to List or Text, you can select individual items in a list or message to replace them by typing, or select the entire contents to replace everything by typing.

### `select`

Select the object for entry

The word `select` will highlight the number box so you can type values into it. Clicking on any empty space in a locked patcher will deselect the object.

### `set input`

Set the value with no output

The word `set`, followed by a number, list or message, sets the stored and displayed value to that number without triggering output.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the color for the object's background

### bordercolor `(atom, get/set)`

TEXT_HERE

### cantchange `(int, get/set)`

*Can't Change*

Disallow changes

When `cantchange` is enabled, the value of the `number` box cannot be changed by text or mouse input. The value can be changed via an incoming message however.

Default: `0`

### format `(int, get/set)`

*Display Format*

Display format

Sets characteristics of the appearance and behavior of the `number` box. All formats restrict text entry to the characters displayed. For example, in Binary format you can only type 0 or 1.

Default: `0`

Values:
- `Decimal (Integer)` — TEXT_HERE
- `Hex` — TEXT_HERE
- `Roland Octal` — TEXT_HERE
- `Binary` — TEXT_HERE
- `MIDI` — TEXT_HERE
- `MIDI (C4)` — TEXT_HERE
- `Decimal (Floating-Point)` — TEXT_HERE
- `List` — TEXT_HERE
- `Text` — TEXT_HERE

### hbgcolor `(float, size 4, get/set)`

TEXT_HERE

### htextcolor `(float, size 4, get/set)`

TEXT_HERE

### htricolor `(float, size 4, get/set)`

*Highlighted Triangle Color*

Highlighted triangle color

Sets the highlight color for the triangle or other symbol indicating the object is highlighted for text entry by typing

### maximum `(atom, get/set)`

*Maximum*

Maximum allowed value

Sets the maximum value that can be displayed or output

Default: `<none>`

### minimum `(atom, get/set)`

*Minimum*

Minimum allowed value

Sets the minimum value that can be displayed or output

Default: `<none>`

### mousefilter `(int, get/set)`

*Send Value on Mouse Up*

Send Value on Mouse Up

When enabled, `mousefilter` only sends the value you change by scrolling the number up and down by dragging when you release the mouse button. When disabled, numbers are output as you scroll.

Default: `0`

### numdecimalplaces `(int, get/set)`

*Number of Decimal Places*

Number of Decimal Places

Sets the number of decimal places displayed for a `number` box whose `format` is set to Float.

Default: `0`

### outputonclick `(int, get/set)`

*Send Value on Mouse Click*

Send value on mouse click

When `outputonclick` is enabled, the current value of the object will be sent out when you click on it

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

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text color

Sets the color for drawing the text

### triangle `(int, get/set)`

*Draw Triangle*

Draw triangle

Toggles the drawing of the triangle or other symbol indicating the object is highlighted for text entry by typing

Default: `1`

### tricolor `(float, size 4, get/set)`

*Triangle Color*

Triangle color

Sets the color for the triangle or other symbol that indicates that the contents are editable.

### triscale `(float, get/set)`

*Triangle Scale Factor*

Triangle scale size

Scales the size of the triangle or other symbol drawn in the object

Default: `1.`

## See Also

- [float](float.md)
- [int](int.md)
