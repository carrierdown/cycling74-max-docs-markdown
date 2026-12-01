# gen.codebox~

**Module:** msp · **Category:** MSP Code Generation

> Generate native audio signal processing routines

The `gen.codebox~` object is a UI object for display and editing of GenExpr code to be converted into signal processing routines of optimized native machine code.

**Tags:** MSP

## Inlets

- **0**: in 1
- **1**: in 2

## Outlets

- **0**: out 1

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `reset_param name`

Resets a specific parameter

Resets a specific param, history or buffer object to the default initial value.

### `reset`

Reset all parameters to defaults

Reset all parameters to defaults (including history values and buffer object associations).

### `wclose`

Close the Gen patcher window

Close the view of the Gen patcher.

### `reload`

Reload the Gen patcher

Reload the Gen patcher.

### `float value`

Set input value

Set input value (if signal is not attached).

### `int value`

Set input value

Set input value (if signal is not attached).

### `signal`

Send signals to the Gen patcher

Send signals to the Gen patcher.

### `open`

Open the Gen patcher window

View the Gen patcher.

### `exportcode`

Export a gen patcher as code.

Export a gen patcher as C++ code.

### `(mouse)`

Double-click to open the Gen patcher

Double-click to open the Gen patcher.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the color for the object's background frame.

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

### autoexport `(int, get/set)`

*Automatically export on edit*

Automatically export on edit

Automatically export code on edit. Equivalent to sending the exportcode message every time an edit is made. Please note that in order for this to work properly, the following must be true: audio must be on, a previous manual export must have occurred, and a valid value for the exportfolder attribute must be set.

Default: `1`

### cpu `(float, get/set)`

Report CPU usage

Reports cpu usage as a fraction of available compute time, if `cpumeasure` is enabled.

### cpumeasure `(int, get/set)`

CPU monitoring toggle

CPU monitoring must be enabled for `cpu` to work.

### gen `(symbol, get/set)`

Gen patcher name to load from disk

### dumpoutlet `(int, get/set)`

*Attribute Dump Outlet*

Attribute Dump Outlet

Enables an additional "dump" outlet for diagnostics, such as reading the `cpu` attribute.

Default: `0`

### exportfolder `(symbol, get/set)`

*Folder to export into*

Folder to export into

Folder to export code into. Used by the exportcode message to determine what directory to write source files into.

### title `(symbol, get/set)`

Set patcher title

Set patcher title.

### nocache `(int, get/set)`

Set Gen patcher caching

The `nocache` attribute, with an argument of 1, recompiles the Gen patcher regardless of whether another instance of Gen has already compiled it. When set to 0 (default), Gen caches previous compiles to save on load time.

Default: `0`

### poll `(int, get/set)`

*Enable attribute polling*

Enable attribute polling

Default: `0`

### exportscriptargs `(symbol, get/set)`

*Post export script arguments*

Post export script arguments

### exportscript `(symbol, get/set)`

*Post export script*

Post export script

### exportnotifier `(symbol, get/set)`

*Receive object name to receive export notification*

Receive object name to receive export notification

### exportname `(symbol, get/set)`

*Export Filename*

Export Filename

## See Also

- [gen~](gen~.md)
- [gen](gen.md)
- [gen.codebox](gen.codebox.md)
