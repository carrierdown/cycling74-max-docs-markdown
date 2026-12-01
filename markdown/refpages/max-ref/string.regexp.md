# string.regexp

**Module:** max · **Category:** String

> Use regular expressions to process input

With `string.regexp`, it's possible to use PERL-compatible regular expressions to parse or make substitutions within strings and lists. The first argument is a symbol that sets the regular expression (RE), as does the `re` attribute in the left inlet. Subsequent arguments (or the `substitute` attribute) are treated as a symbol to be used in substitutions. Any other input in the left inlet is converted to a string object and treated as the subject string, which is processed according to the `re` and `substitute` values. The middle outlet reports an array of the instances where the RE matched portions of the subject string. If the RE contains parentheses, they are treated as capture groups, and the center-left outlet puts them into a array upon every match within the subject string. If a 'substitute' string has been set, the leftmost output returns the subject string with necessary substitutions. (n.b. substitute strings may contain capture groups, of the form %n) To retain double quotes on output, they must be escaped by preceeding with a backslash character (\) on input. Un-escaped quotes will never be matched. Within an expression, double quotes must also be escaped to be matched.

**Tags:** Max

## Inlets

- **0**: re, substitute, or text in
- **1**: re (regular expression) in
- **2**: substitute in

## Outlets

- **0**: substitutions
- **1**: capture groups
- **2**: substrings
- **3**: unmatched
- **4**: substring offsets

## Arguments

### expression `symbol` *(optional)*

Regular expression

A regular expression may be used as an argument to set the regular expression (see above for regular expression formatting and metacharacter information).

### substitution `symbol/list` *(optional)*

Substitution string

An optional second argument will set the substitution string.

## Messages

### `bang`

Trigger output

Reprocess previously received string and trigger output.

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

Convert an incoming list to a string, then process as described for the `string` message. In the middle inlet, a symbol/list can be provided as a new `re`. In the right inlet, a symbol/list can be provided as a `substitute`.

### `string ARG_NAME_0`

Process a string using PERL-Compatible Regular Expressions (PCRE)

In the left inlet, a string will be processed as the subject string by the PCRE engine, using any `re` and `substitute` provided.

## Attributes

### re `(symbol, get/set)`

Regular expression

The word `re`, followed by a PERL-compatible regular expression, sets the regular expression rules to be used when parsing or making substitutions within any symbol or list input. If a regular expression contains spaces, it must be enclosed within double quotes when specified using the `re` message or as a typed-in argument to the `string.regexp` object. Regular expressions use the following form and syntax: `[...]` defines a 'class' of characters. any of the characters within it may be matched. several special symbols may also appear within it: `...-...` specifies a range (within ASCII codes) `\\d` specifies a decimal digit (`\\D` specifies a non-decimal digit). Note that double backslashes must be used -- Max erases single backslashes. `\\s` specifies white space (`\\S` specifies non-white space). Note that double backslashes must be used -- Max erases single backslashes. `\\w` specifies an alphanumeric (`\\W` specifies a nonalphanumeric). Note that double backslashes must be used -- Max erases single backslashes. `^...` specifies a complement of `...*` appears zero times `...+` appears at least once `...?` appears once or not at all `(...)` specifies a capture group that may be referred to in a substitution string such as `%n`, where `n` is the position of the parenthesis in left-to-right order.

### substitute `(symbol, get/set)`

Substitution symbol

The word `substitute`, followed by a symbol, passes a symbol to be used in substitutions. If the word `substitute` is not followed by a symbol, the previous substitution symbol is removed. Note: If you need to output a `%` followed by a number in any substitution string, you should use `%%`, so that the `%` is not read as a capture group.

## See Also

- [fromsymbol](fromsymbol.md)
- [key](key.md)
- [keyup](keyup.md)
- [message](message.md)
- [spell](spell.md)
- [tosymbol](tosymbol.md)
