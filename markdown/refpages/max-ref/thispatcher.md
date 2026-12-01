# thispatcher

**Module:** max · **Category:** Control, Patching

> Send messages to a patcher

Allows modification of a patcher window with Max messages.

`thispatcher` can be used to modify and/or close a patcher window - it sends a message to the patcher window in which it is contained. See the `bpatcher` reference page for information on how to use the `thispatcher` object with bpatchers. Note: Use of the `thispatcher` object to create new objects is not supported.

**Tags:** Max, Control, Patching

## Inlets

- **0**: Messages (write,dispose,etc.) to Send to Patcher

## Outlets

- **0**: Output From window info Messages
- **1**: Pathname If patcher Is a File

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `anything message`

Evaluate and execute message

See `"Patcher Messages"` and `"Scripting Messages"` discussion.

### `end`

Internal use only

Used internally.

### `savewindow flag`

Save settings with the patch

The word `savewindow`, followed by a non-zero number, means that any unusual window settings caused by `window flags` messages to `thispatcher` will be saved as part of the patch the next time the patch is saved. The message `savewindow 0` means that changes to the window caused by `window flags` messages to `thispatcher` will not be retained when the patch is saved; the prior patcher window settings are saved. If no `savewindow` message has been received, the patcher will be saved with a normal window appearance.

### `setactivetab message`

Set the active tab in a tabbed patcher

In a tabbed patcher, the active tab may be changed by passing the `setactivetab` message followed by the name of the subpatcher as displayed on the tab itself.

## See Also

- [bpatcher](bpatcher.md)
- [bgcolor](bgcolor.md)
- [join](join.md)
- [pack](pack.md)
- [patcher](patcher.md)
- [pattrforward](pattrforward.md)
- [pcontrol](pcontrol.md)
- [pvar](pvar.md)
- [sprintf](sprintf.md)
