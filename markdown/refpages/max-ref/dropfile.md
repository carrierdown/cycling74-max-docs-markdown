# dropfile

**Module:** max · **Category:** U/I

> Drag and drop files

`dropfile` defines a region for dragging and dropping files into and then outputs the filepath and filetype upon file input.

**Tags:** Max, U/I

## Inlets

- **0**: types Specifies Acceptable File Types

## Outlets

- **0**: Pathname of Dropped File
- **1**: Type Code of Dropped File

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(drag)`

Drag and drop file

When a file icon is dragged from the Finder or Max File Browser onto a `dropfile` object in a locked patcher window, the object checks the file's type against those that it has been told to accept. If the file is of an acceptable type, the outline of the `dropfile` box is highlighted. If the mouse button is released while the cursor is inside the `dropfile` box, the `dropfile` object outputs the type and full pathname of the file out its outlets.

## Attributes

### border `(float, get/set)`

*Border Size*

Border size

Sets the size in pixels of the `dropfile` object's border.

Default: `2.`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the color of the `dropfile` border in RGBA format.

### folderslash `(int, get/set)`

*Folder Trailing Slash*

Add a slash character (**/**)

Toggles adding a slash character (**/**) at the end of a folder name when output is triggered.

Default: `1`

### rounded `(float, get/set)`

*Round-ness of Box Corners*

Rounded corner amount

Sets the amount in pixels by which to round the corners of the `dropfile` object.

Default: `8.`

### types `(symbol, get/set)`

*Matching Filetypes*

Sets file type list

The word `types`, followed by one or more [four-letter filetype codes](filetypes) sets the `dropfile` object to search for the specified file type(s) and opens a standard dialog window. Example type codes for files are `TEXT` for text files, `maxb` for Max binary format patcher files, and `AIFF` for AIFF format audio files. `types` with no arguments makes the object accept all file types, which is the default setting.

## See Also

- [absolutepath](absolutepath.md)
- [filepath](filepath.md)
- [folder](folder.md)
- [opendialog](opendialog.md)
- [relativepath](relativepath.md)
- [strippath](strippath.md)
