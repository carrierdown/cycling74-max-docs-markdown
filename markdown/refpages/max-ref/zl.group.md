# zl.group

**Module:** Max · **Category:** Lists

> Store and output a list

Output a list after the number of items specified by the maximum output length are received.

**Tags:** TEXT_HERE

## Inlets

- **0** (anything): items to collect into a list
- **1** (int): maximum output list length

## Outlets

- **0** (list): collected items as list
- **1** (inactive):

## Arguments

### initial-size `int` *(optional)*

Size of list

Specifies a number of the most recently stored list items to be output.

## Messages

### `bang`

Trigger output

In left inlet: Immediately outputs current list.

### `int ARG_NAME_0`

Depends on inlet

In left inlet: Adds to grouped list In right inlet: Sets group size

### `float ARG_NAME_0`

Depends on inlet

See `int` message.

### `list ARG_NAME_0`

Add elements to group

### `anything input`

Function depends on mode

Allows for the recognition of lists that begin with symbols.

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

Sets the maximum list length for all modes of operation. This is the equivalent to using an argument to the object, but allows the list length to be changed dynamically. The default list length is 256, and the maximum list length limit is 32,767.

## See Also

- [zl](zl.md)
- [zl.change](zl.change.md)
- [zl.compare](zl.compare.md)
- [zl.delace](zl.delace.md)
- [zl.ecils](zl.ecils.md)
- [zl.filter](zl.filter.md)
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
- [zl.sort](zl.sort.md)
- [zl.stack](zl.stack.md)
- [zl.stream](zl.stream.md)
- [zl.sub](zl.sub.md)
- [zl.sum](zl.sum.md)
- [zl.swap](zl.swap.md)
- [zl.thin](zl.thin.md)
- [zl.union](zl.union.md)
- [zl.unique](zl.unique.md)
