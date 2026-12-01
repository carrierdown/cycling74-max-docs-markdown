# jit.op

**Module:** jit · **Category:** Jitter Compositing, Jitter Math

> Apply binary or unary operators

The `jit.op` object applies either a binary operator to two input matrices, or a unary operator to the left input matrix. A different operator may be specified for each plane, or a scalar may be specified via the `val` attribute as an alternate to using a second matrix.

**Tags:** Jitter, Jitter Compositing, Jitter Math

## Inlets

- **0** (matrix): in
- **1** (matrix): in2

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `int`

Set a `value` to `int`.

Sets a `value` to `int`.

### `float`

Set a `value` to `float.`

Sets a `value` to `float.`

### `list`

Set `value` to `list.`

Sets `value` to `list.`

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### op `(symbol, size 32, get/set)`

*Op*

Operator to use

The operator to be used (default = pass) If one operator is specified, it is applied to all planes. If multiple operators are specified, they are applied on a plane by plane basis. Arithmetic Operators: `pass`= pass left input, no operator `*`= multiplication (also `mult`) `/`= division (also `div`) `+`= addition (also `add`) `-`= subtraction (also `sub`) `+m`= addition modulo (char only) (also `addm`) `-m`= subtraction modulo (char only) (also `subm`) `%`= modulo (also `mod`) `min`= minimum `max`= maximum `abs`= absolute value (unary) `avg`= average `absdiff`= absolute value of difference `fold`= folding/mirrored modulo (float only) `wrap`= wrapping/positive modulo (float only) `!pass`= pass right input, no operator `!/`= right input divided by left input (flipped) `!-`= right input minus left input (flipped) `!%`= right input modulo left input (flipped) `ignore`= leave previous output value Trigonometric Operators: (float32/float64 only, unary except atan2) `sin`= sine `cos`= cosine `tan`= tangent `asin`= arcsine `acos`= arccosine `atan`= arctangent `atan2`= arctangent (binary) `sinh`= hyperbolic sine `cosh`= hyperbolic cosine `tanh`= hyperbolic tangent `asinh`= hyperbolic arcsine `acosh`= hyperbolic arccosine `atanh`= hyperbolic arctangent Bitwise Operators: (long/char only) `&`= bitwise and `|`= bitwise or `^`= bitwise xor `~`= bitwise compliment (unary) `>>`= right shift `<<`= left shift Logical operators `&&`= logical and `||`= logical or `!`= logical not (unary) `>`= greater than `<`= less than `>=`= greater than or equal to `<=`= less than or equal to `==`= equal `!=`= not equal `>p`= greater than (pass) `<p`= less than (pass) `>=p`= greater than or equal to (pass) `<=p`= less than or equal to (pass) `==p`= equal (pass) `!=p` not equal (pass) Exponential/Logarithmic/Other: (float32/float64 only, unary except hypot and pow) `exp`= e to the x `exp2`= 2 to the x `ln`= log base e `log2`= log base 2 `log10`= log base 10 `hypot`= hypotenuse (binary) `pow`= x to the y (binary) `sqrt`= square root `ceil`= integer ceiling `floor`= integer floor `round`= round to nearest integer `trunc`= truncate to integer

Values:
- `*` — TEXT_HERE
- `/` — TEXT_HERE
- `+` — TEXT_HERE
- `sub` — TEXT_HERE
- `!/` — TEXT_HERE
- `!-` — TEXT_HERE
- `+m` — TEXT_HERE
- `-m` — TEXT_HERE
- `%` — TEXT_HERE
- `!%` — TEXT_HERE
- `min` — TEXT_HERE
- `max` — TEXT_HERE
- `avg` — TEXT_HERE
- `abs` — TEXT_HERE
- `absdiff` — TEXT_HERE
- `pass` — TEXT_HERE
- `!pass` — TEXT_HERE
- `fold` — TEXT_HERE
- `wrap` — TEXT_HERE
- `&` — TEXT_HERE
- `|` — TEXT_HERE
- `^` — TEXT_HERE
- `~` — TEXT_HERE
- `>>` — TEXT_HERE
- `<<` — TEXT_HERE
- `&&` — TEXT_HERE
- `||` — TEXT_HERE
- `!` — TEXT_HERE
- `>` — TEXT_HERE
- `<` — TEXT_HERE
- `>=` — TEXT_HERE
- `<=` — TEXT_HERE
- `==` — TEXT_HERE
- `!=` — TEXT_HERE
- `>p` — TEXT_HERE
- `<p` — TEXT_HERE
- `>=p` — TEXT_HERE
- `<=p` — TEXT_HERE
- `==p` — TEXT_HERE
- `!=p` — TEXT_HERE
- `sin` — TEXT_HERE
- `cos` — TEXT_HERE
- `tan` — TEXT_HERE
- `asin` — TEXT_HERE
- `acos` — TEXT_HERE
- `atan` — TEXT_HERE
- `atan2` — TEXT_HERE
- `sinh` — TEXT_HERE
- `cosh` — TEXT_HERE
- `tanh` — TEXT_HERE
- `asinh` — TEXT_HERE
- `acosh` — TEXT_HERE
- `atanh` — TEXT_HERE
- `exp` — TEXT_HERE
- `exp2` — TEXT_HERE
- `ln` — TEXT_HERE
- `log` — TEXT_HERE
- `log2` — TEXT_HERE
- `log10` — TEXT_HERE
- `hypot` — TEXT_HERE
- `pow` — TEXT_HERE
- `sqrt` — TEXT_HERE
- `ceil` — TEXT_HERE
- `floor` — TEXT_HERE
- `round` — TEXT_HERE
- `trunc` — TEXT_HERE

### val `(atom, size 32, get/set)`

Value to use as right hand operand instead of a matrix

The value to use as right hand operand instead of a matrix (default = 0) If one value is specified it applies to all planes. If multiple values are specified they are applied on a plane by plane basis. **IMPORTANT**: If the incoming matrix data has `type` `char`, then integers in the range 0-255 are mapped to the floating point data range 0.-.996 (A value of 1. (char 255) is not really 1. That value is not representable in 8-bit fixed point, since it would be 256. Thus, floating point values greater than 1. become 1.0 - 1/256.0, or 0.996).

## See Also

- [expr](expr.md)
- [jit.expr](jit.expr.md)
- [jit.dimop](jit.dimop.md)
- [jit.planeop](jit.planeop.md)
- [vexpr](vexpr.md)
