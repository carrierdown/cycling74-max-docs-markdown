# routepass

**Module:** max · **Category:** Control

> Route a complete incoming message based on input matching

Tries to match a message's first argument to the `route` object's own arguments. Unlike the `route` object, `routepass` does not strip off the matched portion of the message. The rightmost outlet passes any message that matched no other choice, so you may gang `route` objects to get more choices

**Tags:** TEXT_HERE

## Inlets

- **0**: Number or list to be Routed
- **1**: Change Selector for Match 0

## Outlets

- **0**: Outputs if Input Matches 0
- **1**: Output if Input Doesn't Match

## Arguments

### selectors `anything` *(optional)*

Outlet selectors

Arguments can be a mix of ints, floats, or symbols. The number of arguments determines the number of outlets, in addition to the rightmost outlet. Each argument assigns a name or a number to an outlet. If there is no argument, there is one other outlet, which is assigned the number `0`.

## Messages

### `bang`

Route output based on a match

Sending a bang to the object will send a bang out any outlet that uses 'bang' as its argument. If bangs are not specified as arguments, a bant will be passed out the rightmost outlet.

### `int input`

Route output based on a match

If the first integer value in the message is the same as one of the arguments of `routepass`, the entire message is sent out the outlet that corresponds to that argument. If the first integer value does not match any of the arguments, the entire message is passed out the rightmost outlet.

### `float input`

Route output based on a match

If the first floating-point value in the message is the same as one of the arguments of `routepass`, the entire message is sent out the outlet that corresponds to that argument. If the first floating-point value does not match any of the arguments, the entire message is passed out the rightmost outlet.

### `list input`

Route output based on a match

If the first item of the message is the same as one of the arguments of `routepass`, the entire message is sent out the outlet that corresponds to that argument. If the first item does not match any of the arguments, the entire message is passed out the rightmost outlet.

### `anything input`

Route output based on a match

If the first item of the message is the same as one of the arguments of `routepass`, the entire message is sent out the outlet that corresponds to that argument. If the first item does not match any of the arguments, the entire message is passed out the rightmost outlet.

## See Also

- [bucket](bucket.md)
- [forward](forward.md)
- [gate](gate.md)
- [join](join.md)
- [pack](pack.md)
- [receive](receive.md)
- [select](select.md)
- [send](send.md)
- [sprintf](sprintf.md)
- [route](route.md)
- [zl](zl.md)
