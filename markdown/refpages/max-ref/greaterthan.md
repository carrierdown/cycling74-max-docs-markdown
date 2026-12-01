# >

**Module:** max · **Category:** Math

> Compare numbers for greater than condition

Compares two values to see if one value is greater than a second. Outputs a 1 if the number is greater than the comparison-number or 0 if it is less than or equal to it.

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left > Right

## Arguments

### initial-comparison-value `number` *(optional)*

Comparison value

Sets the initial value, to be compared with a number received in the left inlet. A float argument forces a float comparison.

## Messages

### `bang`

Perform the comparison with the most recent values

In left inlet: Performs the comparison with the numbers currently stored. If there is no argument, `>` initially holds `0` for comparison.

### `int input`

Compare to the stored value, cause output

In left inlet: If the number is greater than the number in the right inlet, `>` outputs `1`. Otherwise, `>` outputs `0`.

### `float input`

See the `int` message

Converted to `int` before comparison, unless `>` has a float argument.

### `in1 comparison-value`

Set the comparison value

In right inlet: The number is stored to be compared with a number received in the left inlet.

### `set set-input`

Set the incoming value without output

The word `set` followed by a number will set the input number to the object without causing output.

## See Also

- [!=](!=.md)
- [<](<.md)
- [<=](<=.md)
- [==](==.md)
- [>=](>=.md)
