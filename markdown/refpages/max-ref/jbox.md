# jbox

**Module:** max · **Category:** Unlisted

> Common Box Attributes

Below is a list of attributes shared by all objects. If you want to change one of these attributes for an object based on the object box, you need to place the word `sendbox` in front of the attribute name, or use the object's [Inspector](inspector).

**Tags:** Max

## Attributes

### annotation `(symbol, get/set)`

*Annotation*

Sets the text that will be displayed in the Clue window when the user moves the mouse over the object.

### background `(int, get/set)`

*Include in Background*

Adds or removes the object from the patcher's background layer.

Adds or removes the object from the patcher's background layer. `background 1` adds the object to the background layer, `background 0` removes it. Objects in the background layer are shown behind all objects in the default foreground layer.

Default: `0`

### color `(float, size 4, get/set)`

*Border Color*

Sets the color for the object box outline.

### fontface `(int, get/set)`

*Font Style*

Sets the type style used by the object.

Sets the type style used by the object. The options are: plain bold italic bold italic

Values:
- `regular` — TEXT_HERE
- `bold` — TEXT_HERE
- `italic` — TEXT_HERE
- `bold italic` — TEXT_HERE

### fontname `(symbol, get/set)`

*Font Name*

Sets the object's font.

### fontsize `(float, get/set)`

*Font Size*

Sets the object's font size (in points)

Sets the object's font size (in points).

Values:
- `8` — TEXT_HERE
- `9` — TEXT_HERE
- `10` — TEXT_HERE
- `11` — TEXT_HERE
- `12` — TEXT_HERE
- `13` — TEXT_HERE
- `14` — TEXT_HERE
- `16` — TEXT_HERE
- `18` — TEXT_HERE
- `20` — TEXT_HERE
- `24` — TEXT_HERE
- `30` — TEXT_HERE
- `36` — TEXT_HERE
- `48` — TEXT_HERE
- `64` — TEXT_HERE
- `72` — TEXT_HERE

### hidden `(int, get/set)`

*Hide on Lock*

Toggles whether an object is hidden when the patcher is locked.

Default: `0`

### hint `(symbol, get/set)`

*Hint*

Sets the text that will be displayed as a pop-up hint when the user moves the mouse over the object in a locked patcher.

Sets the text that will be displayed in as a pop-up hint when the user moves the mouse over the object in a locked patcher.

### ignoreclick `(int, get/set)`

*Ignore Click*

Toggles whether an object ignores mouse clicks in a locked patcher.

Default: `0`

### jspainterfile `(symbol, get/set)`

*JS Painter File*

Name of a JavaScript file for painting the object.

You can override the default appearance of a user interface object by assigning a [JavaScript](javascript) file with code for painting the object. The file must be in the search path.

### patching_rect `(float, size 4, get/set)`

*Patching Rectangle*

Sets the position and size of the object in the patcher window.

Default: `0. 0. 100. 0.`

### position `(float, size 2, set)`

Sets the object's x and y position in both patching and presentation modes (if the object belongs to its patcher's presentation), leaving its size unchanged.

### presentation `(int, get/set)`

*Include in Presentation*

Sets whether an object belongs to the patcher's presentation.

Default: `0`

### presentation_rect `(float, size 4, get/set)`

*Presentation Rectangle*

Sets the x and y position and width and height of the object in the patcher's presentation, leaving its patching position unchanged.

Default: `0. 0. 0. 0.`

### rect `(float, size 4, set)`

Sets the x and y position and width and height of the object in both patching and presentation modes (if the object belongs to its patcher's presentation).

### size `(float, size 2, set)`

Sets the object's width and height in both patching and presentation modes (if the object belongs to its patcher's presentation), leaving its position unchanged.

### textcolor `(float, size 4, get/set)`

*Text Color*

Sets the color for the object's text in RGBA format.

### textjustification `(int, get/set)`

*Text Justification*

Text Justification

Sets the justification for the object's text.

Values:
- `left` — TEXT_HERE
- `center` — TEXT_HERE
- `right` — TEXT_HERE

### valuepopup `(int, get/set)`

*Value Popup*

Value Popup

For objects with single values, enabling `valuepopup` will display the object's current value in a popup caption when the mouse is over the object or it is being changed with the mouse.

Default: `0`

### valuepopuplabel `(int, get/set)`

*Popup Label*

Popup Label

Sets the source of a text label shown in a value popup caption.

Default: `0`

Values:
- `None` — TEXT_HERE
- `Hint` — TEXT_HERE
- `Scripting Name` — TEXT_HERE
- `Parameter Long Name` — TEXT_HERE
- `Parameter Short Name` — TEXT_HERE

### varname `(symbol, get/set)`

*Scripting Name*

Sets the patcher's scripting name, which can be used to address the object by name in `pattr`, scripting messages to `thispatcher`, and the `js` object.
