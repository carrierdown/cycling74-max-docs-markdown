# waveform~

**Module:** msp · **Category:** MSP U/I

> buffer~ viewer and editor

Use the `waveform~` object to view or edit the contents of a `buffer~`.

**Tags:** MSP, MSP U/I

## Inlets

- **0** (float): Display Start (ms)
- **1** (float): Display Length (ms)
- **2** (float): Selection Start (ms) / (list) Selection Start - Selection End
- **3** (float): Selection End (ms)
- **4** (float): Link In (for multi-channel viewing)

## Outlets

- **0** (float): Display Start (ms)
- **1** (float): Display Length (ms)
- **2** (float): Selection Start (ms)
- **3** (float): Selection End (ms)
- **4** (float): Mouse Output (x,y,state)
- **5** (float): Link Out (for multi-channel viewing)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Function depends on inlet

A bang in any inlet will cause `waveform~` to dump/output the value to which it is set specific to the inlet in which the `bang` is received.

### `int display-settings`

Function depends on inlet (data converted to floats)

Converted to `float` specific to each inlet. In left inlet: Sets the display start time in milliseconds. Changing this value will offset and/or zoom the view, so that the requested time in the `buffer~` sample data is aligned to the left edge of the display. The default is 0 (display starts at the beginning of the target `buffer~`). In 2nd inlet: Sets the display length in milliseconds. The default is the length of the `buffer~`. In 3rd inlet: Sets the start time of the selection range in milliseconds. In 4th inlet: Sets the end time of the selection range in milliseconds.

### `float display-settings`

Function depends on inlet

In left inlet: Sets the display start time in milliseconds. Changing this value will offset and/or zoom the view, so that the requested time in the `buffer~` sample data is aligned to the left edge of the display. The default is 0 (display starts at the beginning of the target `buffer~`). In 2nd inlet: Sets the display length in milliseconds. The default is the length of the `buffer~`. In 3rd inlet: Sets the start time of the selection range in milliseconds. In 4th inlet: Sets the end time of the selection range in milliseconds.

### `list start length select-start select-end select-start-ms select-end-ms`

Receive link data from other `waveform~` objects

In 5th inlet: The 5th inlet provides a link input, which allows any number of `waveform~` objects to share their start, length, select start, and select end values. Whenever any of these values changes, `waveform~` sends them all as a list out its right outlet. If this outlet is connected to the link input of another `waveform~` object, it will be updated as it receives the lists. To complete the circuit, the second `waveform~` object's list output can be connected to the link input of the first. Then, changes in either one (via mouse clicks, etc.) will be reflected in the other. This is mainly useful when the `waveform~` objects are viewing different channels of the same `buffer~`. Any number of `waveform~` objects can be linked in this fashion, forming one long, circular chain of links. In this case `waveform~` will prevent feedback from occurring.

### `(drag)`

Function depends on `setmode` attribute

Click and drag behavior for the `waveform~` object varies according to the object's mode of operation (see the `setmode` attribute).

### `bpm tempo beats-per-bar`

Specify beats per minute as the time reference unit

Specifies beats per minute as the time reference unit, relative to a tempo and number of beats per bar, both of which you can set with the `bpm` message. `waveform~` can also calculate a tempo that fits your current selection, via the `setbpm` message.

### `buftime drawing-interval`

Set the minimum drawing interval in milliseconds when a `waveform~` object is redrawn

The word `buftime`, followed by a number between 20 and 60000, sets the minimum drawing interval in milliseconds when a `waveform~` object is redrawn due to changes in its associated `buffer~` object. Setting a higher number value will make some difference in CPU utilization. The default value is 500ms.

### `crop`

Crop the `buffer~` contents to the current selection

The `crop` message will trim the audio data in the target `buffer~` to the current selection. It resizes the `buffer~` to the selection length, copies the selected samples into it, and displays the result at default settings. The `buffer~` is erased, except for the selected range. This is a "destructive edit," and cannot be undone.

### `line time`

Draw a vertical line on the display

The word `line`, followed by a integer or floating point value representing a time in milliseconds, will cause a vertical line to be superimposed on the waveform display at the millisecond point indicated by the argument. The purpose of this is to be able to visually indicate where the playback point of the waveform is at any given moment. If the argument of `line` is a negative value, the vertical line will be hidden. The word `line`, followed by a symbol, defines the unit used to display the line. The options are: bpm: beats per minute ms: milliseconds (the default) phase: phase (range 0. - 1.0) samples

### `mode mouse-response-mode (symbol)`

Set legacy mouse response mode

This is a legacy message - this functionality is now provided by the `setmode` attribute.

### `(mouse)`

Click and drag to manipulate the buffer contents

The way that the `waveform~` object responds to clicking and dragging varies according to how the object is configured using the `setmode` attribute.

### `mouseoutput mouse-output-mode (symbol)`

Determine when start and end mouse output is sent

The word `mouseoutput`, followed by a symbol argument, determines when selection start and end values are sent in response to mouse activity. Only the selection start and end (outlets 3 and 4) are affected. Mouse information is always sent from outlet 5, regardless of the mouseoutput mode. Valid symbol arguments are, `none`, `down`, `up`, `downup`, and `continuous`. `none`- Selection start and end values are not sent in response to mouse activity. Sending the `mouseoutput` message with no argument has the same effect as the same message with the argument `none`. `down`- Causes the current selection start and end values to be sent (from outlets 3 and 4) only when you click inside the `waveform~`. `up`- Causes selection start and end to be sent only when you release the mouse button, after clicking inside the `waveform~`. `downup`- Causes selection start and end to be sent both when you click inside the `waveform~`, and when the mouse button is released. `continuous`- Causes selection start and end to be sent on click, release, and throughout the drag operation, whenever the values change.

### `name buffer-name channel?`

Link `waveform~` to a named `buffer~` object and display contents

Identical to the `set` message. The word `name`, followed by a symbol which is the name of a `buffer~` object, links `waveform~` to the target `buffer~`, which is drawn with default display values. An optional int argument sets the channel offset, for viewing multi-channel `buffer~` objects. The name of the linked `buffer~` is copied to the `buffername` attribute and the channel offset is copied to the `chanoffset` attribute. Both are saved with the patcher. If the `name` message is sent with no arguments, it will clear the `waveform~`.

### `normalize maximum-peak-value`

Normalize the `buffer~` contents

The word `normalize`, followed by a float, will scale the sample values in the target `buffer~` so that the highest peak matches the value given by the argument. This can cause either amplification or attenuation of the audio, but in either case, every `buffer~` value is scaled, and this activity cannot be undone.

### `replacebuffercontents filename`

Replace `buffer` contents and display new contents

The word `replacebuffercontents`, followed by a symbol argument, will replace the current contents of the buffer with which the `waveform~` object is associated and display the new buffer contents.

### `set buffer-name channel?`

Link `waveform~` to a named `buffer~` object and display contents

Identical to the `name` message. The word `set`, followed by a symbol which is the name of a `buffer~` object, links `waveform~` to the target `buffer~`, which is drawn with default display values. An optional int argument sets the channel offset, for viewing multi-channel `buffer~` objects. The name of the linked `buffer~` is copied to the `buffername` attribute and the channel offset is copied to the `chanoffset` attribute. Both are saved with the patcher. If the `set` message is sent with no arguments, it will clear the `waveform~`.

### `setbpm`

Calculate a new tempo based on the current selection range

The word `setbpm`, with no arguments, causes `waveform~` to calculate a tempo based on the current selection range. It automatically changes the display time unit to bpm, as if you had sent the message `unit bpm`. A tempo is selected such that the selection range constitutes a logical multiple or subdivision of the bar, preserving the current beats per bar value, and attempting to find the closest value to the current tempo that satisfies its criteria. When a suitable tempo is selected, the offset parameter is adjusted so that the start time of the selection range falls exactly on a bar line. The result is that the selection area will be framed precisely by a compatible tempo. One use of this technique is to quickly establish time labels and tick marks for a section of audio. After selecting a bar as accurately as possible, sending the `setbpm` message and turning on snap to label allows immediate quantization of the selection range to metric values. If the target `buffer~` contains an audio segment that is already cropped to a logical number of beats or bars, the best technique is to select the entire range of the `buffer~` (with messages to the select start and end inlets), followed by the `setbpm` message. If the `buffer~` is cropped precisely, the resulting tempo overlay should be quite accurate, and immediately reveal the tempo along with metric information. When a new tempo is calculated, it is sent from the rightmost outlet (the link outlet), to update any linked `waveform~` objects, and to be used in whatever manner required by the surrounding patch.

### `snap snap-mode (symbol)`

Sets the snap mode of the selection range

The word `snap`, followed by a symbol argument, Sets the snap mode of the `waveform~` selection range. `snap` causes the start and end points of the selection to automatically move to specific points in the `buffer~`, defined by the snap mode. Possible arguments are `none`, `grid`, and `zero`. `none`- Disables snap to allow free selection. This is the default. The `snap` message with no argument has the same effect. `grid`- Specifies that the selection start and end points should snap to the vertical grid lines, as set by the `grid` message. Since the spacing of the grid lines is affected by the current time measurement unit, and by the offset value (if an offset has been specified), snap to grid will be affected by these parameters as well. `tick`- Causes the selection start and end to snap to the tick divisions specified by the ticks message. `zero`- Instead of snapping the selection to a uniform grid, this mode searches for zero-crossings of the `buffer~` data. These are defined as the points where a positive sample follows a negative sample, or vice-versa. This can be useful to find loop and edit points.

### `undo`

Revert waveform selection to previous start and end points

This mode works for `waveform~` selection only. It causes the selection start and end points to revert to their immediately previous values. This is helpful when you are making fine editing adjustments with the mouse and accidentally click in the wrong place, or otherwise cause the selection to change unintentionally. Repeated `undo` commands will toggle between the last two selection states.

### `unit unit-of-measurement (symbol)`

Set the unit of time measurement used by the display

The word `unit`, followed by a symbol argument, sets the unit of time measurement used by the display. Valid symbol arguments are `ms`, `samples`, `phase`, and `bpm`. `ms`- Sets the display unit to milliseconds. This is the default. `samples`- Causes time values to be shown as sample positions in the target `buffer~`. The first sample is numbered 0, unless the display has been shifted by the `offset` message. `phase`- Causes time to be displayed according to phase within the `buffer~`, normalized so that the 0 refers to the first sample, and 1 refers to the last. This type of measurement unit is especially relevant when working with objects that use 0-1 signal sync, such as `phasor~` and `wave~`. `bpm`- Specifies beats per minute as the time reference unit, relative to a tempo and number of beats per bar, both of which you can set with the `bpm` message. `waveform~` can also calculate a tempo that fits your current selection, via the `setbpm` message.

## Attributes

### allowdrag `(int, get/set)`

*Allow Drag & Drop*

Allow Drag & Drop

Toggles drag & drop functionality.

Default: `1`

### attr_bpm `(float, get/set)`

*Ruler BPM*

Ruler BPM

Specifies beats per minute as the time reference unit relative to a tempo and number of beats per bar, both of which you can set with the `bpm` message. `waveform~` can also calculate a tempo that fits your current selection, via the `setbpm` message.

Default: `120.`

### beats `(int, get/set)`

*Ruler Beats*

Ruler Beats

Toggles the display of time in beat units if the `waveform~` object is set to display time in bpm units (set using the `setunit` attribute). The default is 0 (off).

Default: `4`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color in RGBA format used to paint the entire object rectangle before the rest of the display components are drawn on top.

### bordercolor `(atom, get/set)`

TEXT_HERE

### buffername `(symbol, get/set)`

*buffer~ Object Name*

Buffer object name

Sets the name of the `buffer~` object.

### chanoffset `(int, get/set)`

*Channel*

Channel offset for display

Specifies a given channel in a multi-channel audio file to be displayed. Channel numbering starts at 1, and values must be in the range 1-4.

Default: `1`

Values:
- `1` — TEXT_HERE
- `2` — TEXT_HERE
- `3` — TEXT_HERE
- `4` — TEXT_HERE

### clipdraw `(int, get/set)`

*Draw with Clipping*

Clip draw enable

When set to 1, will cause values being edited in draw mode to be clipped to the range of the display (as determined by the `vzoom` message). `clipdraw 0` disables clipping, allowing values to be scaled freely beyond the range of the window. The default is 0, no clipping.

Default: `0`

### grid `(float, get/set)`

*Set Display Grid*

Snap selection to grid toggle

Specifies that the selection start and end points should snap to the vertical grid lines, as set by the `grid` message. Since the spacing of the grid lines is affected by the current time measurement unit, and by the offset value (if an offset has been specified), snap to grid will be affected by these parameters as well.

Default: `1000.`

### gridcolor `(float, size 4, get/set)`

*Grid Color*

Grid Color

Sets the gridcolor in RGBA format. The `gridcolor` attribute is mapped to the `elementcolor` style color.

### invert `(int, get/set)`

*Selection Inverts Waveform Colors*

Invert Waveform Colors

Toggles inverting the colors used for selected and non-selected portions of the `waveform~` object's display. The default is 0 (non-inverted).

Default: `0`

### labelbgcolor `(atom, get/set)`

TEXT_HERE

### labels `(int, get/set)`

*Show Time Ruler*

Numerical time measurement display toggle

Toggles the display of the numerical labels of time measurement across the top of the display. Any non-zero int causes the labels to be drawn. An argument of `0`, or no argument, disables them.

Default: `1`

### labeltextcolor `(atom, get/set)`

TEXT_HERE

### linecolor `(atom, get/set)`

TEXT_HERE

### norulerclick `(int, get/set)`

*No Ruler Click*

Ruler area click and drag toggle

Toggles clicking and dragging in the ruler area of the `waveform~` display. The default is enabled.

Default: `1`

### offset `(float, get/set)`

*Waveform Offset*

Label and time measurement marking shift

Causes all labels and time measurement markings to be shifted by a specified number of milliseconds. Snap behavior is shifted as well. `offset` can be removed by sending the message `offset 0.`, or the `offset` message with no argument.

Default: `0.`

### outmode `(int, get/set)`

*Mouse Output Mode*

Mouse activity for start/end value mode select

Determines when selection start and end values are sent in response to mouse activity. Only the selection start and end (outlets 3 and 4) are affected. Mouse information is always sent from outlet 5, regardless of the selected mode. `none`: Selection start and end values are not sent in response to mouse activity. Sending the `outmode` message with no argument has the same effect as the same message with the argument `none`. `down`: Causes the current selection start and end values to be sent (from outlets 3 and 4) only when you click inside the `waveform~` object's display. `up`: Causes selection start and end to be sent only when you release the mouse button, after clicking inside the `waveform~` object's display.. `downup`: Causes selection start and end to be sent both when you click inside the `waveform~` object's display., and when the mouse button is released. `continuous`: Causes selection start and end to be sent on click, release, and throughout the drag operation, whenever the values change.

Default: `4`

### quiet `(int, get/set)`

*Don't Send Values While Dragging*

Waveform output drag value toggle

Toggles outputting values from the `waveform~` object while dragging. The default is 0 (send values while dragging) inverting the colors used for selected and non-selected portions of the `waveform~` object's display. The default is 0 (output data while dragging).

Default: `0`

### reflection `(int, get/set)`

*Reflection*

Reflection

TEXT_HERE

Default: `0`

### reflectioncolor `(float, size 4, get/set)`

*Reflection Color*

Reflection Color

TEXT_HERE

### selectalpha `(float, get/set)`

*Legacy Select Color Alpha*

Legacy select color alpha

This attribute is used to import older patches that contain `waveform~` objects. Previously, the selection rectangle is painted using two legacy messages (rgb2 and rgb7) and a "blend" transfer mode. Max uses the alpha channel to set the selection color, and will automatically apply this attribute to older version patches containing this object. rectangle.

Default: `0.5`

### selectioncolor `(float, size 4, get/set)`

*Selection Color*

Rectangular selection range color

Sets the selection rectangle color which identifies the selection range in RGBA format.

### setmode `(int, get/set)`

*Click Mode*

Mouse activity mode

Determines how the `waveform~` object responds to mouse activity.

Default: `0`

Values:
- `None` — Set display only mode
- `Select` — Set default display mode
- `Loop` — Set loop display mode
- `Move` — Set move display mode
- `Draw` — Set draw display mode

### setunit `(int, get/set)`

*Timing Units*

Time measurement unit

Sets the unit of time measurement used by the display.

Default: `0`

Values:
- `Millisecond` — Set timing to milliseconds
- `Samples` — Set timing to sample position in the `buffer~`
- `Phase` — Set timing to phase within the `buffer~`
- `BPM` — Set timing to beats per minute

### shadowalpha `(float, get/set)`

*Shadow Alpha*

Shadow Alpha

TEXT_HERE

Default: `0.`

### shadowblend `(float, get/set)`

*Shadow Blend*

Shadow Blend

TEXT_HERE

Default: `0.`

### shadowline `(int, get/set)`

*Draw Shadow Line*

Draw Shadow Line

TEXT_HERE

Default: `1`

### shadowproportion `(float, get/set)`

*Shadow Proportion*

Shadow Proportion

TEXT_HERE

Default: `0.`

### snapto `(int, get/set)`

*Snap*

Snap mode

Sets the snap mode of the `waveform~` selection range. `snap` causes the start and end points of the selection to automatically move to specific points in the `buffer~`, defined by the snap mode.

Default: `0`

Values:
- `Nothing` — Disable snap
- `Grid` — Snap start and end point to vertical grid lines
- `Zero Crossing` — TEXT_HERE

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### ticks `(int, get/set)`

*Show Horizontal Tick Marks*

Show Horizontal Tick Marks

Specifies the number of ticks that should be drawn between each grid line. The default is eight. An argument of `0`, or no argument, disables the tick marks.

Default: `0`

### vlabels `(int, get/set)`

*Show Volume Indicators*

Show Volume Indicators

Toggles the drawing of vertical axis labels along the rightmost edge of the `waveform~` display. Any non-zero number causes the labels to be drawn. An argument of `0`, or no argument, disables them.

Default: `0`

### voffset `(float, get/set)`

*Waveform Vertical Offset*

Waveform Vertical Offset

Sets the vertical offset of the `waveform~` display. A value of 0. places the x-axis in the middle, which is the default.

Default: `0.`

### vticks `(int, get/set)`

*Show Vertical Tick Marks*

Show Vertical Tick Marks

Disables or enables display of the vertical axis tick marks along the left and right edges of the `waveform~` display. Any non-zero int causes the tick marks to be drawn. An argument of `0`, or no argument, disables them.

Default: `1`

### vzoom `(float, get/set)`

*Waveform Vertical Zoom*

Waveform Vertical Zoom

Sets the vertical scaling of the `waveform~` display.

Default: `1.`

### waveformcolor `(float, size 4, get/set)`

*Waveform Color*

Waveform Color

Sets the foreground color in RGBA format used to draw the `buffer~` data as a waveform graph. The `waveformcolor` attribute is mapped to the `color` style color.

### zoom_orientation `(int, get/set)`

*Zoom Orientation*

Zoom orientation

Change the zoom orientation depending on mouse direction.

Default: `0`

Values:
- `Up` — Zoom when mouse is moved up
- `Down` — Zoom when mouse is moved down

### zoomstyle `(int, get/set)`

*Zoomed-In Style*

Zoomed-In Style

Sets drawing style when zoomed-in

Default: `0`

Values:
- `Line` — Draw waveform as a line
- `Bars` — Draw waveform as bars above or below zero

### zoomthresh `(float, get/set)`

*Zoomed-In Draw Threshold*

Zoomed-In Draw Threshold

If the pixel-to-sample ratio (zoom factor) is greater than or equal to `zoomthresh`, the zoomed-in drawing style is used instead of the filled-in gradient. If the value of `zoomthresh` is 0, the zoomed-in drawing style is never used.

Default: `1.`

## See Also

- [buffer~](buffer~.md)
- [groove~](groove~.md)
