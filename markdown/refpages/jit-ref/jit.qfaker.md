# jit.qfaker

**Module:** jit · **Category:** Jitter Utilities

> Fake queue status

Use the `jit.qfaker` object to set the low priority queue status so that messages received at scheduler time can be executed at scheduler time even in the instance that Max would normally place such events on the low priority queue.

**WARNING**: this object must be used with caution, since it has the potential of causing tasks to execute in the hardware interrupt which are not interrupt-safe (e.g. reading/writing files, many QuickTime calls, copying video data to the screen).

**Tags:** Jitter, Jitter Utilities

## Inlets

- **0**: input

## Outlets

- **0**: output
- **1**: dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send the bang out the left outlet with no modification immediately

the bang will be immediately sent out the leftmost outlet without modification. However, the low priority queue state will be set to "on".

### `int`

Send the number out the left outlet with no modification immediately

The number will be immediately sent out the leftmost outlet without modification. However, the low priority queue state will be set to "on".

### `float`

Send the number out the left outlet with no modification immediately

The number will be immediately sent out the leftmost outlet without modification. However, the low priority queue state will be set to "on".

### `list`

Send the list out the left outlet with no modification immediately

The list will be immediately sent out the leftmost outlet without modification. However, the low priority queue state will be set to "on".

### `anything`

Send the message out the left outlet with no modification immediately

Any message will be immediately sent out the leftmost outlet without modification. However, the low priority queue state will be set to "on".

## Jitter Messages

### `getattributes`

## See Also

- [jit.qball](jit.qball.md)
