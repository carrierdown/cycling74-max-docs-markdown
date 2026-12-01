# v8ui

**Module:** max · **Category:** U/I, Languages

> Javascript user interfaces and graphics (Modern Engine)

Provides an environment to make user interface elements using Javascript (ECMAScript 6+). This provides all of the programming tools available in the `v8` object, but also exposes the mgraphics and sketch drawing routines for visual output.

The `v8ui` object is a general purpose user interface object driven by javascript. There are a number of templates already built to use (some of which are shown below). If the javascript file also has a help file associated with it, the associated help file will be loaded instead of v8ui.maxhelp. The inspector lets you set the javascript file, javascript arguments, size, border flag, and disable full scene anti-aliasing (fsaa). At the present time, mouse position and object redrawing will only be reported correctly in the `v8ui` object if the patching and Presentation mode sizes of the object are the same.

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

When a file is dragged from the File Browser to a `v8ui` object, the file is loaded and executed.

### `array ARG_NAME_0`

TEXT_HERE

### `assiststr ARG_NAME_0`

TEXT_HERE

### `compile filename`

Recompiles the current file

Recompiles the current file. If followed by a symbol, will load, compile, and set the currently loaded Javascript file to be the file specified by the symbol argument.

### `(mouse)`

Open the editing window

Double-clicking on the object opens a text window where the Javascript source file can be edited. When the text window is saved, the text is compiled as the object's script.

### `delprop property`

Delete a named property

The word `delprop`, followed by a name, deletes the named property.

### `getprop property`

Get the value of a named property

The word `getprop`, followed by a name, outputs the value of the property name stored in the object out the left outlet.

### `jsfile filename`

Load and compile a Javascript file

The word `jsfile`, followed by a symbol, loads, compiles, and sets the currently loaded Javascript file to be the Javascript file specified by the symbol argument.

### `loadbang`

Invokes the function named loadbang if defined.

Call the loadbang function

### `open`

Open the editing window

Opens the text window where the object's Javascript source file can be edited.

### `read ARG_NAME_0`

TEXT_HERE

### `setprop property and settings`

Set a named property

The word `setprop`, followed by name and one or more names or numbers, sets the named property to what follows the name. For example, after sending setprop `xyz 1 2 3` to the object, the xyz property would have a value of the list 1 2 3.

### `size width height`

Set the object size

The word `size`, followed by two int arguments, sets the width and height of the `v8ui` object.

### `string ARG_NAME_0`

TEXT_HERE

### `wclose`

Close the editing window

Closes the text window where the object's Javascript source file is edited.

## Attributes

### border `(int, get/set)`

*Border*

Border draw flag

Toggles the drawing of a border around the object. The default is 1 (draw border).

Default: `1`

### embed `(int, get/set)`

*Save Javascript with Patcher*

Embed Javascript

TEXT_HERE

### filename `(symbol, get/set)`

*JavaScript File*

Javascript source file

The word `filename`, followed by a symbol that specifies a pathname, designates the Javascript file to be loaded.

Default: `none`

### jsarguments `(atom, size 255, get/set)`

*JavaScript Arguments*

Arguments for the script

Specifies any arguments to be passed to the Javascript code contained in the object.

### nofsaa `(int, get/set)`

*No fsaa*

Toggles the drawing of the object without full-screen antialiasing.

Toggle full screen anti-aliasing

Default: `0`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to param Object

TEXT_HERE

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

TEXT_HERE

Default: `1`

## See Also

- [v8](v8.md)
- [js](js.md)
- [jsui](jsui.md)
