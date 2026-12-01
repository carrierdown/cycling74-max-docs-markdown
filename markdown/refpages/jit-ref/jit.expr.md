# jit.expr

**Module:** jit · **Category:** Jitter Math

> Evaluate an expression to fill a matrix

Evaluates expressions to fill an output matrix. The expression can contain any operator available from within `jit.op`, any functor available from within `jit.bfg`, and many jitter MOPs. A variable number of inputs can be specified with an attribute argument setting the `inputs` attribute.

**Note:** The `jit.op` operators `>p` and `<p` are not recognized by the `jit.expr` parser. The expressions `gtp(*x*, *y*)` and `ltp(*x*, *y*)` may be used in their place. Expressions should be specified between double quotes, and different expressions can be evaluated per plane if multiple symbols are used for the `expr` attribute. There are special variables and constants which can be used within expressions listed below. All expressions are evaluated using floating point arithmetic, so they will be more precise, but often slower for computing char data. For optimal speed with char data, it is recommended to use `jit.charmap` where possible (perhaps filled with an evaluated expression).

**Tags:** Jitter, Jitter Math

## Inlets

- **0** (matrix): in
- **1** (matrix): in2

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `int`

Treat data as int cells

Sets all matrix cells corresponding with input to `int`.

### `float`

Treat data as float cells

Sets all matrix cells corresponding with input to `float`.

### `list input`

Treat list as per-plane data

Sets all matrix cells corresponding with input to list, on a per plane basis.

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

### cache `(int, get/set)`

*Cache*

Cache intermediary values

Toggles the cache intermediary values flag. The default is 1 (on). It may be desirable to turn off when using generator operators such as `jit.noise` in the expression, which should not be cached.

### expr `(symbol, size 32, get/set)`

*Expr*

Executable expression

The expression to evaluate. If one expression is specified, it is evaluated for all planes. If multiple expressions are specified, they are evaluated on a plane by plane basis.

### inputs `(int, get/set)`

Input count

Input count (default = 2). Please note, there is no inlet support for this attribute. Changing the input count via an attrui, message, or the inspector will not work. You can only change the input count by typing the attribute into the object box.

### precision `(symbol, get/set)`

*Precision*

Internal precision

Sets the internal precision. The options are: float32 (the default) float64

### verbose `(int, get/set)`

*Verbose*

Verbose printing mode

Toggles the printing of expression information to Max Console.

## See Also

- [expr](expr.md)
- [jit.charmap](jit.charmap.md)
- [jit.op](jit.op.md)
- [jit.bfg](jit.bfg.md)
- [vexpr](vexpr.md)
