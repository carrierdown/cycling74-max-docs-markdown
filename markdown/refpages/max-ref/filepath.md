# filepath

**Module:** max · **Category:** Files

> Manage and report on the Max search path

Provides access to the Max search path, and allows modification to the search path used by a patch.

The `filepath` object is used in the File Preferences patcher to report and change the various folders Max uses to look for files at certain times. It can assist with managing search paths in the File Preferences patcher or manage paths specific to a single patch.

**Tags:** Max, Files

## Inlets

- **0**: set Changes Path, append Adds Path

## Outlets

- **0**: Path Stored in Preferences

## Arguments

### path-type `symbol`

The search path to access

Specifies one of the Max search path types (`search`, `startup`, `help`, `action`, or `default`)

### preference `int` *(optional)*

The preference file file

A number greater than zero specifies a slot in the Preferences file. If the argument is `0` or no number is supplied, the path will not be saved in the Preferences file.

You can use this feature to create temporary search paths for a patch. The action, help, and startup paths only have one slot. The search path can have up to 256 slots (normally there are about 8). The default path is never saved in the Preferences file.

## Messages

### `bang`

Output the current path

`bang` causes the currently saved path name(s) to be output as a list.

### `append folder subfolder-flag?`

Add a folder to a path

The word `append`, followed by a symbol which specifies a folder, adds the folder to the list of paths (but does not save it in the Preferences file). An optional integer subfolder flag will also add any subfolders when set to 1.

### `clear input`

Obsolete method

This method is obsolete. Currently, it has no effect.

### `revert`

Revert to the saved path contents

Causes the pathnames to be reset to the last set of Max file preferences to be saved.

### `set pathtype subfolder-flag?`

Set the path to access

The word `set`, followed by the name of a Max search path type (`search`, `startup`, `help`, `action`, or `default`), sets the current search path to the type specified. An optional integer subfolder flag will also add any subfolders when set to 1.

## See Also

- [conformpath](conformpath.md)
- [filedate](filedate.md)
- [folder](folder.md)
- [opendialog](opendialog.md)
