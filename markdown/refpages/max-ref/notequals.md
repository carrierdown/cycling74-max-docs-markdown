# !=

**Module:** max · **Category:** Math

> Compare numbers for not-equal-to condition

Compares two values to see if one value is not equal to a second. Outputs a 1 if the number is not equal to the comparison-number or 0 if it is equal to it.

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left != Right

## Arguments

### initial-comparison-value `int or float` *(optional)*

Comparison value

Sets the initial value, to be compared with a number received in the left inlet. A float argument forces a float comparison.

## Messages

### `bang`

Perform the comparison with the most recent values

In left inlet: Performs the comparison with the numbers currently stored. If there is no argument, `!=` initially holds `0` for comparison.

### `int input`

Compare to the stored value, cause output

In left inlet: The number is compared with the number in the right inlet. If the two numbers are not equal, `!=` outputs `1`. If they are equal `!=` outputs `0`.

### `float input`

Compare to the stored value, cause output

Converted to `int` before comparison, unless `!=` has a float argument.

### `in1 comparison-value`

Set the comparison value

In right inlet: The number is stored, to be compared with a number received in the left inlet.

### `set set-input`

Set the incoming value without output

Sets the number to be compared without causing output (`bang` will output it).

### `list input comparison-value`

Compare two numbers

In left inlet: Compares first and second number, outputs 1 if they are not equal, 0 if they are equal.

## Attributes

### fuzzy `(atom, get/set)`

*Fuzzy floating-point comparison epsilon*

Fuzzy floating-point comparison epsilon

When non-zero, an epsilon value to use for fuzzy floating-point comparison. Note that this isn't an absolute tolerance value, but is scaled to accommodate relative error for very large and very small values. The word `epsilon` can be used to denote the system `FLT_EPSILON` value. When zero (default), standard floating-point comparison is used, which may cause apparently equal numbers to not be detected as such. The `fuzzy` attribute is only available in floating-point mode (when the object is instantiated with a floating-point argument).

Default: `0.`

## See Also

- [select](select.md)
- [split](split.md)
- [<](<.md)
- [<=](<=.md)
- [==](==.md)
- [>](>.md)
- [>=](>=.md)
