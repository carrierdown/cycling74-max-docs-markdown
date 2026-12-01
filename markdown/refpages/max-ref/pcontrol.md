# pcontrol

**Module:** max · **Category:** Patching

> Open and close subwindows

Serves as a remote control for patcher/subpatcher windows and functions.

**Tags:** Max, Patching

## Inlets

- **0**: Control Message to Send to Patcher Window

## Outlets

- **0**: Connect to Inlet of Patcher to be Controlled

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `close patcher`

Close the patcher window

Closes the patcher window of any subpatches or patcher objects connected to the `pcontrol` object's outlet.

### `help filename`

Open a help file

The word `help`, followed by a symbol, opens a help file in Max's max-help folder with the name of the symbol followed by `.help`.

### `load filename`

Load a patcher file

The word `load`, followed by the name of a patcher file, opens that file if it can be found in Max's search path. The file name may optionally be followed by up to nine numbers and/or symbols, which will be substituted for the appropriate changeable `#` arguments (`#1` to `#9`) in the patch being opened.

### `loadunique patcher`

Load a single patcher instance

The word `loadunique`, followed by the name of a patcher file, opens a single instance that file if it can be found in Max's search path. If the file has already been loaded, the previously loaded copy will be activated (i.e. only a single copy of the file may be opened). As with the `load` message, the file name may optionally be followed by up to nine numbers and/or symbols, which will be substituted for the appropriate changeable `#` arguments (`#1` to `#9`) in the patch being opened.

### `open patcher`

Open a patcher window

Opens the patcher window of any subpatches or patcher objects connected to the `pcontrol` object's outlet.

### `shroud filename`

Open a patcher without opening the window

The word `shroud`, followed by the name of a patcher file, opens that file but does not show its window. (Use this message with care, since having patchers open but invisible can potentially lead to some disconcerting results.)

### `shroudunique filename`

Open a patcher without opening the window

The word `shroudunique`, followed by the name of a patcher file, opens that file but does not show its window. As with `loadunique`, if the file has already been loaded, another copy will not be loaded. (Use this message with care, since having patchers open but invisible can potentially lead to some disconcerting results.)

## See Also

- [bpatcher](bpatcher.md)
- [inlet](inlet.md)
- [patcher](patcher.md)
- [thispatcher](thispatcher.md)
