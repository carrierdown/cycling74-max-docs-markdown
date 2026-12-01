# live.drop

**Module:** m4l · **Category:** Live UI Objects

> Define a region for dragging and dropping a file

The `live.drop` objects defines a region for dragging and dropping files and outputs the filepath when a file is dropped onto it.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Message In (colors...)

## Outlets

- **0**: Pathname of the Dropped File
- **1**: Type Code of Dropped File

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Sends the current path out the outlet.

### `(drag)`

When a file is selected and dragged from the Live application's File Browser onto a `live.drop` object in a Max for Live device, the full pathname of the file is sent out the `live.drop` object's outlet. The object will also provide the full pathname for a file when its icon is dragged from the Max File Browser or your computer's Finder onto a `live.drop` object. The `live.drop` object can be used with encrypted and encoded samples from Live's File Browser. Encrypted samples will be decrypted, and a temporary filename will be passed from the object's outlet, which can be used by objects in MaxMSP. Note that this temporary file will become invalid *1 minute* after the last object (including `live.drop`)

When a file is selected and dragged from the Live application's File Browser onto a `live.drop` object in a Max for Live device, the full pathname of the file is sent out the `live.drop` object's outlet. The object will also provide the full pathname for a file when its icon is dragged from the Max File Browser or your computer's Finder onto a `live.drop` object. The `live.drop` object can be used with encrypted and encoded samples from Live's File Browser. Encrypted samples will be decrypted, and a temporary filename will be passed from the object's outlet, which can be used by objects in MaxMSP. Note that this temporary file will become invalid *1 minute* after the last object (including `live.drop`) in MaxMSP has stopped using it. Encoded samples (e.g..mp3,.flac) are handled similarly, although they are not automatically invalidated after use. Please see the `decodemode` attribute for more information about encoded samples.

### `clear`

Clears the currently stored filepath.

### `(mouse)`

To drop a file, click on the name of an audio file or its icon in the Live application's file browser, drag it onto the `live.drop` object's display area, and release the mouse button. When the mouse is positioned over the `live.drop` object, a round button will appear in the lower right-hand portion of the object's display. The button indicates the enabled or disabled state for dragging and dropping, and is enabled by default. To toggle drag and drop behavior, click on the round button. The button's color (set using the `circlecolor` and `circleoncolor` attributes found in the object Inspector)

To drop a file, click on the name of an audio file or its icon in the Live application's file browser, drag it onto the `live.drop` object's display area, and release the mouse button. When the mouse is positioned over the `live.drop` object, a round button will appear in the lower right-hand portion of the object's display. The button indicates the enabled or disabled state for dragging and dropping, and is enabled by default. To toggle drag and drop behavior, click on the round button. The button's color (set using the `circlecolor` and `circleoncolor` attributes found in the object Inspector) changes to indicate its state.

### `set filepath-name`

The word `set`, followed by a list that specifies a filepath, sets a filepath to be reported by the the `live.drop` when it is initialized.

The word `set`, followed by a list that specifies a filepath, sets a filepath to be reported by the the `live.drop` when it is initialized. The `set` message allows you to store a filepath as reported by the object in the parameter and display and output the path as if a file had been manually dropped on the object.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border Color

Sets the display color for the `live.drop` object's border in RGBA format.

### decodemode `(int, get/set)`

*Attempt File Decode*

Attempt File Decode

When enabled (default), the `live.drop` object will attempt to decode non-PCM-audio files dropped on it from Live's file browser (for instance,.mp3,.mp4,.m4v,.mov,.flac, etc.). Decoded files will be cached to a temporary directory on the computer's hard drive. In this case, the filename and path passed out of the object's outlets will refer to the temporary decoded file, not to the original. This feature is limited to file types which Live can decode. You might wish to disable `decodemode` if you are using the `live.drop` object to read, for instance, movie files for use in `jit.movie` or if you otherwise need the original file data, rather than extracted audio from the dragged file.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border Color (Focus)

Sets the color of the `live.drop` object's border when the object has focus in RGBA format.

### legend `(symbol, get/set)`

*Legend Text*

Legend Text

Sets the text which appears in the display area of the `live.drop` object.

Default: `Drop Something Here!`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the color for the text which appears in the display area of the `live.drop` object in RGBA format.

## See Also

- [dropfile](dropfile.md)
