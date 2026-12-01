# zl.scramble

**Module:** Max · **Category:** Lists

> Scramble a list

zl.scramble accepts a list in either inlet. A list in the left inlet will cause the object to immediately output a scrambled version of the input-list (a list containing the same elements as the input-list but in a randomized order). A list in the right inlet will set the input-list without causing output (a subsequent `bang` received in the left inlet will cause a randomized version of the right-input list to be sent out the object's left outlet). On receiving a bang or list in the left inlet, a list of the reordered indexes will be sent out the objects' right outlet.

**Tags:** TEXT_HERE

## Inlets

- **0** (anything): items to scramble
- **1** (anything): set items to scramble

## Outlets

- **0** (anything): scrambled items
- **1** (list): reordered indexes list

## Arguments

### initial-list `list` *(optional)*

Initial list

## Messages

### `bang`

Scramble and output list

A bang input to the left inlet will scramble the stored list and output it.

### `int ARG_NAME_0`

TEXT_HERE

### `float ARG_NAME_0`

TEXT_HERE

### `list ARG_NAME_0`

Depends on inlet

In left inlet: Store, scramble and output list. In right inlet: Sets items to scramble (does not cause output).

### `anything ARG_NAME_0`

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
- [zl.queue](zl.queue.md)
- [zl.reg](zl.reg.md)
- [zl.rev](zl.rev.md)
- [zl.rot](zl.rot.md)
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
