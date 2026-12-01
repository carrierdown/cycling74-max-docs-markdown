# zl.nth

**Module:** Max · **Category:** Lists

> Extract item from list

Extract an item from an incoming list, based on the index specified (starting at 1).

**Tags:** TEXT_HERE

## Inlets

- **0** (anything): list from which to extract nth element
- **1** (int): position in list to extract

## Outlets

- **0** (anything): nth element of list
- **1** (list): source list with nth element removed

## Arguments

### initial-index `int` *(optional)*

Initial index

Sets the initial index of item to extract. The index starts at 1.

### index-sub `list` *(optional)*

Initial index and item to substitute

Sets the index to extract (starting at 1) and replacement value to output in a list output from right outlet.

## Messages

### `bang`

Repeat previous output

TEXT_HERE

### `int ARG_NAME_0`

Depends on inlet

In right inlet: Sets index to extract (starting at 1).

### `float ARG_NAME_0`

TEXT_HERE

### `list ARG_NAME_0`

Depends on inlet

In left inlet: List to extract item from. In right inlet: Index to extract (starting at 1) and replacement value to output in list from right outlet.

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
- [zl.queue](zl.queue.md)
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
