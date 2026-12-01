# Snapshot Messages

**Module:** msp · **Category:** Unlisted

> Messages and attributes common to the Snapshot group

## Messages

### `snapshot file-name?`

Create a snapshot

Create a snapshot. When `embedsnapshot` is on it will be saved into the current patcher. Otherwise it will be saved in an external file. You can determine the filename by an argument to this message.

### `restore file-name?`

Restore a snapshot

Restore a snapshot. When `embedsnapshot` is on, the snapshot that is embedded in the current patcher will be used. Otherwise it will be loaded from an external file. You can determine the filename by an argument to this message.

### `addsnapshot userpath? index? name?`

Add a snapshot

Add a new snapshot. If there are no arguments, it will append the new snapshot to the current list of snapshots. If the first argument is a string containing a file path, Max will try to save a.maxsnap file to that location. If the first argument is a number, it will save the snapshot to that slot, incrementing subsequent slots. If the second argument is a string, it will set the name of the snapshot.

### `deletesnapshot index`

Delete a snapshot

Delete a snapshot at the given index, decrementing subsequent slots.

### `exportsnapshot index filename?`

Export a snapshot

Exports a snapshot from the given index, specified by the first argument. The second argument specifies the file name and path to export a maxsnap file to. If the second argument is empty, a File dialog box will open, allowing you to specify a file name and location.

### `importsnapshot index filename?`

Import a snapshot

Imports a snapshot to the given index, specified by the first argument. The second argument specifies the file name and path to load a maxsnap file from. If the second argument is empty, a File dialog box will open, allowing you to choose a file.

### `setsnapshotname index name`

Set snapshot name

Set the name of the snapshot at the given index.

### `setembedsnapshot`

Set snapshot embed state

Set the embed state of the snapshot at the index.

### `movesnapshot srcindex dstindex`

Change a snapshot's index.

## Attributes

### autosave `(int, set)`

Autosave snapshot state

When the containing patcher is saved, the state of this object's snapshots will also be saved.
