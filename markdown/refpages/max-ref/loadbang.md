# loadbang

**Module:** max · **Category:** Patching

> Send a bang when a patcher is loaded

Outputs a `bang` automatically when the file is opened or when the patch is part of another file that is opened.

**Tags:** Max, Patching

## Inlets

- **0**: Outputs bang When Patcher Window is Loaded

## Outlets

- **0**: Outputs bang When Patcher Window is Loaded

## Messages

### `bang`

Output a `bang` message

Sending a `bang` message to a `loadbang` object causes it to output a `bang` message.

### `(mouse)`

Manually fire output

Double-clicking on a `loadbang` object causes it to output a `bang` message.

### `loadbang`

Output a `bang` message

Same as `bang`.

## See Also

- [active](active.md)
- [button](button.md)
- [closebang](closebang.md)
- [freebang](freebang.md)
- [loadmess](loadmess.md)
- [thispatcher](thispatcher.md)
- [savebang](savebang.md)
