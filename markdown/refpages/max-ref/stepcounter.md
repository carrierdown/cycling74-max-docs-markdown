# stepcounter

> Count messages in a sequence

The `stepcounter` object uses messages to advance through a sequence of count values. The output producted by `stepcounter` can be used to generate a sequence of durations from a `metro`.

**Tags:** Max

## Inlets

- **0** (anything): Messages to Count
  Connect a `metro` object or any other source of messages to count to the inlet of `stepcounter`.

## Outlets

- **0**: bang When Current Count Reached
- **1**: bang When Sequence Resets
- **2**: Step Index (0-Relative)
- **3**: Counter Index (0-Relative)

## Messages

### `bang`

Advance counter

When `stepcounter` has a sequence of count values, any message will advance the current count. If the count for the current step is reached, a `bang` will be sent out the left outlet and the new count value will be the next step in the sequence.

### `int ARG_NAME_0`

Advance counter

See the `bang` method

### `float ARG_NAME_0`

Advance counter

See the `bang` method

### `anything ARG_NAME_0`

Advance counter

See the `bang` method

### `reset`

Reset count and step values

The `reset` message will reset the current count and step values to zero.

## Attributes

### seq `(atom, get/set)`

*Counter Sequence*

Counter Sequence

A list of one or more integer values representing a sequence of counter values. For example `2 1 3` will count to 2, then 1, then 3. The current maximum sequence size is 1024.

### startmode `(int, get/set)`

*Output When Starting*

Output When Starting

When `startmode` is set to 1, `stepcounter` outputs `bang` out its left outlet when it receives a message in its inlet after starting or receiving the `reset` message. When `startmode` is 0, `stepcounter` waits until the first count value has been reached before sending a `bang` out its left outlet.

Default: `1`

### syncupdate `(int, get/set)`

*Sync Update*

Sync Update

The `syncupdate` attribute determines how changes in the sequence (via changing the `seq` attribute).

Default: `0`

Values:
- `Off` — Sequence updates immediately
- `After Step` — Sequence updates after the counter advances to the next step
- `After Sequence` — Sequence updates after the current sequence completes

## See Also

- [metro](metro.md)
- [counter](counter.md)
- [stepcounter~](stepcounter~.md)
