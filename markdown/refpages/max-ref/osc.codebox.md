# osc.codebox

**Module:** Max · **Category:** Devices

> Display OSC packets as Dictionaries

The `osc.codebox` object is a UI object for the display of OSC packets as dictionaries.

**Tags:** Max

## Inlets

- **0**: OSC packet to display in dictionary format

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `FullPacket ARG_NAME_0 ARG_NAME_1`

TEXT_HERE

### `clear`

TEXT_HERE

### `osc_packet ARG_NAME_0`

TEXT_HERE

## Attributes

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

Default: `0`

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

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

The default textcolor (typically overridden by syntax coloring)

## See Also

- [param.osc](param.osc.md)
- [dict.codebox](dict.codebox.md)
- [udpsend](udpsend.md)
- [udpreceive](udpreceive.md)
