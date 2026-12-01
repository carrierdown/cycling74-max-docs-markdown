# filewatch

**Module:** max · **Category:** Files

> Watch a file for changes

Watch a specific file and reports a bang whenever that file is altered.

**Tags:** Max, Files

## Inlets

- **0**: File/Folder Name, bang Starts Watching

## Outlets

- **0**: bang If File Changes

## Arguments

### filename `symbol` *(optional)*

The file name to watch

An optional symbol argument specifies the file name to watch.

## Messages

### `bang`

Start reporting on file changes

See the `int` entry.

### `int flag`

Set reporting of file changes

Turns on the `filewatch` object. Sending a non-zero number causes the `filewatch` object to commence watching the file for changes. Sending a 0 causes the object to ignore changes to the file.

### `anything filepath`

Set the file to watch

A filepath or filename within the Max search path will set which file is to be watched by `filepath`.

### `stop`

Stop reporting on file changes

The `stop` message functions the same as sending a 0, causing the object to ignore any file changes.

## See Also

- [absolutepath](absolutepath.md)
- [opendialog](opendialog.md)
- [relativepath](relativepath.md)
- [savedialog](savedialog.md)
