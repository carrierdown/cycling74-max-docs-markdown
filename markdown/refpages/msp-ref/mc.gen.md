# mc.gen

**Module:** msp · **Category:** Max Code Generation, Multichannel

> Generate native audio event processing routines (multichannel)

The `gen` object turns an embedded Gen patcher into event processing routines analagous to what the `gen~` object does for audio signals. The Gen patcher can be built from a wide set of low-level Gen operator objects as well as embedded code expressions.

**Tags:** MSP

## Inlets

- **0**: in 1
- **1**: in 2

## Outlets

- **0**: out 1

## Arguments

### patcher-name `symbol` *(optional)*

Name of a patcher to be loaded

The first argument, if given, specifies the name of a.gendsp patcher to be loaded which already exists and is in the Max search path. The patcher can also be specified using the `gen` attribute. If no Gen patcher is specified by argument or `gen` attribute, an embedded Gen patcher is created instead.

## Messages

### `bang`

Execute a calculation

Execute a calculation of the gen patcher or expression.

### `int value`

Set input value

Set input value (if signal is not attached).

### `float value`

Set input value

Set input value (if signal is not attached).

### `(mouse)`

Double-click to open the Gen patcher

Double-click to open the Gen patcher.

### `exportcode`

Export a gen patcher as code.

Export a gen patcher as C++ code.

### `open`

Open the Gen patcher window

View the Gen patcher.

### `reload`

Reload the Gen patcher

Reload the Gen patcher.

### `reset`

Reset all parameters to defaults

Reset all parameters to defaults (including history values and buffer object associations).

### `reset_param name`

Resets a specific parameter

Resets a specific param, history or buffer object to the default initial value.

### `set value`

Set input value without executing a calculation

### `wclose`

Close the Gen patcher window

Close the view of the Gen patcher.

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### active `(int, get/set)`

*Clock Active*

Turn internal metro on/off

The gen object contains an internal metro controlled by the `active` and `interval` attributes. When you change @interval the sample rate is updated (and currently the patch is recompiled); for an interval of 250 the sample rate is 4 samples per second. This permits oscillators etc. to work at any resolution in the event domain.

Default: `0`

### autoexport `(int, get/set)`

*Automatically export on edit*

Automatically export on edit

Automaticall export code on edit. Equivalent to sending the exportcode message every time an edit is made.

Default: `1`

### cpu `(float, get)`

*Show CPU Usage*

Report CPU usage

Reports cpu usage as a fraction of available compute time, if `cpumeasure` is enabled.

### cpumeasure `(int, get/set)`

*Measure CPU Usage*

CPU monitoring toggle

CPU monitoring must be enabled for `cpu` to work.

Default: `0`

### dumpoutlet `(int, get/set)`

*Attribute Dump Outlet*

Attribute Dump Outlet

Enables an additional "dump" outlet for diagnostics, such as reading the `cpu` attribute.

Default: `0`

### exportfolder `(symbol, get/set)`

*Folder to export into*

Folder to export into

Folder to export code into. Used by the exportcode message to determine what directory to write source files into.

### exportname `(symbol, get/set)`

*Export Filename*

Export Filename

TEXT_HERE

### exportnotifier `(symbol, get/set)`

*Receive object name to receive export notification*

Receive object name to receive export notification

TEXT_HERE

### exportscript `(symbol, get/set)`

*Post export script*

Post export script

TEXT_HERE

### exportscriptargs `(symbol, get/set)`

*Post export script arguments*

Post export script arguments

TEXT_HERE

### gen `(symbol, get/set)`

*Gen File*

Gen patcher name to load from disk

### hot `(int, get/set)`

*Any Inlet Triggers Output*

Any inlet triggers output

Any inlet will trigger output when `>hot` is on. Otherwise the standard behavior of only the left inlet triggering output will be used.

Default: `0`

### interval `(float, get/set)`

*Clock Interval*

Set time interval for internal metro

The gen object contains an internal metro controlled by the `active` and `interval` attributes. When you change @interval the sample rate is updated (and currently the patch is recompiled); for an interval of 250 the sample rate is 4 samples per second. This permits oscillators etc. to work at any resolution in the event domain.

Default: `5.`

### nocache `(int, get/set)`

Set Gen patcher caching

The `nocache` attribute, with an argument of 1, recompiles the Gen patcher regardless of whether another instance of Gen has already compiled it. When set to 0 (default), Gen caches previous compiles to save on load time.

Default: `0`

### poll `(int, get/set)`

*Enable attribute polling*

Enable attribute polling

TEXT_HERE

Default: `0`

### title `(symbol, get/set)`

*Title*

Set patcher title

Set patcher title.

## See Also

- [gen/gen_common_operators](gen/gen_common_operators.md)
- [gen/_gen_overview](gen/_gen_overview.md)
- [gen/gen~_operators](gen/gen~_operators.md)
- [gen~](gen~.md)
