# jit.cycle

**Module:** jit · **Category:** Jitter Utilities

> Cycle messages through outputs

Route messages, unchanged, through the object's outlets sequentially. Lists remain intact, unlike the Max `cycle` object. The `jit.cycle` object takes a single integer argument, which sets the number of outlets.

**Tags:** Jitter, Jitter Utilities

## Inlets

- **0**: anything in

## Outlets

- **0**: jit.cycle outlet 1
- **1**: dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send a message to the next outlet

Any `bang` message sent to the `jit.cycle` object is sent out the next outlet in sequence.

### `int`

Send a message to the next outlet

Any int sent to the `jit.cycle` object is sent out the next outlet in sequence.

### `float`

Send a message to the next outlet

Any float sent to the `jit.cycle` object is sent out the next outlet in sequence.

### `list`

Send a message to the next outlet

Any list sent to the `jit.cycle` object is sent out the next outlet in sequence.

### `anything`

Send a message to the next outlet

Any message sent to the `jit.cycle` object is sent out the next outlet in sequence.

### `reset`

Reset the outlet index

Causes the `index` to jump to either the `lo` or `hi` value, depending on the current cycle mode setting (`mode`).

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### index `(int, get/set)`

*Current Outlet Index*

The current outlet

### hi `(int, get/set)`

*Outlet High Limit*

Outlet high limit

Outlet high limit (default = rightmost outlet) Outlets with indices higher than the value of the `hi` attribute are ignored during routing. Outlet indices begin numbering at 0.

### mode `(int, get/set)`

*Cycle Mode*

Cycle mode

Cycle mode (default = 0 (left to right)) 0 = left to right (from `lo` to `hi`) 1 = right to left (from `hi` to `lo`) 2 = pendulum mode, starting from `lo`, passing sequentially to `hi`, and then back to `lo`

Values:
- `Left to Right` — TEXT_HERE
- `Right to Left` — TEXT_HERE
- `Pendulum` — TEXT_HERE

### lo `(int, get/set)`

*Outlet Low Limit*

Outlet low limit

Outlet low limit (default = 0 (leftmost outlet)) Outlets with indices lower than the value of the `lo` attribute are ignored during routing. Outlet indices begin numbering at 0.

## See Also

- [cycle](cycle.md)
- [jit.reverse](jit.reverse.md)
- [router](router.md)
