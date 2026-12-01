# zl.queue

**Module:** max · **Category:** Lists

> Output elements of a list in the order they are received

Functions as a first-in-first-out (FIFO) stack. Each `bang` outputs the oldest message received and removes it from the list.

**Tags:** TEXT_HERE

## Inlets

- **0** (anything): items to add to queue
- **1** (inactive):

## Outlets

- **0** (anything): FIFO items on bang
- **1** (int): number of items in queue

## Messages

### `bang`

Output oldest item in list

Outputs the oldest item in the list and removes it from the list until the list is empty.

### `int ARG_NAME_0`

TEXT_HERE

### `float ARG_NAME_0`

TEXT_HERE

### `list ARG_NAME_0`

TEXT_HERE

### `anything ARG_NAME_0`

Items to add to queue

TEXT_HERE

### `mode ARG_NAME_0 ARG_NAME_1`

Set zl mode

The word 'mode' followed by one of the following words will set the mode of the object: change, compare, delace, ecils, group, indexmap, iter, join, lace, len, lookup, median, mth, nth, queue, reg, rev, rot, scramble, sect, slice, sort, stack, stream, sub, sum, swap, thin, union, or unique. See the reference for the corresponding mode for more information.

### `zlclear`

Initialize the object

Clears the currently held list.

### `zlreset`

TEXT_HERE

## Attributes

### fuzzy `(atom, get/set)`

*Fuzzy floating-point comparison epsilon*

Fuzzy floating-point comparison epsilon

TEXT_HERE

Default: `0.`

### zlmaxsize `(atom_long, get/set)`

*Maximum List Length*

Maximum List Length

TEXT_HERE

## See Also

- [zl](zl.md)
- [zl.change](zl.change.md)
- [zl.compare](zl.compare.md)
- [zl.delace](zl.delace.md)
- [zl.ecils](zl.ecils.md)
- [zl.filter](zl.filter.md)
- [zl.group](zl.group.md)
- [zl.indexmap](zl.indexmap.md)
- [zl.iter](zl.iter.md)
- [zl.join](zl.join.md)
- [zl.lace](zl.lace.md)
- [zl.len](zl.len.md)
- [zl.lookup](zl.lookup.md)
- [zl.median](zl.median.md)
- [zl.mth](zl.mth.md)
- [zl.nth](zl.nth.md)
- [zl.reg](zl.reg.md)
- [zl.rev](zl.rev.md)
- [zl.rot](zl.rot.md)
- [zl.scramble](zl.scramble.md)
- [zl.sect](zl.sect.md)
- [zl.slice](zl.slice.md)
- [zl.sort](zl.sort.md)
- [zl.stack](zl.stack.md)
- [zl.stream](zl.stream.md)
- [zl.sub](zl.sub.md)
- [zl.sum](zl.sum.md)
- [zl.swap](zl.swap.md)
- [zl.thin](zl.thin.md)
- [zl.union](zl.union.md)
- [zl.unique](zl.unique.md)
