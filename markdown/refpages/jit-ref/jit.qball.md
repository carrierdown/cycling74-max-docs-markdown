# jit.qball

**Module:** jit · **Category:** Jitter Utilities

> Convert messages at scheduler time to low priority

The `jit.qball` object places all messages received at scheduler time in the low priority queue, even if overdrive is turned off.

This is useful for event synchronization and/or graceful data rate reduction (e.g. drop video frames, or drawing commands in the event that they may not be rendered as fast as requested).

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

Place a bang in the low priority queue.

Any bang received at scheduler time will be placed in the low priority queue. When the low priority queue services this message, it will be sent out the left outlet. If the message received is being sent from the low priority queue it is immediately sent out the leftmost outlet. If `mode`= `usurp`, and the low priority queue has not yet serviced the last received message, it will be replaced by the most recently received message. If `mode`= `defer`, then the most recently received message will be placed in the low priority queue without affecting previously received messages.

### `int`

Place any number in the low priority queue.

Any number received at scheduler time will be placed in the low priority queue. When the low priority queue services this message, it will be sent out the left outlet. If the number received is being sent from the low priority queue it is immediately sent out the leftmost outlet. If `mode`= `usurp`, and the low priority queue has not yet serviced the last received message, it will be replaced by the most recently received message. If `mode`= `defer`, then the most recently received message will be placed in the low priority queue without affecting previously received messages.

### `float`

Place any number in the low priority queue.

Any number received at scheduler time will be placed in the low priority queue. When the low priority queue services this message, it will be sent out the left outlet. If the message received is being sent from the low priority queue it is immediately sent out the leftmost outlet. If `mode`= `usurp`, and the low priority queue has not yet serviced the last received message, it will be replaced by the most recently received message. If `mode`= `defer`, then the most recently received message will be placed in the low priority queue without affecting previously received messages.

### `list`

Place any list in the low priority queue.

Any list received at scheduler time will be placed in the low priority queue. When the low priority queue services this message, it will be sent out the left outlet. If the message received is being sent from the low priority queue it is immediately sent out the leftmost outlet. If `mode`= `usurp`, and the low priority queue has not yet serviced the last received message, it will be replaced by the most recently received message. If `mode`= `defer`, then the most recently received message will be placed in the low priority queue without affecting previously received messages.

### `anything`

Place any message in the low priority queue.

Any message received at scheduler time will be placed in the low priority queue. When the low priority queue services this message, it will be sent out the left outlet. If the message received is being sent from the low priority queue it is immediately sent out the leftmost outlet. If `mode`= `usurp`, and the low priority queue has not yet serviced the last received message, it will be replaced by the most recently received message. If `mode`= `defer`, then the most recently received message will be placed in the low priority queue without affecting previously received messages.

### `defer`

For internal use only

For internal use only.

### `usurp`

For internal use only

For internal use only.

## Jitter Messages

### `getattributes`

## Attributes

### mode `(symbol, get/set)`

*Mode*

Message handling mode

The means of handling multiple messages prior to being serviced by the low priority queue (default = usurp) `usurp`= multiple messages replace one another; `defer`= multiple messages accumulate;

## See Also

- [jit.qfaker](jit.qfaker.md)
