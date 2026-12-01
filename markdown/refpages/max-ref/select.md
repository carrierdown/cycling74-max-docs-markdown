# select

**Module:** max · **Category:** Control

> Output bangs based on input matching

Selectively outputs a `bang` in response to any input which matches its arguments and will output non-matching messages out its right-most outlet.

**Tags:** Max, Control

## Inlets

- **0**: Number to be Tested
- **1**: Set Number to Match

## Outlets

- **0**: bang if Input Matches 0
- **1**: Input if Input Doesn't Match

## Arguments

### selectors `anything` *(optional)*

Outlet selectors

The arguments can be a mix of ints, floats, or symbols. The number of arguments determines the number of outlets in addition to the rightmost outlet. If there is no argument, there is only one other outlet, which is assigned the integer number `0`.

### inlet `int`

Alternate input initialization

If there is a single int argument (or if there are no arguments) a second inlet is created on the right. Numbers received in that inlet are stored in place of the argument. If there is more than one argument, or if the only argument is not an `int`, the right inlet is not created.

## Messages

### `bang`

Output a bang on match

Performs the same function as `anything`. The `bang` message matches a 'bang' symbol in the arguments.

### `int input`

Output a bang on match

Performs the same function as `anything`. Note: If an int is listed multiple times as an argument, a `bang` message will be sent out the leftmost outlet only.

### `float input`

Output a bang on match

Performs the same function as `anything`. Note: If a float is listed multiple times as an argument, a `bang` message will be sent out the leftmost outlet only.

### `list input`

Output a bang on match

Performs the same function as `anything`.

### `anything input`

Output a bang on match

All input will be selectively output either as a `bang` from one of its corresponding outlets if the first element in the list matches the object argument(s) or as it is out the object's right-most outlet.

### `in1 value`

Replace single argument

In right inlet: Replaces the value of the argument. The right inlet exists only if there is a single int argument.

### `symbol input`

Output a bang on match

Performs the same function as `anything`.

## Attributes

### fuzzy `(atom, get/set)`

*Fuzzy floating-point comparison epsilon*

Fuzzy floating-point comparison epsilon

When `matchfloat` is set to 1, the `fuzzy` attribute allows for fuzzy floating-point comparison. This can be useful when sending a float to `select` via a `dial` object, or other similar objects, where a long floating point number is sent. For example, if the number 0.49999999 is sent to `select` with an argument of 0.5, turning `matchfloat` on and setting `fuzzy` to 0.01 will cause the two floats to register as a match.

Default: `0.`

### matchfloat `(int, get/set)`

*Match Float Values*

Match Float Values

When `matchfloat` is set to 1, the `select` object performs float comparison. In this mode, the `fuzzy` attribute can be used to match floats within a specified distance of the given float `selector`. When `matchfloat` is set to 0, floats are ignored. The old `exact` attribute is now an alias of `matchfloat`.

Default: `0`

## See Also

- [if](if.md)
- [match](match.md)
- [route](route.md)
- [==](==.md)
