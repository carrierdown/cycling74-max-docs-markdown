# absolutepath

**Module:** max · **Category:** Files

> Convert a file name to an absolute path

Converts a file name or path to an absolute path. If the file is not found, the symbol `notfound` is output.

Converts a file name or path to an absolute path. If the file is not found, the symbol `notfound` is output. In addition to the standard Max path syntax (`Drive:/path/to/file`), `absolutepath` supports the following additional path prefixes: `~:`- path relative to the user's home folder `C74:`- path relative to the Cycling '74 resources folder (on macOS, this is inside the application bundle *Max.app/Contents/Resources/C74/*; on Windows, this is the *resources* folder next to the *Max.exe* executable `Usermax:`- path relative to the *Max 9* folder in the user's *Documents* folder `Desktop:`- path relative to the user's *Desktop* folder `Tempfolder:`- path relative to Max's temp folder (this folder will be automatically emptied when Max quits) `Package:/<package-name>/`- path relative to the package specified in `package-name` `Project:`- path relative to the project (if any) containing the `absolutepath` object `Patcher:`- path relative to the patcher (if any) containing the `absolutepath` object

**Tags:** Max, Files

## Inlets

- **0** (symbol): (symbol) file path

## Outlets

- **0** (symbol): (symbol) resolved path

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `anything pathname`

Convert a file to an absolute path

A file name or path as a symbol. Input pathnames can contain slashes, colons, or backslashes as separators.

### `types filetypes`

Designate the recognized file types

The `types` message followed by a list of [four-letter filetype codes](filetypes) will designate the types of files which `absolutepath` can recognize.

## See Also

- [search_path](search_path.md)
- [conformpath](conformpath.md)
- [opendialog](opendialog.md)
- [relativepath](relativepath.md)
- [savedialog](savedialog.md)
- [strippath](strippath.md)
