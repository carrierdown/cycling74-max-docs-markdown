# filein

**Module:** max · **Category:** Files

> Read and access a file of binary data

`filein` reads a file of binary data and outputs the data at various points in the file given the appropriate input.

**Tags:** Max, Files

## Inlets

- **0**: Read Byte from File
- **1**: Read Word from File
- **2**: Read Long from File

## Outlets

- **0**: File Data Output
- **1**: bang On End of File
- **2**: bang When Read/Spool Finished

## Arguments

### filename `symbol` *(optional)*

A file path

Specifies a filename to be read into the `filein` object automatically when the patch is loaded.

### spool `symbol` *(optional)*

Disk access flag

A second argument of the word `spool` will cause the file to be accessed from disk rather than read into memory.

## Messages

### `int offset`

Set a file offset, output a byte

Specifies a byte offset in a binary file, and outputs the data stored at that point in the file.

### `fclose`

Close a previously opened file

Closes the file being read, making `filein` no longer respond to `int` or `list` messages.

### `in1 offset`

Set a file offset, output an integer

In middle inlet: The 16-bit word contained at that byte offset in the file is sent out the left outlet as an unsigned (short) integer.

### `in2 byte-offset`

Set a file offset, output an integer

In right inlet: The 32-bit word contained at that byte offset within the file is sent out the left outlet as an unsigned (long) integer.

### `read filename?`

Read a file into memory

Displays a standard file dialog to select a file to be read into memory. If the word `read` is followed by a filename found in Max's search path, that file will be automatically read into memory.

### `spool filename?`

Open a file for disk access

Displays a standard file dialog to select a file, which will be accessed from disk whenever an `int` is received. If the word `spool` is followed by a filename found in Max's search path, that file will be automatically pointed to for future access. This method of accessing a file occupies less RAM, but does not output data immediately at interrupt level in response to an `int` message.

## See Also

- [text](text.md)
