# jsui

**Module:** max · **Category:** U/I, Languages

> Javascript user interfaces and graphics (Legacy Engine)

Provides an environment to make user interface elements using Javascript (ECMAScript 5). This provides all of the programming tools available in the `js` object, but also exposes the mgraphics and sketch drawing routines for visual output.

The `jsui` object is a general purpose user interface object driven by javascript. There are a number of templates already built to use (some of which are shown below). While the patcher is in edit mode, you can ctrl-click (mac) or right-click (pc) to bring up the contextual menu which will let you view and edit the currently loaded javascript file, or select one of the template files from jsui-library. If the javascript file also has a help file associated with it (as do all of the template objects contained in this patch), the associated help file will be loaded instead of jsui.maxhelp. The inspector lets you set the javascript file, javascript arguments, size, border flag, and disable full scene anti-aliasing (fsaa). At the present time, mouse position and object redrawing will only be reported correctly in the `jsui` object if the patching and Presentation mode sizes of the object are the same.

**Tags:** Max

## Inlets

- **0**: none: Inlet 0

## Outlets

- **0**: none: Outlet 0

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Call the bang function

Invokes the function named bang if defined.

### `int user-defined`

Call the msg_int function

Invokes the function named msg_int if defined.

### `float user-defined`

Call the msg_float function

Invokes the function named msg_float if defined.

### `list user-defined`

Evaluate and execute a function

Performs the same as `anything`.

### `anything user-defined`

Evaluate and execute a function

Invokes the function with the message name, assigning the message arguments to the arguments to the function. For example, if the object has a function named xyz defined, the message `xyz 1 2 3` would invoke the xyz function with arguments 1 2 and 3.

### `(drag)`

Load a Javascript source file

When a file is dragged from the File Browser to a `jsui` object, the file is loaded and executed.

### `autowatch flag`

Watch for source file changes

The word `autowatch`, followed by a 1, turns on file watching for the Javascript source file. When file watching is on, the file is recompiled automatically when it is modified. This allows you to use an external editor for your Javascript file. When you save the file, the `jsui` object will notice. autowatch 0 turns off file watching.

### `compile filename`

Recompiles the current file

Recompiles the current file. If followed by a symbol, will load, compile, and set the currently loaded Javascript file to be the file specified by the symbol argument.

### `delprop property`

Delete a named property

The word `delprop`, followed by a name, deletes the named property.

### `editfontsize size`

Change the editing window's font size

Changes the font-size of the text used in the editing window which contains the object's Javascript source file.

### `getprop property`

Get the value of a named property

The word `getprop`, followed by a name, outputs the value of the property name stored in the object out the left outlet.

### `jsargs arguments`

Set the Javascript arguments

Sets the current Javascript arguments to any following message arguments.

### `jsfile filename`

Load and compile a Javascript file

The word `jsfile`, followed by a symbol, loads, compiles, and sets the currently loaded Javascript file to be the Javascript file specified by the symbol argument.

### `loadbang`

Invokes the function named loadbang if defined.

Call the loadbang function

### `(mouse)`

Open the editing window

Double-clicking on a `js` object opens a text window where the object's Javascript source file can be edited. When the text window is saved, the text is compiled as the object's script.

### `open`

Open the editing window

Opens the text window where the object's Javascript source file can be edited.

### `setprop property and settings`

Set a named property

The word `setprop`, followed by name and one or more names or numbers, sets the named property to what follows the name. For example, after sending setprop `xyz 1 2 3` to a js object. the xyz property would have a value of the list 1 2 3.

### `size width height`

Set the object size

The word `size`, followed by two int arguments, sets the width and height of the `jsui` object.

### `statemessage messages`

Test Javascript functions

Allows for the testing of messages passed to functions within the Javascript source file.

### `wclose`

Close the editing window

Closes the text window where the object's Javascript source file is edited.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### border `(int, get/set)`

*Border*

Border draw flag

Toggles the drawing of a border around the `jsui` object. The default is 1 (draw border).

Default: `1`

### filename `(symbol, get/set)`

*JavaScript File*

Javascript source file

The word `filename`, followed by a symbol that specifies a pathname, designates the Javascript file to be loaded.

Default: `none`

### jsarguments `(atom, size 256, get/set)`

*JavaScript Arguments*

Arguments for the script

Specifies any arguments to be passed to the Javascript code contained in the `jsui` object.

### nofsaa `(int, get/set)`

*No fsaa*

Toggles the drawing of the object without full-screen antialiasing.

Toggle full screen anti-aliasing

Default: `0`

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

### template `(symbol, get/set)`

*Template JavaScript File*

Template JavaScript File

If no file is explictly loaded by the `jsui` object (via the `filename` attribute, for instance), the `template` file will be loaded into memory and evaluated, and can be used as the starting point for further development. The user will be prompted to save the template to a file when editing, or the external editor is opened.

Default: `jsui_default.js`

## See Also

- [javascript](javascript.md)
- [custom_ui_objects](custom_ui_objects.md)
- [js](js.md)
- [jstrigger](jstrigger.md)
- [mxj](mxj.md)
