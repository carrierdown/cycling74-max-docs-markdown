# savedialog

**Module:** max · **Category:** Files

> Open a dialog asking for a filename

Opens a file dialog for selection or entry of a filename to write. `savedialog` takes a list of one or more file types and allows you to save a file and choose a type for it.

To choose a folder, use the "fold" type. `savedialog` reports the entire pathname of the file or folder chosen, which can be passed to any Max object after the word `write` or `save`.

**Tags:** Max, Files

## Inlets

- **0**: bang Shows Dialog, symbol(s) Set File Types

## Outlets

- **0**: Complete Path of Chosen Filename
- **1**: Type Code Chosen
- **2**: bang When User Cancels

## Arguments

### filetypes `symbol` *(optional)*

Sets one or more file types that will be displayed as choices for the user.

Sets one or more file types that will be displayed as choices for the user. The symbol `fold` specifies that the dialog box should let the user choose only folders.

## Messages

### `bang`

Open a Save As dialog

Causes a standard `Save As` dialog box to appear, allowing the user to type in a filename and choose a folder location. The resulting location and filename are output as a symbol.

### `anything filetype`

Set file types for dialog selection

One or more [four-letter filetype codes](filetypes) sets the list of types displayed in the dialog box. Example type codes for files are `TEXT` for text files, `maxb` for Max binary format patcher files, and `AIFF` for AIFF format audio files. The symbol `fold` specifies that the dialog box should let the user choose only folders.

### `name filename`

Set default file name

The word `name`, followed by a symbol, specifies a default file name.

### `path filepath?`

Opens a dialog to the specified path

Opens a a standard dialog window to the specified path, if valid, and caches the path for any subsequent opening via the `bang` message. Omitting the `filepath` argument unsets any path previously set.

### `set filetype`

Set file types for dialog selection

The word `set`, followed by a [four-letter filetype codes](filetypes), sets the `savedialog` object to display the desired file type without opening the dialog box. The chosen file type is sent out the middle outlet when the user chooses Save in the dialog box.

### `setpath filepath?`

Specifies a file path to use when the dialog is opened

Specifies a directory path to use when the standard dialog window is opened with the `bang` message, if the path is valid. Omitting the `filepath` argument unsets any path previously set.

## See Also

- [conformpath](conformpath.md)
- [dialog](dialog.md)
- [filedate](filedate.md)
- [filein](filein.md)
- [filepath](filepath.md)
- [opendialog](opendialog.md)
