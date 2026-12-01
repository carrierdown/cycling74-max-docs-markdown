# vexpr

**Module:** max · **Category:** Math

> Evaluate a math expression for a list

Performs mathematical calculations using C language-style mathematical operations. Operates on inputs that are lists rather than collections of single values.

Like its companion `expr` object, the `vexpr` object evaluates expressions that use the "variables" $i1-$i9 (the first to ninth inlets, taken as integers), $f1-$f9 (the inlets as floats) and $s1-$s9 (the inlets as symbols), and/or constants of the same types. The `vexpr` object also has a scalar mode of operation that lets you use the object's inlet value as a single-item list for evaluation with all items in an input list.

**Tags:** Max, Math

## Inlets

- **0**: Evaluate Expression, int $i1, float $f1, table $s1

## Outlets

- **0**: Expression Result

## Arguments

### expression `list`

Mathematical expression

The argument to the `vexpr` object is a mathematical expression composed of numbers, arithmetic operators such as `+` or `*`, comparisons such as `<` or `>`, C functions such as `min ()` or `pow ()`, names of `table` objects, and changeable arguments (`$i`, `$f`, and `$s`) for ints, floats, and symbols received in the inlets.

### constant `number`

A numeric constant

Numbers can be used as constants in the mathematical expression.

### format `symbol`

The data format for an inlets

Changeable arguments that specify data formats associated with an inlet are described using a combination of a data type (`$i` or `$f`) and an inlet number (example: `$i2`). The argument will be replaced by numbers or symbols received in the specified inlet.

### table `symbol`

An accessible table

Changeable arguments that specify accessing data from a table are described using the argument `$s` and an inlet number which is replaced by the name of a `table` to be accessed. The argument should be immediately followed by a number in brackets specifying an address in the `**table**`. (Examples: `$s2[7]` or `$s3[$i1]`.)

### (other) `symbol`

An arithmetic operator

The `vexpr` object understands the following arithmetic operators: `+`, `-`, `*`, `/`, %. Other operators are `~` (one's complement), `^` (bitwise exclusive or), `&`, `&&`, `|`, `||`, and `!` (not). Many C language math functions can be understood by `vexpr`. A function must be followed immediately by parentheses containing any arguments necessary to the function. If the function requires a comma between arguments, the comma must be preceded by a backslash (`\`) so that Max will not be confused by it. For example: `(pow ($i1\,2) + $f2)`. C language functions understood by `vexpr` are: abs, min, max, sin, cos, tan, asin, acos, atan, atan2, sinh, cosh, tanh, int (convert to integer), float (convert to float), pow, sqrt, fact (factorial), exp (power of e to x), log10 (log), ln or log (natural log), and random. Additional functions can be added by means of external code resources placed in Max's startup folder.

## Messages

### `bang`

Repeat the most recent evaluation

Evaluates the expression and sends out the results, using the most recently received lists of numbers / symbols.

### `int number`

Evaluate the expression, cause output

An int or float received in any inlet is treated as a single-item `list`.

### `float number`

Evaluate the expression, cause output

An int or float received in any inlet is treated as a single-item `list`.

### `list values`

Evaluate the expression, cause output

The items of each list are used individually, in order from left to right, to replace the changeable argument in a series of evaluations of the expression. When a list is received in the left inlet, the expression is first evaluated using the first item of each list, then using the second item of each list, etc. The series of results of these evaluations is then sent out as a list.

### `anything values`

Evaluate the expression, cause output

The items of each list are used individually, in order from left to right, to replace the changeable argument in a series of evaluations of the expression. When a list is received in the left inlet, the expression is first evaluated using the first item of each list, then using the second item of each list, etc. The series of results of these evaluations is then sent out as a list.

## Attributes

### maxsize `(int, get/set)`

*Maximum List Length*

Maximum list length

Set the maximum list length for all modes of operation for the `vexpr` object. The default list length is 256, and the maximum list length limit is 32,767.

### scalarmode `(int, get/set)`

*Scalar Mode*

Scalar mode enable

The word `scalarmode`, followed by a non-zero number, sets the scalar mode of operation. In scalar mode, sending a list of length 1 (i.e., a single value) will cause that value to be applied to each element of the other list. The message `scalarmode 0` disables scalar mode.

## See Also

- [expr](expr.md)
- [round](round.md)
