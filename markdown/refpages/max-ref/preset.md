# preset

**Module:** max · **Category:** U/I

> Store and recall settings

`preset` can store and recall the parameters of any specified user interface objects at the click of a mouse. It can also be used as a user interface link to a named `pattrstorage` object.

**Tags:** Max, U/I

## Inlets

- **0**: Store or Recall Presets

## Outlets

- **0**: Connect to Objects to Include in a Preset
- **1**: Preset Number When Recalled
- **2**: Connect to Objects to Exclude From a Preset
- **3**: Preset Number When Stored
- **4**: Connect to Object to Capture Attributes

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Recall last preset

Sends out the settings of the preset that was most recently recalled with an `int` or a mouse click.

### `int slotnumber`

Recall numbered preset

Sending any integer will trigger the preset of the same number.

### `float interpolation_value`

Interpolate between adjacent presets

A float recalls a preset that is a linear interpolation between two adjacent presets. The first preset is the integer part of the float value and the second preset is the next highest integer. The weight of the first preset is 1 minus the decimal part of the float value. The weight of the second preset is the decimal part of the float value. For example with an input of 2.7, preset 2 will contribute 30% and preset 3 will contribute 70%. Not all objects that store data in a preset can interpolate their stored data. For these objects, the data used will be selected from the preset slot with the highest weighting.

### `list`

Recall last preset

See the `bang` listing.

### `anything name`

Recall preset by name

If a preset with a matching name is found, it is recalled.

### `clear slotnumber`

Erase a specific preset

Erases the contents of the most recently sent preset. The word `clear`, followed by a number, erases the contents of that numbered preset.

### `clearall`

Erase all presets

Erases the contents of all presets.

### `(mouse)`

Store and recall presets

Clicking on a button in the `preset` object will recall a stored preset. Shift-clicking on a button in the `preset` object will store a preset. The number of visible presets can be adjusted by resizing the `preset` object's box. The maximum number of presets in a single `preset` object is 2048.

### `name ID`

Specify ID for preset files

The word `name`, followed by a symbol, sets the ID Name for the preset. The ID Name allows the preset to have a unique ID so that files created for it will not read into other presets.

### `read filename? slotnumber?`

Read a preset file

The word `read`, followed by no arguments or a number, displays an Open Document dialog box for choosing a file of preset data to read. If the preset has been given a Preset Name Code, only files of the type specified by the code will be displayed. The number argument specifies the preset number into which the file data should be read. If the number is 0 or -1, the data in the file will be read into the number of presets contained in the file starting with the first one. If the word `read` is followed by a symbol or a number and a symbol, no dialog box is displayed. Instead, the symbol is taken as a filename from which to read presets. The number functions as previously described.

### `recallmulti preset_weights`

Multi-preset interpolation

The arguments to `recallmulti` are a series of float values representing preset slots (the integer part) and weights (the decimal part). The preset values recalled are the weighted combination of all the presets. Weights are normalized so they are not required to add to 1. Example: `recallmulti 4.6 6.1 3.3` will combine preset slots 4, 6, and 3 with weights of 0.6, 0.1, and 0.3 respectively. Not all objects that store data in a preset can interpolate their stored data. For these objects, the data used will be selected from the preset slot with the highest weighting.

### `setname slotnumber name`

Assign name to slot number

`setname` followed by an `int` slot number and a name, assigns the name to the slot number. Names will be displayed when moving the mouse over a slot or when connecting a `umenu` or `chooser` object to a `preset`. Once assigned a name, presets can be recalled by sending the name as a message. If the slot number is 0, the name will be assigned to the current preset.

### `store slotnumber name?`

Store a preset slot

The word `store`, followed by a number, stores the current setting of all user interface objects in the same window in the preset indicated by the number. If an optional name argument is present, it is assigned to the stored preset. Presets are numbered left-to-right, top-to-bottom. When settings are stored in a preset, the dot's color changes to indicate that it contains something. Settings can also be stored in a preset by holding down the Shift key and clicking on the preset with the mouse.

### `write filename? slotnumber?`

Write a preset file

The word `write`, followed by no arguments or a number, displays a Save As dialog box for specifying a destination filename for writing the preset data. If the preset has been given a Preset Name Code, the file is given this code as its file type. The number argument specifies the preset number from which the preset data should be written. If the number is 0 or -1, all presets will be written. If the word `write` is followed by a symbol or a number and a symbol, no dialog box is displayed. Instead, the symbol is taken as a filename to use for writing the data, and the file will be placed in the current default folder. The number functions as previously described.

## Attributes

### active1 `(float, size 4, get/set)`

*Active Color*

Active Color

Sets the active preset color of the object in RGBA format

### active2 `(atom, get/set)`

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of the object in RGBA format

### bordercolor `(atom, get/set)`

TEXT_HERE

### bubblesize `(int32, get/set)`

*Slot Size*

Bubble size

Sets the size of the preset "bubble", in pixels. A bubble must be larger than 2 pixels.

Default: `8`

### circlecolor `(atom, get/set)`

TEXT_HERE

### clicked1 `(atom, get/set)`

TEXT_HERE

### clicked2 `(atom, get/set)`

TEXT_HERE

### dirty `(int, get/set)`

*Changes Make Patcher Dirty*

Changes make patcher dirty

When enabled, storing or clearing a preset will mark the parent patcher of the `preset` dirty so you will be prompted to save changes when closing the document.

Default: `0`

### embed `(int, get/set)`

*Save Preset in Patcher*

Save presets with the patcher

Toggles the ability to save your presets as part of the main patch (The default behavior is 1 (save presets with the patcher).

Default: `1`

### emptycolor `(float, size 4, get/set)`

*Empty Color*

Empty Color

Sets the empty slot color of the object in RGBA format.

### ignoreconnected `(int, get/set)`

*Ignore Objects Connected to Preset Inlet*

Ignore Objects Connected to Preset Inlet

TEXT_HERE

Default: `0`

### ignoreemptyinterp `(int, get/set)`

*Ignore Empty Multi Interpolation*

Ignore Empty Multi Interpolation

TEXT_HERE

Default: `1`

### margin `(atom, get/set)`

Panel edge spacing

Sets the edge spacing in pixels, for the `preset` object's panel

### paramonly `(int, get/set)`

*Capture Only Object Parameters*

Capture Only Object Parameters

When enabled, `preset` will store only parameters in objects connected to its rightmost outlet instead of all attributes. This applies only to objects with parameters such as `gen~` and `rnbo~`.

Default: `0`

### pattrstorage `(symbol, get/set)`

*Pattrstorage*

Link to named `pattrstorage` object

the `pattrstorage` attribute takes as its argument the name of a `pattrstorage` object and sets the `preset` object to allow its use as a user interface object for the named `pattrstorage` object's contents.

### showtrack `(atom, get/set)`

Show preset numbers/names on mouseover

Toggles the display of preset numbers on mouse-over. The default setting is 1 (on). If a `preset` object is linked to a `pattrstorage` object whose presets are identified using the `slotname` message, the slot name for the corresponding `pattrstorage` slot will be displayed on mouseover.

### spacing `(atom, get/set)`

Bubble spacing

Sets the spacing, in pixels, between bubbles

### stored1 `(float, size 4, get/set)`

*Stored Color*

Stored Color

Sets the stored preset color of the object in RGBA format.

### stored2 `(atom, get/set)`

TEXT_HERE

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the text color of the object in RGBA format.

## See Also

- [grab](grab.md)
- [pattstorage](pattstorage.md)
- [nodes](nodes.md)
- [umenu](umenu.md)
- [chooser](chooser.md)
