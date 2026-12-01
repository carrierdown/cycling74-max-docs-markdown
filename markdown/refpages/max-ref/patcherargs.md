# patcherargs

**Module:** max · **Category:** Patching

> Retrieve patcher arguments

Retrieves patcher arguments and parses attribute style arguments. "normal" arguments are sent out the left outlet (first), and attribute style arguments are sent out the right outlet (second).

This object is useful inside abstractions, bpatchers, and subpatchers. If there are arguments present to the `patcherargs` object, they are assumed to be the default arguments in the instance that the parent patcher has no arguments.

**Tags:** Max, Patching

## Inlets

- **0** (bang): (bang) trigger output

## Outlets

- **0** (list): (list) normal arguments
- **1** (list): (list) attribute arguments

## Arguments

### defaults `int, float, symbol`

Default arguments

The `patcherargs` object permits access to more than 10 arguments for patchers which are typed into an object box, but those contained within a `bpatcher` object remain limited to 10 arguments.

## Messages

### `bang`

Output patcher arguments

Sends a list of the parent patcher's arguments out the left outlet. If the parent patcher uses any attribute-style arguments (e.g. if any Jitter objects are used in the patcher), they are sent out the right outlet as a series of lists.

### `(mouse)`

Output patcher arguments

Double-clicking on the object will send the parent patcher's arguments out the left outlet. If the parent patcher uses any attribute-style arguments (e.g. if any Jitter objects are used in the patcher), they are sent out the right outlet as a series of lists.

## See Also

- [bpatcher](bpatcher.md)
- [thispatcher](thispatcher.md)
