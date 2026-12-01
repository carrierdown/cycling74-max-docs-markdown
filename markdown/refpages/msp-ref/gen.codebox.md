# gen.codebox

> TEXT_HERE

TEXT_HERE

**Tags:** TEXT_HERE

## Inlets

- **0**: in1
- **1**: in2

## Outlets

- **0**: out1

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(mouse)`

Double-click to open the Gen patcher

Double-click to open the Gen patcher.

### `exportcode`

Export a gen patcher as code.

Export a gen patcher as C++ code.

### `open`

Open the Gen patcher window

View the Gen patcher.

### `int value`

Set input value

Set input value (if signal is not attached).

### `float value`

Set input value

Set input value (if signal is not attached).

### `set value`

Set input value without executing a calculation

### `bang`

Execute a calculation

Execute a calculation of the gen patcher or expression.

### `reload`

Reload the Gen patcher

Reload the Gen patcher.

### `wclose`

Close the Gen patcher window

Close the view of the Gen patcher.

### `reset`

Reset all parameters to defaults

Reset all parameters to defaults (including history values and buffer object associations).

### `reset_param name`

Resets a specific parameter

Resets a specific param, history or buffer object to the default initial value.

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

### title `(symbol, get/set)`

Set patcher title

Set patcher title.

### poll `(int, get/set)`

*Enable attribute polling*

Enable attribute polling

TEXT_HERE

Default: `0`

### exportscriptargs `(symbol, get/set)`

*Post export script arguments*

Post export script arguments

TEXT_HERE

### exportscript `(symbol, get/set)`

*Post export script*

Post export script

TEXT_HERE

### exportnotifier `(symbol, get/set)`

*Receive object name to receive export notification*

Receive object name to receive export notification

TEXT_HERE

### exportname `(symbol, get/set)`

*Export Filename*

Export Filename

TEXT_HERE

### exportfolder `(symbol, get/set)`

*Folder to export into*

Folder to export into

Folder to export code into. Used by the exportcode message to determine what directory to write source files into.

### dumpoutlet `(int, get/set)`

*Attribute Dump Outlet*

Attribute Dump Outlet

Enables an additional "dump" outlet for diagnostics, such as reading the `cpu` attribute.

Default: `0`

### gen `(symbol, get/set)`

Gen patcher name to load from disk

### cpumeasure `(int, get/set)`

CPU monitoring toggle

CPU monitoring must be enabled for `cpu` to work.

### cpu `(float, get/set)`

Report CPU usage

Reports cpu usage as a fraction of available compute time, if `cpumeasure` is enabled.

### autoexport `(int, get/set)`

*Automatically export on edit*

Automatically export on edit

Automaticall export code on edit. Equivalent to sending the exportcode message every time an edit is made.

Default: `1`

### hot `(int, get/set)`

Any inlet triggers output

Any inlet will trigger output when `>hot` is on. Otherwise the standard behavior of only the left inlet triggering output will be used.

### active `(int, get/set)`

Turn internal metro on/off

The gen object contains an internal metro controlled by the `active` and `interval` attributes. When you change @interval the sample rate is updated (and currently the patch is recompiled); for an interval of 250 the sample rate is 4 samples per second. This permits oscillators etc. to work at any resolution in the event domain.

### interval `(float, get/set)`

Set time interval for internal metro

The gen object contains an internal metro controlled by the `active` and `interval` attributes. When you change @interval the sample rate is updated (and currently the patch is recompiled); for an interval of 250 the sample rate is 4 samples per second. This permits oscillators etc. to work at any resolution in the event domain.

### nocache `(int, get/set)`

Set Gen patcher caching

The `nocache` attribute, with an argument of 1, recompiles the Gen patcher regardless of whether another instance of Gen has already compiled it. When set to 0 (default), Gen caches previous compiles to save on load time.

Default: `0`

## See Also

- [bogus](bogus.md)
