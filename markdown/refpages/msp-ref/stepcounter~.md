# stepcounter~

> Count signal jumps in a sequence

The `stepcounter~` object uses signal jumps -- impulses and/or phasor resets -- to advance through a sequence of count values. The signal outputs of `stepcounter~` can be used to generate a sequence of durations from a regular signal input pulse, such as is provided by the `phasor~` object.

**Tags:** MSP

## Inlets

- **0** (signal): Count Impulses or Signal Jumps
  To drive the counter, conncet a signal that will jump in value such as from the `click~` or `phasor~` objects.

## Outlets

- **0** (signal): Impulse When Current Step Count Reached
- **1** (signal): Impulse When Sequence Resets
- **2** (signal): Step Index (0-Relative)
  The signal output is a constant value representing the index of the step of counter values currently being counted.
- **3** (signal): Counter Index (0-Relative)
  The signal output is a constant value representing the current count of impulses or signal jumps.

## Messages

### `reset`

Reset count and step values

The `reset` message will reset the current count and step values to zero.

### `signal`

Signal to be analyzed

To drive the counter, conncet a signal that will jump in value such as from the `click~` or `phasor~` objects.

## Attributes

### direction `(int, get/set)`

*Input Jump Direction*

Input Jump Direction

The `direction` attribute permits customizing how the input signal is analyzed for advancing the count.

Default: `0`

Values:
- `Both` — Advance the count for both positive and negative jumps
- `Up` — Advance the count only for positive jumps
- `Down` — Advance the count only for negative jumps

### seq `(atom, get/set)`

*Counter Sequence*

Counter Sequence

A list of one or more integer values representing a sequence of counter values. For example `2 1 3` will count to 2, then 1, then 3. The current maximum sequence size is 1024.

### startmode `(int, get/set)`

*Output When Starting*

Output When Starting

When `startmode` is set to 1, `stepcounter~` outputs an impulse at the moment the first signal jump is detected in its inlet after starting or receiving the `reset` message. When `startmode` is 0, `stepcounter~` waits until the first count value has been reached.

Default: `1`

### syncupdate `(int, get/set)`

*Sync Update*

Sync Update

The `syncupdate` attribute determines how changes in the sequence (via changing the `seq` attribute) happen when audio is on.

Default: `0`

Values:
- `Off` — Sequence updates immediately
- `After Step` — Sequence updates after the counter advances to the next step
- `After Sequence` — Sequence updates after the current sequence completes

### thresh `(float, get/set)`

*Input Signal Jump Threshold*

Input Signal Jump Threshold

Sets the difference between successive samples that will advance the count. The default is 0.75.

Default: `0.75`

## See Also

- [stepdiv~](stepdiv~.md)
- [stepfun~](stepfun~.md)
- [phasor~](phasor~.md)
- [subdiv~](subdiv~.md)
- [click~](click~.md)
- [stepcounter](stepcounter.md)
