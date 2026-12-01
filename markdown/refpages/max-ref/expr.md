# expr

**Module:** max · **Category:** Math

> Evaluate a mathematical expression

Evaluate an expression using a C-like language. Variables and operators are used to create output values.

Use the `expr` object to perform mathematical calculations using C language-style mathematical operations. The object evaluates expressions that use the "variables" $i1-$i9 (the first to ninth inlets, taken as integers), $f1-$f9 (the inlets as floats) and $s1-$s9 (the inlets as symbols), and/or constants of the same types. The operators are +, -, *, /, &, |, &&, ||, !, ~, and ^, and you can also use a set of predefined mathematical and statistical functions. The list of functions in expr are as follows: min, max, int (convert to integer), float (convert to float), pow (power), sqrt (square root), exp (power of e to x), log10 (log), ln (natural log), log (nat. log), sin, cos, tan, asin (arcsin), acos, atan, atan2, sinh, cosh, tanh, fact (factorial), random, noise, round, floor, ceil, size (size of a table), sum (sum of table contents), Sum (sum with boundaries), avg (of table contents), Avg (avg with boundaries), store (store into a table).

**Tags:** Max, Math

## Inlets

- **0**: Evaluate Expression, int $i1, float $f1, table $s1

## Outlets

- **0**: Expression Result

## Arguments

### expression `list`

Mathematical expression

The argument to the `expr` object is a mathematical expression composed of numbers, arithmetic operators such as `+` or `*`, comparisons such as `<` or `>`, C functions such as `min ()` or `pow ()`, names of `table` objects, and changeable arguments (`$i`, `$f`, and `$s`) for ints, floats, and symbols received in the inlets.

### constant `number`

A numeric constant

Numbers can be used as constants in the mathematical expression.

### inlet-format `symbol`

Inlet format

Changeable arguments that specify data formats associated with an inlet are described using a combination of a data type (`$i` or `$f`) and an inlet number (example: `$i2`). The argument will be replaced by numbers received in the specified inlet.

### table-info `$s`

Table to access

Changeable arguments that specify accessing data from a table are described using the argument `$s` and an inlet number which is replaced by the name of a `table` to be accessed. The argument should be immediately followed by a number in brackets specifying an address in the `**table**`. (Examples: `$s2[7]` or `$s3[$i1]`.)

### (other) `symbol`

Arithmetic operator

The `expr` object understands the following arithmetic operators: `+`, `-`, `*`, `/`, %. Other operators are `~` (one's complement), `^` (bitwise exclusive or), `&`, `&&`, `|`, `||`, and `!` (not).

Many C language math functions can be understood by `expr`. A function must be followed immediately by parentheses containing any arguments necessary to the function. If the function requires a comma between arguments, the comma must be preceded by a backslash (`\`) so that Max will not be confused by it. For example: `pow ($i1\,2)`. C language functions understood by `expr` are: abs, min, max, sin, cos, tan, asin, acos, atan, atan2, sinh, cosh, tanh, int (convert to integer), float (convert to float), pow, sqrt, fact (factorial), exp (power of e to x), log10 (log), ln or log (natural log), and random. Additional functions can be added by means of external code resources placed in Max's startup folder.

## Messages

### `bang`

Evaluate with most recent values

In left inlet: Evaluates the expression using the values currently stored.

### `int input`

Replace an argument and evaluate

The number received in each inlet will be stored in place of the `$i` or `$f` argument associated with it. (Example: The number in the second inlet from the left will be stored in place of the `$i2` and `$f2` arguments, wherever they appear.)

### `float input`

Replace an argument and evaluate

The number in each inlet will be stored in place of the `$f` or `$i` argument associated with it. The number will be truncated by a `$i` argument.

### `ft1 input`

Replace an argument and evaluate

See the `float` listing.

### `ft2 input`

Replace an argument and evaluate

See the `float` listing.

### `ft3 input`

Replace an argument and evaluate

See the `float` listing.

### `ft4 input`

Replace an argument and evaluate

See the `float` listing.

### `ft5 input`

Replace an argument and evaluate

See the `float` listing.

### `ft6 input`

Replace an argument and evaluate

See the `float` listing.

### `ft7 input`

Replace an argument and evaluate

See the `float` listing.

### `ft8 input`

Replace an argument and evaluate

See the `float` listing.

### `ft9 input`

Replace an argument and evaluate

See the `float` listing.

### `in1 input`

Replace an argument and evaluate

See the `int` listing.

### `in2 input`

Replace an argument and evaluate

See the `int` listing.

### `in3 input`

Replace an argument and evaluate

See the `int` listing.

### `in4 input`

Replace an argument and evaluate

See the `int` listing.

### `in5 input`

Replace an argument and evaluate

See the `int` listing.

### `in6 input`

Replace an argument and evaluate

See the `int` listing.

### `in7 input`

Replace an argument and evaluate

See the `int` listing.

### `in8 input`

Replace an argument and evaluate

See the `int` listing.

### `in9 input`

Replace an argument and evaluate

See the `int` listing.

### `set input`

"Unpack" a list and distribute it elements without evaluation

If the word `set` precedes the items of a list received in the left inlet, the list of numbers are treated as if each had come in a different inlet, replacing the stored value with the new value. However, the expression is not evaluated and nothing is sent out the outlet. If there are fewer numbers in the message than there are inlets, the stored value in each remaining inlet stays unchanged.

### `sm1 table`

See the `symbol` listing

See the `symbol` listing.

### `sm2 table`

See the `symbol` listing

See the `symbol` listing.

### `sm3 table`

See the `symbol` listing

See the `symbol` listing.

### `sm4 table`

See the `symbol` listing

See the `symbol` listing.

### `sm5 table`

See the `symbol` listing

See the `symbol` listing.

### `sm6 table`

See the `symbol` listing

See the `symbol` listing.

### `sm7 table`

See the `symbol` listing

See the `symbol` listing.

### `sm8 table`

See the `symbol` listing

See the `symbol` listing.

### `sm9 table`

See the `symbol` listing

See the `symbol` listing.

### `symbol table`

Access values stored in a table

The word `symbol`, followed by the name of a `table`, will be stored in place of the `$s` argument associated with that inlet, for accessing values stored in the `table` object.

### `list input`

"Unpack" a list, distribute elements, and evaluate

The items of a list received in the left inlet are treated as if each had come in a different inlet, and the expression is evaluated. If the list contains fewer items than there are inlets, the most recently received value in each remaining inlet is used. Any of the above messages in the left inlet will evaluate the expression and send out the result. If a value has never been received for each changeable argument, that value is considered 0 when the expression is evaluated. The number of inlets is determined by how many changeable arguments are typed in. The maximum number of inlets is 9.

## See Also

- [if](if.md)
- [vexpr](vexpr.md)
- [round](round.md)
