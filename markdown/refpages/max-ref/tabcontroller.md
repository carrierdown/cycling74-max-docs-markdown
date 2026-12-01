# tabcontroller

> Define and manage patcher tabs

The `tabcontroller` object is placed in a top-level patcher. When provided with a dictionary of tab names and patcher references, it will create tabs in that patcher for each dictionary entry. References in the dictionary can refer to embedded subpatchers or patcher files. When patcher files are used, they will not be loaded until you click on the tab. Moreoever, tabs can be shown in a vertically scrolling list at the left side of the patcher window. These features permit a patcher using `tabcontroller` to show an arbitrarily large list of patchers, making it ideal for presenting a set of related tutorials or examples. Note that RNBO or Gen subpatchers in tabs are loaded immediately when loading their parent patchers.

**Tags:** TEXT_HERE

## Inlets

- **0**: Control Tabs
  Connect a `dict` object to `tabcontroller` to send a dictionary defining a set ot tabs. See the `dictionary` message below for the dictionary format.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `add tabname patchername? arguments?`

Add a file-based tab

The `add` message adds a tab to the end of the current set of tabs. The first argument is the tab name, which, if there are no additional arguments, is also the patcher filename to load into the tab. The second optional argument is the patcher filename. Following the second argument, any additional arguments are passed to the patcher when it is loaded, replacing #1 - #9 or for use with the `patcherargs` object.

### `addfolder foldername`

Add tabs for every patcher in a folder

The `addfolder` message will add a tab for each patcher file in the named folder passed as an argument. Each patcher's tab name will be its filename.

### `clear`

Clear all tabs

The `clear` message will clear all current tabs managed by `tabcontroller`.

### `dictionary dictionaryname`

Define a set of tabs

When `tabcontroller` receives a dictionary, it clears any existing tabs and creates a new tab for each entry in the dictionary. To create tabs when loading the patcher containing a `tabcontroller`, store the dictionary in a `dict` object with `embed` set to 1, then connect the `dict` to `tabcontroller` and a `loadbang` to the `dict`. The format of the dictionary expected by `tabcontroller` is a single array of dictionaries with the key `tabs`. Each entry contains the key `tab` with the tab name, and either a `patcher` naming an embedded subpatcher or `filename` with a patcher filename. For a vertical list of tabs, you can specify an option tab indent level with `indent`; the default (leftmost) indent is 0. Example: "tabs": [ "tab": "one", "patcher": "xyz" }, "tab": "two", "filename": "myfile.maxpat", "indent": 1, "arguments": [2, 3, 4]

### `remove tabname`

Remove a named tab

The `remove` message removes a named tab. Note that only file-based tabs can be removed. Embedded subpatcher tabs or tabs associated with patchers containing subpatcher tabs cannot be removed.

### `setactive tabname`

Select a named tab

The `setactive` message brings the patcher associated with the specified tab name to the front of the main patcher window, loading it if necessary, and highlighting the tab's name, scrolling the list of tabs to show the name if necessary.

### `setactivefilename filename`

Select a tab based on its filename

The `setactivefilename` message brings the patcher with the specified filename to the front of the main patcher window, loading it if necessary, and highlighting its tab's name, scrolling the list of tabs to show the tab name if necessary.

## Attributes

### disableinternals `(int, get/set)`

*Disable Internal Patcher Tabs*

Disable Internal Patcher Tabs

When `disableinternals` is enabled, clicking on tabs specified via `patcher` in `tabcontroller`'s dictionary will do nothing. This permits using embedded subpatcher tabs as category headers for filename-based patcher tabs. `disableinternals` is disabled by default.

### exclusivemidi `(int, get/set)`

*MIDI in Active Tab Only*

MIDI in Active Tab Only

When `exclusivemidi` is enabled, MIDI input and output will only be active in the patcher currently showing. `exclusivemidi` is disabled by default.

### folder `(symbol, get/set)`

*Folder*

Folder

Names a folder that will be used to add patchers as tabs, similar to the action of the `addfolder` message.

### orientation `(int, get/set)`

*Tab Orientation*

Tab Orientation

Sets the orientation of the tabs in the main patcher window. To show a large scrolling list of tabs, use the left (1) orientation, since the horizontal space of a patcher window is finite and tabs at the top of a window do not scroll. Note that `tabcontroller` is currently the only way to configure tabs to appear on the left side of a window; this cannot be accomplished via a patcher attribute.

Values:
- `top` — Tabs at Top
- `left` — Tabs at Left

### recursive `(int, get/set)`

*Recurse into Subfolders*

Recurse into Subfolders

When using the `folder` attribute, when the `recursive` attribute is enabled, `tabcontroller` adds tabs for patchers found in the subfolders of the specified folder.

### showroot `(int, get/set)`

*Show Root Patcher on Tab*

Show Root Patcher on Tab

The `showroot` attribute, when enabled, shows a tab for the top-level ("root") patcher containing the `tabcontroller` object. Enabling `showroot` is helpful while developing using `tabcontroller` but you'll probably want to turn it off before sharing your work with others. Note that `showroot` can only be set as an attribute argument to `tabcontroller`-- it cannot be changed via a message or the inspector. Therefore if you want to turn off `showroot` you need to do so by retyping the `tabcontroller` object.

## See Also

- [dict](dict.md)
- [loadbang](loadbang.md)
