# pictslider

**Module:** max · **Category:** U/I

> Picture-based slider control

A slider control that uses pictures in external files for its appearance. It uses two pictures--one for the "knob" and one for the background over which the knob moves. The `pictslider` object has default pictures that are used if you do not want to supply pictures of your own, but its intended use is creating controls with customized appearances.

You can use the `pictslider` object to create horizontal or vertical sliders, as well as two-dimensional controllers (virtual trackpads or joysticks). Note: The `pictslider` object customarily uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows, we recommend that you install QuickTime and choose a complete install of all optional components to work with images other than PNG or PICT files.

**Tags:** Max, U/I

## Inlets

- **0**: int: Horizontal Value; list: Both Values
- **1**: int: Vertical Value

## Outlets

- **0**: Horizontal Value
- **1**: Vertical Value

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current value

In left inlet: Sends the current values of the `pictslider` to its outlets. The horizontal value is sent out the left outlet; the vertical value out its right outlet.

### `int input`

Function depends on inlet

In left inlet: sets the `pictslider` object's horizontal value. The value is also sent out the left outlet, and the `pictslider` object's current vertical value is sent out the right outlet. In right inlet: sets the `pictslider` object's vertical value. The value is also sent out the right outlet, and the control's current horizontal value is sent out the left outlet.

### `float input`

Function depends on inlet

Converted to `int`.

### `list horizontal vertical`

Set horizontal and vertical values

In left inlet: A list of two numbers sent to the left inlet sets the `pictslider` object's horizontal value to the first number and its vertical value to the second. The two values are sent out the left and right outlets.

### `(drag)`

Load an image using drag-and-drop

When a image file is dragged from the Max File Browser to a `pictslider` object, the image will be loaded as the object's background image.

### `bkgndpicture filename`

Load an image file for background appearance

The word `bkgndpicture`, followed by a symbol that specifies a filename, designates the graphics file that the `pictslider` object will use for the control's background image. By convention, the `pictslider` object uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows and want to to work with images other than PNG or PICT files, we recommend that you install QuickTime and choose a complete install of all optional components. The symbol used as a filename must either be the name of a file in Max's current search path, or an absolute pathname for the file (e.g. " `MyDisk:/Documents/UI Pictures/CoolBkgnd.png`").

### `knobpicture filename`

Load an image file for knob appearance

In left inlet: The word `knobpicture`, followed by a symbol that specifies a filename, designates the graphics file that the `pictslider` object will use for the control's knob file. The symbol used as a filename must either be the name of a file in Max's current search path, or an absolute pathname for the file (e.g. " `MyDisk:/Documents/UI Pictures/CoolKnob.png`"). The word `knobpicture` by itself puts up a standard Open Document dialog box.

### `(mouse)`

Set current value, cause output

Clicking on the `pictctrl` object and dragging sends the current value out the outlet. Additional behaviors depend on how the object is configured using messages or setting attributes.

### `readanybkgnd filename`

Load any file for background appearance

The word `readanybkgnd` followed by the name of a file will read any type of file into the `pictslider` object and attempt to interpret it as a background image.

### `readanyknob filename`

Load any file for knob appearance

The word `readanyknob` followed by the name of a file will read any type of file into the `pictslider` object and attempt to interpret it as a knob image.

### `set horizontal vertical?`

Set horizontal and vertical values

In left inlet: The word `set`, followed by a number, sets the pictcslider object's horizontal value but does not send the value out its left outlet.The word `set`, followed by two numbers, sets the `pictslider` object's horizontal value to the first number and its vertical value to the to the second number, but does not send the values out its outlets. In right inlet: The word `set`, followed by a number, sets the `pictslider` object's vertical value, but does not send the value out its right outlet.

### `track ratio`

Set tracking ratio

In left inlet: The word `track`, followed by a float, sets the tracking ratio for horizontal movements of the `pictslider` object's knob. In right inlet: The word `track`, followed by a float, sets the tracking ratio for vertical movements of the `pictslider` object's knob.

## Attributes

### active `(int, get/set)`

*Enabled*

Toggle mouse control

Toggles mouse control of the `pictslider` object. The default is 1 (enabled). If a separate set of inactive images is present in the pictslider object's graphics file and if the inactive images attribute is set, the active message will also change the appearance of the control.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of the `pictslider` object in RGBA format.

### bkgnddrag `(int, get/set)`

*Background Drag*

Background drag mode

Toggles background drag mode for the `pictslider` object. When this mode is enabled, clicking and dragging anywhere in the background area of the slider will move the knob; the knob will move relative to the motion of the mouse, just as if you had clicked in the knob itself. The message `bkgnddrag 0` disables this mode. You must also uncheck the KnobJumps to Click Location checkbox in the `pictslider` object's Inspector or send the object a `jump 0` message to enable this mode.

Default: `0`

### bkgndpict `(symbol, get/set)`

*Background Image File*

Background image file

Designates the graphics file that the `pictslider` object will use for the control's background image. The symbol used as a filename must either be the name of a file in Max's current search path, or an absolute pathname for the file (e.g. " `MyDisk:/Documents/UI Pictures/CoolBkgnd.png`").

Default: `<default>`

### bkgndsize `(int, get/set)`

*Size To Background Image*

Adjust object size to image

Sets the `pictslider` object to change the size of the object to match the size of the background picture. After receiving this message, the object's size cannot be changed. `bkgndsize 0` allows the control to be resized in the usual manner by dragging its lower-right corner.

Default: `0`

### bottommargin `(int, get/set)`

*Bottom Margin*

Bottom margin

Sets the bottom margin, in pixels, for the `pictslider`. The margin reduces the area in which the knob moves; if a margin is zero, the knob can move all the way to the bottom of the slider.

Default: `0`

### bottomvalue `(atom_long, get/set)`

*Value at Bottom*

Value at slider bottom

Sets the values emitted by the `pictslider` object when the knob is moved as far as possible to the bottom. The message `bottomvalue 100` will cause the control to send 100 out of its left outlet when the knob is moved all the way to the bottom.

Default: `0`

### clickedimage `(int, get/set)`

*Has Clicked Image*

Clicked image flag

Specifies that the graphics file used by the `pictslider` object contains an additional image to be displayed when the control is clicked.

Default: `1`

### color `(float, size 4, get/set)`

*Knob Color*

Knob Color

Sets the knob color of the `pictslider` object in RGBA format.

### elementcolor `(float, size 4, get/set)`

*Knob Drag Interior Color*

Knob Drag Interior Color

Sets the knob color of the `pictslider` object when it is dragged in RGBA format.

### horizontaltracking `(float, get/set)`

*Horizontal Tracking Amount*

Horizontal tracking ratio

Sets the horizontal tracking ratio for movements of the `pictslider` object's knob. The default value is 1.0. Values greater than one cause the knob to move more quickly when dragged; values less than one cause it to move more slowly.

Default: `1.`

### imagemask `(int, get/set)`

*Has Image Mask*

Image mask flag

When set to 1, specifies that the graphics file used by the `pictslider` object contains image masks. This attribute is present for legacy support - it has been superseded by the use of alpha channels in images.

Default: `0`

### inactiveimage `(int, get/set)`

*Has Inactive Image*

Inactive image flag

When set to non-zero, specifies that the graphics file used by the `pictslider` object contains additional images for the object's inactive state.

Default: `1`

### invisiblebkgnd `(int, get/set)`

*Transparent Background*

Surpress background display

When set to non-zero, the `pictslider` object will not draw any background image. The knob will appear to float above any objects underneath it.

Default: `0`

### jump `(int, get/set)`

*Knob Jumps to Click Location*

Jump to location flag

When set to non-zero, makes `pictslider` move the knob to the position of the cursor if you click in the object outside of the knob. `jump 0` disables this behavior; you must click in the knob itself to move it.

Default: `1`

### knobpict `(symbol, get/set)`

*Knob Image File*

Knob image file

Designates the graphics file that the `pictslider` object will use for the control's knob image. By convention, the `pictslider` object uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows and want to to work with images other than PNG or PICT files, we recommend that you install QuickTime and choose a complete install of all optional components. The symbol used as a filename must either be the name of a file in Max's current search path, or an absolute pathname for the file (e.g. " `MyDisk:/Documents/UI Pictures/CoolKnob.png`").

Default: `<default>`

### leftmargin `(int, get/set)`

*Left Margin*

Left margin

Sets the left margin, in pixels, for the `pictslider`. The margin reduces the area in which the knob moves; if a margin is zero, the knob can move all the way to the left of the slider.

Default: `0`

### leftvalue `(atom_long, get/set)`

*Value at Left Side*

Value at slider left

Sets the values emitted by the `pictslider` object when the knob is moved as far as possible to the left. The message `leftvalue 100` will cause the control to send 100 out of its left outlet when the knob is moved all the way to the left.

Default: `0`

### movehorizontal `(int, get/set)`

*Track Horizontal Movement*

Horizontal move mode

When set to non-zero, allows the knob to change when the mouse is moved horizontally. The message `movehorizontal 0` prevents the knob from moving when the mouse is moved horizontally.

Default: `1`

### movevertical `(int, get/set)`

*Track Vertical Movement*

Vertical move mode

When set to non-zero, allows the knob to change when the mouse is moved vertically. The message `movevertical 0` prevents the knob from moving when the mouse is moved vertically.

Default: `1`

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

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping). (default = 1).

Default: `1`

### rightmargin `(int, get/set)`

*Right Margin*

Right margin

Sets the right margin, in pixels, for the `pictslider`. The margin reduces the area in which the knob moves; if a margin is zero, the knob can move all the way to the right of the slider.

Default: `0`

### rightvalue `(atom_long, get/set)`

*Value at Right Side*

Value at slider right

Sets the values emitted by the `pictslider` object when the knob is moved as far as possible to the right. The message `rightvalue 100` will cause the control to send 100 out of its left outlet when the knob is moved all the way to the right.

Default: `127`

### scaleknob `(int, get/set)`

*Scale Knob*

Knob image stretch mode

When set to non-zero, tells the `pictslider` object to stretch or shrink the knob when you change the size of the entire object. `scaleknob 0` will result in the knob always being drawn at its original size.

Default: `0`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### topmargin `(int, get/set)`

*Top Margin*

Top margin

Sets the top margin, in pixels, for the `pictslider`. The margin reduces the area in which the knob moves; if a margin is zero, the knob can move all the way to the top of the slider.

Default: `0`

### topvalue `(atom_long, get/set)`

*Value at Top*

Value at slider top

Sets the values emitted by the `pictslider` object when the knob is moved as far as possible to the top. The message `topvalue 100` will cause the control to send 100 out of its left outlet when the knob is moved all the way to the top.

Default: `127`

### verticaltracking `(float, get/set)`

*Vertical Tracking Amount*

Vertical tracking ratio

Sets the vertical tracking ratio for movements of the `pictslider` object's knob. The default value is 1.0. Values greater than one cause the knob to move more quickly when dragged; values less than one cause it to move more slowly.

Default: `1.`

## See Also

- [dial](dial.md)
- [kslider](kslider.md)
- [multislider](multislider.md)
- [nslider](nslider.md)
- [pictctrl](pictctrl.md)
- [rslider](rslider.md)
- [slider](slider.md)
- [tab](tab.md)
- [textbutton](textbutton.md)
- [ubutton](ubutton.md)
