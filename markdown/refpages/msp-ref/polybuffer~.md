# polybuffer~

**Module:** msp · **Category:** MSP Sampling

> Manage multiple `buffer~` objects

`polybuffer~` lets you operate with a group of `buffer~` objects. Each `buffer~` will be named after `polybuffer~` first argument and an index (aka for a `polybuffer~ toto` object, each `buffer~` will be named toto.N where N is the index).

**Tags:** TEXT_HERE

## Inlets

- **0**: Message in

## Outlets

- **0**: dumpout
- **1**: bang When File/Folder Read Operation Completed

## Arguments

### name `symbol`

`polybuffer~` name

Sets the name of the `polybuffer~` and defines the names of the `buffer~`. For instance, if the `polybuffer~` object's name is *toto*, the `buffer~` will be named *toto.1*, *toto.2*, *toto.3*.... `polybuffer~` objects with the same name share the same `buffer~`.

## Messages

### `(drag)`

Load a `buffer~`.

Drag a sound file and a buffer~ will be added to the list. Drag a folder and the sound files contained in the folder will be loaded in `buffer~` objects.

### `append filename`

Add a sound file to `polybuffer~`

Display a dialog box to choose a sound file to add to `polybuffer~` or load the sound file specified in argument.

### `appendempty length channels`

Add an empty `buffer~`

Adds an empty `buffer~` of the specified length and channels.

### `clear`

Delete all `buffer~`

Delete every `buffer~`.

### `(mouse)`

Open the `polybuffer~` object's window

Double-click on the `polybuffer~` object in a locked patcher to open a window where you can see information about the buffers.

### `dump`

Report information on `buffer~` objects

Outputs list with the following information: index, buffer name, path of the sound file, length, channel and sampling rate.

### `getbufferlist`

Get a list of the `buffer~` objects

Outputs the message `bufferlist` followed by the name of the `buffer~`. When every `buffer~` name has been sent out the outlet, the `done` message is sent.

### `getcount`

Report the number of `buffer~` objects

Outputs the message `count`, followed by the number of `buffer~` objects contained in the `polybuffer~` object.

### `getshortname`

Output the `buffer~` name sound file names without filename extensions

Outputs the `buffer~` name followed by the sound files name without the extension. Outputs `done` when the iteration is finished.

### `getsize`

Output the memory size

Outputs the memory size used by `polybuffer~` in Bytes.

### `open`

Open the `polybuffer~` object's window

Open `polybuffer~` object's window see information about the buffers.

### `readfolder name?`

Load multiple sound files

Loads multple sound files from the specified folder. If no argument is provided a dialog box will show up.

### `send index anything`

Send messages to buffers

Sends messages to the `buffer~` objects. The index corresponds to the `buffer~` index, and an index of 0 send the message to every `buffer~`. For instance, `send 0 clear` sends the message clear to every `buffer~` contained in this `polybuffer~`.

### `wclose`

Close the editor

Close the window editor

### `writetofolder name?`

Write every `buffer~` in a folder

Writes every `buffer~` in a folder. If no argument is provided a dialog box will show up.

## Attributes

### embed `(int, get/set)`

*Save Buffer~ References*

Save buffer references with the patcher

Save the buffer references in the patcher, on save. Note: empty buffers will be stored as empty buffer: their size and number of channels will be saved, but not the contents.

Default: `0`

### quiet `(int, get/set)`

*Quiet*

Error message supression toggle

Suppress the warning when loading multiple patches with `polybuffer~` with the same name.

Default: `0`

## See Also

- [buffer~](buffer~.md)
