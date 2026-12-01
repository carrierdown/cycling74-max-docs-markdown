# route

**Module:** max · **Category:** Control

> Select outlet based on input matching

Tries to match a message's first argument to the `route` object's own arguments. The rightmost outlet passes any message that matched no other choice, so you may gang `route` objects to get more choices

**Tags:** Max, Control

## Inlets

- **0**: Number or list to be Routed
- **1**: Number or list to be Routed

## Outlets

- **0**: Outputs if Input Matches 0
- **1**: Input if Input Doesn't Match

## Arguments

### selectors `anything` *(optional)*

Outlet selectors

Arguments can be a mix of ints, floats, or symbols. The number of arguments determines the number of outlets, in addition to the rightmost outlet. Each argument assigns a name or a number to an outlet. If there is no argument, there is one other outlet, which is assigned the number `0`.

## Messages

### `bang`

Route output based on a match

Performs the same function as `anything`.

### `int input`

Route output based on a match

Performs the same function as `anything`.

### `float input`

Route output based on a match

Performs the same function as `anything`.

### `list input`

Route output based on a match

Performs the same function as `anything`.

### `anything input`

Route output based on a match

If the first item of the message is the same as one of the arguments of `route`, the rest of the message is sent out the outlet that corresponds to that argument. If the first item does not match any of the arguments, the entire message is passed out the rightmost outlet.

## See Also

- [bucket](bucket.md)
- [forward](forward.md)
- [gate](gate.md)
- [join](join.md)
- [pack](pack.md)
- [receive](receive.md)
- [routepass](routepass.md)
- [select](select.md)
- [send](send.md)
- [sprintf](sprintf.md)
- [zl](zl.md)
