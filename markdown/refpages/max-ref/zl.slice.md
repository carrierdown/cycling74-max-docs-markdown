# zl.slice

**Module:** Max · **Category:** Lists

> Slice a list in two

zl.slice is used to divide a list into two lists. This mode takes a number argument which specifies the size, in elements, of a list. This value can also be specified as an `int` to the right inlet. A `list` received in the left inlet will be split into two lists - the first list contains the number of items specified by the argument, and is sent out the left outlet. Any remaining list elements are sent out the right outlet of the object. Note: Lists are sent out the right outlet first.

**Tags:** TEXT_HERE

## Inlets

- **0** (anything): list to split into two slices
- **1** (int): size of left slice

## Outlets

- **0** (list): left slice of input list
- **1** (list): right slice of input list

## Arguments

### initial-size `int` *(optional)*

Initial size of slice

Sets the initial size of the slice. Must be a positive number.

## Messages

### `bang`

Repeat previous output

TEXT_HERE

### `int ARG_NAME_0`

Set size of slice

A number in the right inlet sets the size of the left slice.

### `float ARG_NAME_0`

TEXT_HERE

### `list ARG_NAME_0`

List to slice

A list in the left inlet sets the list to slice and causes output.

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
- [zl.sort](zl.sort.md)
- [zl.stack](zl.stack.md)
- [zl.stream](zl.stream.md)
- [zl.sub](zl.sub.md)
- [zl.sum](zl.sum.md)
- [zl.swap](zl.swap.md)
- [zl.thin](zl.thin.md)
- [zl.union](zl.union.md)
- [zl.unique](zl.unique.md)
