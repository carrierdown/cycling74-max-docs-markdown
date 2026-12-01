# pictctrl

**Module:** max · **Category:** U/I

> Picture-based control

Creating buttons, switches, knobs, and other controls using images from a picture file for its appearance.

Note: The `pictctrl` object object customarily uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows, we recommend that you install QuickTime and choose a complete install of all optional components to work with images other than PNG or PICT files.

**Tags:** Max, U/I

## Inlets

- **0**: int (0-1) Sets Value, read Opens File

## Outlets

- **0**: Button or Dial Value

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current value

Sends the current value of the `pictctrl` to the outlet.

### `int input`

Set current value, cause output

Sets the value of the button or knob set by the control, and sends the current value out the outlet. In button and toggle mode, the value must be either 0 or 1. In dial mode, the range of values is determined by `pictctrl` object's Range attribute.

### `float input`

Set current value, cause output

Converted to `int`.

### `(drag)`

Load an image using drag-and-drop

When a image file is dragged from the Max File Browser to a `pictctrl` object, the image will be loaded.

### `link filename`

Link image to `pictctrl`

The word `link`, followed by a filename to a file which has already been loaded into the `pictctrl` object will link the object with that file.

### `(mouse)`

Set current value, cause output

Clicking on the `pictctrl` object and dragging sends the current value out the outlet. Additional behaviors depend on how the object is configured using messages or setting attributes using the Inspector.

### `picture imagefile-name`

Read an image file from disk

The word `picture` followed by the name of an image file will read that file into the `pictctrl` object. The word with no name following opens a standard file dialog for choosing an image file.

### `read filename?`

Read an image file from disk

The word `read` followed by the name of an image file will read that file into the `pictctrl` object. The word with no name following opens a standard file dialog for choosing an image file.

### `readany filename`

Read any file as an image

The word `readany` followed by the name of a file will read any type of file into the `pictctrl` object and attempt to interpret it as a picture.

### `set input`

Set current value with no output

The word `set`, followed by a number, sets the value of the button or knob to that number, without triggering output.

## Attributes

### active `(int, get/set)`

*Enabled*

Toggle mouse control

Toggles mouse control of the `pictctrl` object. The default is 1 (enabled). If a separate set of inactive images is present in the `pictctrl` object's picture file and if the inactive images attribute is set, the `active` message will also change the appearance of the control.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### clickedimage `(int, get/set)`

*Dial Has Clicked Image*

Clicked control image flag

Toggles the use of an alternate set of image frames in your picture file to give the dial a different appearance when the user clicks on it and drags the mouse pointer. `clickedimage 0` disables this feature.

Default: `0`

### clickincrement `(int, get/set)`

*Dial Increment on Click*

Click-to-increment mode

Sets the output value to increment by 1 each time the object is clicked (Click to Increment mode). Any movement of the mouse after clicking is ignored. When the uppermost value is reached, the value returns to zero with the next click. All other mouse tracking modes are disabled. `clickincrement 0` disables Click to Increment mode.

Default: `0`

### clip `(int, get/set)`

*Clip Dial Value*

Clip mouse movement

Causes pictctrl, while in dial-mode, to clip mouse-movement within the range of the dial. When followed by a 0, `pictctrl` will wrap around to the minimum when it surpasses the maximum value (within the range of the dial) and vice versa to the maximum when it surpasses the minimum value.

Default: `1`

### degrees `(int, get/set)`

*Dial Tracking Degree Range*

Degrees of rotation

Specifies the degree-of-rotation `pictctrl` has while in dial-mode.

Default: `270`

### frames `(int, get/set)`

*Dial Number of Images*

Number of images (columns)

Specifies the number of images (columns) in the picture file. The number of frames does not have to be the same as the range of the control; the `pictctrl` object will use the nearest image for any given value.

Default: `10`

### imagemask `(int, get/set)`

*Has Image Mask*

Image mask flag

When non-zero, indicates that your picture file has an image mask. The default is 0 (no image mask). Enabling `imagemask` enables checking for transparent parts of an image. If the `threshold` attribute is set to a value greater than zero and less than one, mouse clicks on transport portions of an image will be ignored by `pictctrl`.

Default: `0`

### inactiveimage `(int, get/set)`

*Has Inactive Image*

Inactive image flag

When non-zero, indicates that your picture file has an additional row of images for its inactive state. The default is 0 (no inactive state).

Default: `0`

### mode `(int, get/set)`

*Control Type*

Operation mode

Selects mode of operation for the `pictctrl` object. `Button` (the default) `Toggle` `Dial mode`

Default: `0`

Values:
- `Button` — TEXT_HERE
- `Toggle` — TEXT_HERE
- `Dial` — TEXT_HERE

### multiplier `(int, get/set)`

*Dial Output Multiplier*

Multiplier value

Sets a multiplier value. When `pictctrl` is in dial mode, the object's value is multiplied by this number before being sent out the outlet. The multiplication happens before the addition of the Offset value. The default multiplier value is 1.

Default: `0`

### name `(symbol, get/set)`

*Image File*

Image file pathname

Designates the graphics file that the `pictctrl` object will use will use for the control's button or dial file. By convention, the `pictslider` object uses images saved in Portable Network Graphics (.png) format. If you are using Max on Windows and want to to work with images other than PNG or PICT files, we recommend that you install QuickTime and choose a complete install of all optional components. The symbol used as a filename must either be the name of a file in Max's current search path, or an absolute pathname for the file (e.g. " `MyDisk:/Documents/UI Pictures/CoolButton.png`").

Default: `<default>`

### offset `(atom_long, get/set)`

*Dial Minimum*

Offset value

Sets an offset value. When `pictctrl` is in dial mode, the offset value is added to the object's value before being sent out the outlet. The default offset value is 0.

Default: `0`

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

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### range `(int, get/set)`

*Dial Range*

Dial mode range

Sets the range of the `pictctrl` object when it is in dial mode. The default value is 128.

Default: `128`

### ratio `(int, get/set)`

*Dial Pixels Per Value Change*

Pixels/degrees for value change

Specifies how many pixels the mouse pointer must move before the value of the dial changes by one increment. If the `pictctrl` object is using Circular Tracking, the ratio message specifies how many degrees the cursor must move, relative to the center of the object, to increase the value by one.

Default: `2`

### snap `(int, get/set)`

*Snap Size to Picture Size*

Snap to image size

Sets `pictctrl` to snap to the image's original size. When followed by a 0, `pictctrl` will not snap to the image's original size.

Default: `0`

### threshold `(float, get/set)`

*Button Alpha Hit Threshold*

Button mode alpha hit threshold

The `threshold` attribute is the alpha value above which an image pixel's alpha value needs to exceed for a mouse click to register. This permits using an image with transparency where the transparent portion of the image will not register mouse clicks. In order for this attribute to have any effect it should be set to a value greater than zero but less than one (0.5 is a suggested value). Setting `threshold` to a higher value permits ignoring semi-transparent portions of an image. To ignore clicks on transparent parts of an image, you will also need to use a PNG format image file and tell the `pictctrl` object your image has transparency by enabling the `imagemask` attribute.

Default: `0.`

### trackcircular `(int, get/set)`

*Dial Circular Tracking*

Circular tracking mode

Sets the `pictctrl` object to respond when you click on it and drag the mouse in a circular arc relative to the control's center (Circular Tracking mode). Moving the mouse clockwise increases the control's value, and moving it counterclockwise decreases its value. Enabling circular tracking disables all other tracking modes. `trackcircular 0` disables circular tracking.

Default: `0`

### trackhorizontal `(int, get/set)`

*Dial Horizontal Tracking*

Horizontal tracking mode

Sets the `pictctrl` object to respond when you click on it and drag the mouse horizontally; moving the mouse to the right increases the object's value, and moving it to the left decreases the value. Enabling this mode of operation disables the Circular Tracking and Click to Increment modes (see the `clickincrement` and `trackcircular` messages).

Default: `0`

### tracking `(int, get/set)`

*Button Live Tracking*

Live tracking mode

Toggles live tracking. If live tracking is on, the `pictctrl` object will change its state if the mouse moves in and out of the rectangular border of the object with the mouse button held down. `tracking 0` disables live tracking

Default: `0`

### trackvertical `(int, get/set)`

*Dial Vertical Tracking*

Vertical tracking mode

Sets the `pictctrl` object to respond when you click on it and drag the mouse vertically; moving the mouse up increases the object's value, and moving it down decreases the value. Enabling this mode of operation disables the Circular Tracking and Click to Increment modes (see the `clickincrement` and `trackcircular` messages).

Default: `0`

## See Also

- [dial](dial.md)
- [kslider](kslider.md)
- [matrixctrl](matrixctrl.md)
- [pictslider](pictslider.md)
- [rslider](rslider.md)
- [slider](slider.md)
- [tab](tab.md)
- [textbutton](textbutton.md)
- [ubutton](ubutton.md)
