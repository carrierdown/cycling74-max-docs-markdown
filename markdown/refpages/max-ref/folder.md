# folder

**Module:** max · **Category:** Files

> List the files in a folder

Outputs all of the file names in a given folder. This can be especially useful for loading a `umenu`.

The forward-slash character (**/**) is used as a path delineator. An initial slash at the beginning of a path indicates the boot volume. The Max application folder is referred to by using period-slash (e.g.: "./Cycling '74/max-help"), and the Cycling '74 folder may be referred to by using C74. A path on Macintosh systems is preceded by the name of the machine and a colon: "Macintosh HD:/Users/Documents/max stuff/Desktop/phase_vocoder.pat" On Windows systems, a path is preceded by a drive letter "C:/Documents/max stuff/Desktop/phase_vocoder.pat"

**Tags:** Max, Files

## Inlets

- **0**: Path Name of Folder to List

## Outlets

- **0**: File Name List, Connect to Menu
- **1**: Count of Items Listed

## Arguments

### pathname `symbol` *(optional)*

The absolute path to a folder

## Messages

### `bang`

Output all file names in a folder

Gets the names of all files of a specific type within a specific folder, and outputs those names to be placed in a `message` object or a pop-up `umenu` object.

### `int input`

Output all file names in a folder

See the `bang` entry.

### `anything pathname`

Specify a new folder

See the `symbol` entry.

### `symbol pathname`

Specify a new folder

Specifies the pathname of a folder in the search path, and causes the contents of that folder to be output for storage in a `umenu` or a `message`. Input pathnames can contain slashes, colons, or backslashes as separators.

### `types typecode`

Set the available file types

The word `types`, followed by one or more [four-letter filetype codes](filetypes) sets the file types that the `folder` object will look for in the specified folder.

## See Also

- [conformpath](conformpath.md)
- [dropfile](dropfile.md)
- [filein](filein.md)
- [filepath](filepath.md)
- [opendialog](opendialog.md)
- [pcontrol](pcontrol.md)
- [umenu](umenu.md)
