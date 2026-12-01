# defer

**Module:** max · **Category:** Timing

> Defer execution of a message

Defers the output of all messages sent through it to the lower priority main thread. This is most applicable when using Overdrive mode.

**Tags:** Max, Timing

## Inlets

- **0**: Message To Be Deferred

## Outlets

- **0**: The Deferred Message

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Defer a message

Same as `anything`.

### `int input`

Defer a message

Same as `anything`.

### `float input`

Defer a message

Same as `anything`.

### `list input`

Defer a message

Same as `anything`.

### `anything input`

Defer a message

Reduces the priority of the message received. This allows other messages (which may be more time-critical) to execute first.

## See Also

- [deferlow](deferlow.md)
- [qlim](qlim.md)
- [uzi](uzi.md)
