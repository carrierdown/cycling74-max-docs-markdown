# dict.compare

> Compare two dictionaries for equivalence.

Dictionaries are considered equivalent if they contain the identical keys, and if those keys contain identical data.

**Tags:** TEXT_HERE

## Inlets

- **0**: dictionary to compare with dictionary at right inlet
- **1**: dictionary to compare with dictionary at left inlet

## Outlets

- **0**: 1 if equivalent, 0 if different

## Messages

### `bang`

Output comparison result

Repeat the comparison and output a `1` if the dictionaries are equivalent, or a `0` if not.

### `dictionary name`

Send a dictionary for comparison

In the left inlet, compare to any dictionary previously sent to the right inlet and output the comparison result from the outlet. In the right inlet, set the dictionary for future comparison (without output).

## Attributes

### unordered `(int, get/set)`

*Ignore Order Of Arrays*

Ignore Order Of Arrays

When enabled, only the contents of arrays will be tested for equivalence, and the order of those contents will be ignored. When disabled (default), both order and contents will be taken into account.

Default: `0`

## See Also

- [dict.deserialize](dict.deserialize.md)
- [dict.group](dict.group.md)
- [dict.iter](dict.iter.md)
- [dict.join](dict.join.md)
- [dict.pack](dict.pack.md)
- [dict.print](dict.print.md)
- [dict.route](dict.route.md)
- [dict.serialize](dict.serialize.md)
- [dict.slice](dict.slice.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
