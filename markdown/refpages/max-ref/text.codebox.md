# text.codebox

> Display and edit text

The `dict.codebox` object is a UI object for display and editing of text, optionally backed by a file on disk. Clicking on the hammer icon will output the text as a string and optionally write the file back to disk (autowrite must be enabled). Beware of losing work when enabling autowrite. It can use a syntax highlighting style (.js,.json,,jxs,.coll,.genexpr,.lua, or.cpp)

**Tags:** Max

## Inlets

- **0**: messages in
- **1**: set string value, messages in

## Outlets

- **0**: string out
- **1**: atoms out
- **2**: dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Trigger output

Reprocess previously received values and trigger output.

### `int value`

Convert an integer to a string.

Convert an incoming integer to a string, then output the string.

### `float value`

Convert a floating-point number to a string.

Convert an incoming floating-point number to a string, then output the string.

### `list list-value`

Convert a list to a string.

Convert an incoming list to a string, then output the string.

### `anything list-value`

Convert a list to a string.

Convert an incoming list to a string, then output the string.

### `append ARG_NAME_0`

Append a list to the string.

Convert a list to a string, then append it to the currently stored string value.

### `atoms`

Convert the string to a list of atoms.

Separate the string on every space character, then send the list out the middle outlet. Commas and other special characters are escaped. If you want to separate on another character, use `string.tolist`.

### `clear`

Clear the currently stored string value.

After clearing, the contents of the string object will be the empty string.

### `prepend ARG_NAME_0`

Prepend a list to the string.

Convert a list to a string, then add it to the beginninng of the currently stored string value.

### `string ARG_NAME_0`

Copy a string's contents.

The contents of the received string are copied to the internal string. The internal string is not renamed.

## Attributes

### autowatch `(int, get/set)`

*Auto-Load File When Changed*

Auto-Load File When Changed

Automatically reload the text file when it is changed outside of Max.

Default: `1`

### autowrite `(int, get/set)`

*Auto-Write File When Changed*

Auto-Write File When Changed

Automatically write the contents of the text editor to the specified file when the codebox contents are changed. WARNING: enabling this attribute will cause the file contents to be overwritten and you may lose data.

Default: `0`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the color for the object's background frame.

### editlocked `(int, get/set)`

*Edit in Locked Patcher*

Edit in Locked Patcher

Allow editing of the codebox text while the patcher is locked.

Default: `0`

### embed `(int, get/set)`

*Save Contents with Patcher*

Save Contents with Patcher

Toggles the ability to embed the contents of the text editor with the patcher. Disable to allow for display of changing text contents that will not dirty the patcher, and prompting to save.

Default: `1`

### filename `(symbol, get/set)`

*Text File*

Text File

File path to a text file to be loaded into the codebox.

Default: `none`

### linenumbers `(int, get/set)`

*Show Line Numbers*

Show Line Numbers

Show lefthand column containing line numbers for non empty lines.

Default: `1`

### linenumberwidth `(int32, get/set)`

*Line Number Width*

Line Number Width

Set the width of lefthand line number column in pixels.

Default: `20`

### margin `(int32, get/set)`

*Side Margin*

Side Margin

Set the width of the left and righthand margin in pixels

Default: `4`

### style `(symbol, get/set)`

*Style*

Style

TEXT_HERE

### syntax `(symbol, get/set)`

Syntax highlighting

Filename extension that determines the syntax highlighting rules to be applied to the text. For example, setting this attribute to ".js" will apply JavaScript syntax highlighting. Current supported syntax higlighting rules include ".json", ".js", ".jxs", ".coll", ".genexpr", ".cpp", and ".lua"

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

The default textcolor (typically overridden by syntax coloring)

### length `(int, get)`

Get the legnth of the string

Get the length of the string.

### name `(symbol, get/set)`

The unique name of the internal string.

Similar to an array, dictionary, or matrix, all string objects have a name. If no name is given, a unique one is assigned automatically. If two string objects share the same name, they also share the same memory, so updating one will update the other.

## See Also

- [coll.codebox](coll.codebox.md)
- [dict.codebox](dict.codebox.md)
- [string](string.md)
- [text](text.md)
- [textedit](textedit.md)
