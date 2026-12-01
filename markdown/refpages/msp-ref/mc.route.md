# mc.route

**Module:** Max · **Category:** MC

> Direct output of messages based on an index received

The `mc.route` objects works with the non-signal output of objects such as `mc.snapshot~`, `mc.peakamp~`, `poly~` and `mc.poly~` (when non-signal outputs are used). These objects precede non-signal output with a voice index identifying the channel or patcher instance that produced the value. `mc.route` can use this index to direct the value to an outlet.

**Tags:** TEXT_HERE

## Inlets

- **0**: Message to Route
- **1** (int): Voice Index

## Outlets

- **0** (int): Per-Voice Output
  The `mc.route` object's outlet count is specified by its argument. Each outlet produces values and messages associated with a given voice index; the left outlet's values are for voice index 1.
- **1** (int): Output for Voice 2

## Arguments

### Outlets `int` *(optional)*

Number of outlets (default 2)

The argument specifies the number of outlets the `mc.route` object will have. This determines the number of voices it supports. The maximum number of outlets is 128.

## Messages

### `bang`

Output bang

In left inlet: Repeated to the outlet specified by the voice index.

### `int`

Output int

In left inlet: Repeated to the outlet specified by the voice index. In right inlet: Sets the voice index for routing subsequent messages received in the left inlet.

### `float`

Output float

In left inlet: Repeated to the outlet specified by the voice index. In right inlet: Converted to `int`, sets the voice index for routing subsequent messages received in the left inlet.

### `list`

Output list

In left inlet: Repeated to the outlet specified by the voice index.

### `anything`

Output anything

In left inlet: Repeated to the outlet specified by the voice index.

### `voice index`

Sets the voice index

In right inlet: The word `voice`, followed by a number, sets the voice index for routing subsequent messages received in the left inlet.

## See Also

- [mc/mc_events_newobjects](mc/mc_events_newobjects.md)
- [mc/mc_events_newfunctions](mc/mc_events_newfunctions.md)
- [mc.assign](mc.assign.md)
- [mc.target](mc.target.md)
- [mc.makelist](mc.makelist.md)
