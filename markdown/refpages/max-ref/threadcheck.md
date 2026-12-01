# threadcheck

**Module:** max · **Category:** Timing

> Report the thread of execution for a message

Report the thread of execution for a message

**Tags:** Timing

## Inlets

- **0** (anything): message to check

## Outlets

- **0** (bang): message received on main thread
- **1** (bang): message received on scheduler thread
- **2** (bang): message received on audio thread
- **3** (bang): message received on unknown thread

## Messages

### `bang`

Message to check

### `int ARG_NAME_0`

Message to check

### `float ARG_NAME_0`

Message to check

### `list ARG_NAME_0`

Message to check

### `anything ARG_NAME_0`

Message to check

## See Also

- [defer](defer.md)
- [deferlow](deferlow.md)
- [speedlim](speedlim.md)
- [qlim](qlim.md)
