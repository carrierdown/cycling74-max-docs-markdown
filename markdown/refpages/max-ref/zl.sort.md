# zl.sort

**Module:** Max · **Category:** Lists

> Arrange a list in alphanumeric order

zl.sort is used to sort the contents of a list. An argument is used to specify the sorting order. An `int` of -1 sorts the input list in descending order, and any other value sorts the input list in ascending order. This value can also be specified as an input in the right inlet.

**Tags:** TEXT_HERE

## Inlets

- **0** (anything): list to sort
- **1** (int): sort direction

## Outlets

- **0** (anything): sorted list
- **1** (list): reordered indexes list

## Arguments

### order `int` *(optional)*

Sort direction

An `int` of -1 sorts the input list in descending order, and any other value sorts the input list in ascending order.

## Messages

### `bang`

Repeat previous output

TEXT_HERE

### `int ARG_NAME_0`

Sort order

An int in the right inlet sets the sorting order. An `int` of -1 sorts the input list in descending order, and any other value sorts the input list in ascending order.

### `float ARG_NAME_0`

TEXT_HERE

### `list ARG_NAME_0`

List to sort

A list in the left inlet is sorted and output.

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
- [zl.scramble](zl.scramble.md)
- [zl.sect](zl.sect.md)
- [zl.slice](zl.slice.md)
- [zl.stack](zl.stack.md)
- [zl.stream](zl.stream.md)
- [zl.sub](zl.sub.md)
- [zl.sum](zl.sum.md)
- [zl.swap](zl.swap.md)
- [zl.thin](zl.thin.md)
- [zl.union](zl.union.md)
- [zl.unique](zl.unique.md)
