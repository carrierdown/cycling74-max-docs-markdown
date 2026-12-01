# strippath

**Module:** max · **Category:** Files

> Separate filename from a full pathname

Removes path information from a complete file path. `strippath` also tells you whether the resulting filename is in the search path or not.

**Tags:** Max, Files

## Inlets

- **0**: Absolute Path

## Outlets

- **0**: File Name
- **1**: 1 if Path/File in Search Path, 0 Otherwise

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `anything filepath`

Output filename from a file path

An absolute pathname as a symbol. An absolute pathname looks like this: "MyDisk:/Max Folder/extras/filename"

## See Also

- [absolutepath](absolutepath.md)
- [conformpath](conformpath.md)
- [dropfile](dropfile.md)
- [opendialog](opendialog.md)
- [relativepath](relativepath.md)
- [savedialog](savedialog.md)
