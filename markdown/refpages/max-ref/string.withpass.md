# string.withpass

**Module:** max · **Category:** String

> Route a string by a matching substring

Route a string to one of several outputs based on a substring match. Similar to `routepass` but for strings. This object was renamed from `string.passcmp` (which is now an alias to this object), the functionality remains the same.

**Tags:** TEXT_HERE

## Inlets

- **0**: string in

## Outlets

- **0**: string out if there are no matches

## Arguments

### match substrings `list`

substrings to route

Determines the number of outlets. The last outlet will always be for unmatched strings. Substrings are routed in order, so the first substring to match (from left to right) will capture the string for output, even if later substrings would also have matched. Use `match` to determine *where* in the incoming string the provided substrings should match (prefix, suffix, anywhere, etc.).

## Messages

### `bang`

Trigger output

Reprocess previously received values and trigger output.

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

Route a string by its substring

Match the string with each of the substrings supplied as arguments to the object. If a substring matches, output the string from the connected outlet. If no substrings match, output the string from the last (overflow) outlet. Substrings are routed in order, so the first substring to match (from left to right) will capture the string for output, even if later substrings would also have matched. Use `match` to determine *where* in the incoming string the provided substrings should match (prefix, suffix, anywhere, etc.).

## Attributes

### match `(int, get/set)`

*Matching Mode*

Matching Mode

By default `string.withpass` will attempt to match starting at the beginning of the input string. However, some options are available.

Values:
- `Start` — Match the beginning
- `End` — Match the end
- `Contains (Anywhere)` — Match anywhere in the string
- `Contains (Exclusive Start)` — Match anywhere, but not the first character
- `Contains (Exclusive End)` — Match anywhere, but not the last character
- `Contains (Exclusive Start and End)` — Match anywhere, but neither the first nor the last character

## See Also

- [string](string.md)
- [array.routepass](array.routepass.md)
- [routepass](routepass.md)
- [select](select.md)
