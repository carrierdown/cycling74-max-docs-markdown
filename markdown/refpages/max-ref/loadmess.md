# loadmess

**Module:** max · **Category:** Messages, Patching

> Send a message when a patch is loaded

Outputs a message automatically when the file is opened, or when the patch is part of another file that is opened.

**Tags:** Max, Messages, Patching

## Inlets

- **0**: Double-Click or bang to Re-Trigger Message

## Outlets

- **0**: Message Output When Patcher Is Loaded

## Arguments

### message `symbol`

Message to output

Any arguments you type into a `loadmess` object are treated as a message to be sent when output is triggered.

## Messages

### `bang`

Output the message

Sending a `bang` message to a `loadmess` object causes it to output its typed message.

### `(mouse)`

Output the message

Double-clicking on a `loadmess` object causes it to output its typed message.

### `set message`

Set the message with no output

The word `set` followed by any message will set the message held by `loadmess` without any output. (Can be used for output in conjunction with `bang`.)

## Attributes

### defer `(int, get/set)`

*Defer*

Output deferral

When enabled, the output of `loadmess` is deferred through the lower priority main thread.

Default: `0`

## See Also

- [active](active.md)
- [button](button.md)
- [closebang](closebang.md)
- [defer](defer.md)
- [freebang](freebang.md)
- [loadbang](loadbang.md)
- [thispatcher](thispatcher.md)
- [savebang](savebang.md)
