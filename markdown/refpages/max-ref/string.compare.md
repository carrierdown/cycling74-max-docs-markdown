# string.compare

**Module:** max · **Category:** String

> Compare two string objects for equality

When triggered, the object will reveal a '0' if unequal and a '1' if equal.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: 1 if identical, 0 if different

## Arguments

### initial-string `list` *(optional)*

Initial String

Initial string to compare with comparison string.

## Messages

### `bang`

Trigger output

Reprocess previously received string and trigger output.

### `int value`

Convert an integer to a string.

Convert an incoming integer to a string, then process as described for the `string` message.

### `float value`

Convert a floating-point number to a string.

Convert an incoming floating-point number to a string, then process as described for the `string` message.

### `list list-value`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `anything list-value`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `string ARG_NAME_0`

Compare strings

Compare two strings for equality of value and order. In the right inlet, the string is stored and no output is generated. In the left inlet, the string is stored and compared to any array received in the right inlet. In the case that

## Attributes

### casemode `(int, get/set)`

*Compare Case-Insensitively*

Compare Case-Insensitively

Compare the strings and ignore whether elements of strings are different in terms of their case (lowercase or uppercase). When `@casemode` is set to 0, case is sensitive. With `@casemode` set to 1, comparison is case insensitive.

### cmpmode `(int, get/set)`

*Use Lexicographic Comparison*

Use Lexicographic Comparison

Compare the strings using the same method as C's strcmp: the result is either 0 (strings are equivalent), negative (the left string is lexicographically "less" than the right string), or positive (the right string is lexicographically "less" than the left string). The negative/positive values represent the lexicographic distance of the first divergent characters. For instance, the strings `aa` and `ac` in the left and right inlets, respectively, would result in `-2` because `a` is two letters "less" than `c`.

## See Also

- [string](string.md)
- [string.change](string.change.md)
- [dict.compare](dict.compare.md)
- [zl.change](zl.change.md)
