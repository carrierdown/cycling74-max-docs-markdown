# ubutton

**Module:** max · **Category:** U/I

> Transparent button

Creates a transparant click-able region that can be placed over graphics or other objects. Produces a bang message when clicked.

The left-middle outlet sends a `bang` when the mouse is clicked on the button, and left outlet sends a `bang` when the mouse button is released. Note that you can resize `ubutton` when you create a new one - just continue dragging the mouse after placing the button in the patcher window.

**Tags:** Max, U/I

## Inlets

- **0**: Inverts Button and Sends bang out Left Outlet

## Outlets

- **0**: bang on Mouse-Up or Incoming Message
- **1**: bang on Mouse-Down
- **2**: Click Cursor Location
- **3**: 1 if Mouse Clicked Inside Button, 0 if Outside

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Function depends on mode

The `ubutton` object can operate in one of two modes. When the `ubutton` is in button mode (the default mode), it responds to a `bang` in its inlet by becoming highlighted briefly and sending a `bang` out its left outlet. When ubutton is in toggle mode, a `bang` in its inlet causes it to become (and stay) highlighted and send a `bang` out its right outlet; or, if it is already highlighted, it becomes unhighlighted and sends a bang out its left outlet.

### `int input`

Highlight the display area

If `ubutton` is waiting for a particular number (its Stay-on Value) and the incoming number matches it, the button is highlighted but nothing is sent out. If the incoming number does not match the number that `ubutton` is waiting for, the button is unhighlighted (or remains that way). If `ubutton` has a Stay-on Value of `0`, int is the same as `bang`.

### `float input`

Highlight the display area

Converted to `int`.

### `anything input?`

Function depends on mode

Converted to `bang`.

### `(mouse)`

Bang when clicked

In "button" mode, a mouse click on `ubutton` highlights it for as long as the mouse is held down, sending a `bang` out the right outlet when the mouse button is pressed down, and another `bang` out the left outlet when the mouse button is released. In "toggle" mode, a mouse click behaves the same as a `bang`. When the mouse is clicked, `ubutton` will send a 1 out the right outlet if the cursor is inside of the `ubutton` object's rectangle, and 0 if it is not. It will also send these messages when the mouse button is released. When the object is in "Track Mouse While Dragging" mode, these messages are sent continuously while the mouse button is held down after a click.

### `set input`

Function depends on mode

If `ubutton` is in toggle mode, `set 1` sets the `ubutton` object's toggle (highlights it) and `set 0` clears the `ubutton` object's toggle (unhighlights it). Other integer arguments for `set` will send the number to `ubutton`, for comparison to its Stay-on Value, without causing any output.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### dragtrack `(int, get/set)`

*Track Mouse Dragging*

Track mouse while dragging mode

The word `dragtrack`, followed by a non-zero number, enables "Track Mouse While Dragging" mode. In this mode, positional and inside/outside messages (described above for mouse clicks) are sent continuously while the mouse button is held down after a click. `dragtrack 0` disables this behavior, which is off by default. Dragging the mouse will continue to generate these message pairs until the mouse button is released. Drag tracking is off by default. It can also be enabled in the `ubutton` object's Inspector.

Default: `0`

### hilite `(int, get/set)`

*Highlighting*

Highlighting flag

Toggles the display of a highlight when `ubutton` is clicked.

Default: `1`

### hltcolor `(float, size 4, get/set)`

*Highlight Color*

Highlight Color

Sets the Highlight Color in RGBA format.

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode handling

Enables use of this object with [Max for Live Parameters](m4l/live_parameters).

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### rounded `(float, get/set)`

*Highlight Round-ness*

Highlight Round-ness

TEXT_HERE

### stay `(atom_long, get/set)`

*Stay Highlighted (or Not)*

Stay on value mode.

Selects the button mode. The modes are: 0 the `ubutton` object is in normal button mode. It does not look for any particular number. (any non-zero number) the object is in button mode and waits for the specified non-zero number. When that number is received in the inlet, no output is sent, but `ubutton` stays highlighted until some other message (or a mouse click) is received.

Default: `0`

### toggle `(int, get/set)`

*Mode*

Toggle mode

Selects the toggle mode. The modes are: 0 button mode (any non-zero number) toggle mode

Default: `0`

Values:
- `Button` — TEXT_HERE
- `Toggle` — TEXT_HERE

## See Also

- [button](button.md)
- [fpic](fpic.md)
- [led](led.md)
- [matrixctrl](matrixctrl.md)
- [pictctrl](pictctrl.md)
- [radiogroup](radiogroup.md)
- [tab](tab.md)
- [textbutton](textbutton.md)
