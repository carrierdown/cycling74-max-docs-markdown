# regexp

**Module:** max · **Category:** Math

> Use regular expressions to process input

With `regexp`, it's possible to use PERL-compatible regular expressions (PCRE) to match or make substitutions within symbols and lists.

The argument is a symbol that sets the regular expression (RE), as does the `re` attribute in the left inlet. The `substitute` attribute passes a symbol to be used in substitutions - if no symbol is present, it removes the previous one. Any other symbol or list in the left inlet is treated as the subject string, and is processed according to those parameters. The subject array is processed according to the `re` and `substitute` values. The middle outlet reports an array of the instances where the RE matched portions of the subject array. If the RE contains parentheses, they are treated as capture groups, and the center-left outlet puts them into a array upon every match within the subject array. If a 'substitute' array has been set, the leftmost output returns the subject array with necessary substitutions. The middle outlet reports a list of the instances where the RE matched portions of the subject string. If the RE contains parentheses, they are treated as capture groups, and the center-left outlet puts them into a list upon every match within the subject string. If a 'substitute' string has been set, the leftmost output returns the subject string with necessary substitutions. (n.b. substitute strings may contain capture groups, of the form %n) To retain double quotes on output, they must be escaped by preceeding with a backslash character (\) on input. Un-escaped quotes will never be matched. Within an expression, double quotes must also be escaped to be matched.

**Tags:** Max, Math

## Inlets

- **0**: re, substitute, or text in

## Outlets

- **0**: substitutions
- **1**: capture groups
- **2**: substrings
- **3**: unmatched
- **4**: dumpout

## Arguments

### expression `symbol` *(optional)*

Regular expression

A regular expression may be used as an argument to set the regular expression (see above for regular expression formatting and metacharacter information).

### substitution `symbol` *(optional)*

Substitution string

An optional second argument will set the substitution string.

## Messages

### `int subject-string`

Process with regular expression

Any `int` received in the `regexp` object's inlet is treated as the subject string to be processed according to the regular expression and symbol substitutions provided.

### `float subject-string`

Process with regular expression

Any `float` received in the `regexp` object's inlet is treated as the subject string to be processed according to the regular expression and symbol substitutions provided.

### `list subject-string`

Process with regular expression

Any symbol or list received in the regexp object's inlet (not matching the object's attributes) is treated as the subject string to be processed according to the regular expression and symbol substitutions provided.

### `anything subject-string`

Process with regular expression

Performs the same function as a `list` message.

## Attributes

### binary `(int, get/set)`

*Binary Data Mode*

Binary Data Mode

When `binary` mode is disabled (default), the `regexp` object treats subject and substitution strings as UTF-8 text. When enabled (`1`), the `regexp` object will process lists of values as individual bytes (range 0 -255), rather than as text. This applies to both the subject and the substitution "strings". Any value which is not a value between 0 and 255 will be converted to 0, with the exception of `%n` capture group references in substitution strings. `binary` mode changes the object's output from the default behavior, as follows: substring output begins with `substring N`, where `N` is the count of substrings found in the subject. Following that, N messages containing the matched values will be output, followed by `substring done`. capture group output begins with `capture N`, where `N` is the count of capture group sets in the subject (this should match the substring count). Following that, the message `capture group X` will begin a set of captures, where `X` is 0-based index of the current set. Then, for each capture in the set, a message will be output. Each set will be concluded with `capture group X done`, and the entire output with `capture done`. For complex binary/bytewise matching work, the `array.regexp` object is probably a better choice (it is always in binary mode, and array objects are a better fit for binary output), but for users more comfortable working with Max lists, `binary` mode adds a method of working with bytestreams in the `regexp` object.

### legacyoutputorder `(int, get/set)`

*Legacy Output Order*

Legacy Output Order

Previous to Max 9.1.0, the substrings (center) and capture groups (left-center) outlets erroneously sent output from left to right. This was corrected in Max 9.1.0, but the old behavior remains available, and enabled, for legacy patchers. For new objects, the corrected output order is used.

### re `(symbol, get/set)`

*Regular Expression*

Regular expression

[The PCRE reference](https://pcre.org/original/doc/html/pcrepattern.html) is the best place to learn more about how regular expressions in Max are built, but here is a quick summary of the basics: The word `re`, followed by a PERL-compatible regular expression, sets the regular expression rules to be used when parsing or making substitutions within any symbol or list input. If a regular expression contains spaces, it must be enclosed within double quotes when specified using the `re` message or as a typed-in argument to the regexp object. Regular expressions use the following form and syntax: `[...]` defines a 'class' of characters. any of the characters within it may be matched. several special symbols may also appear within it: `...-...` specifies a range (within ASCII codes) `\\d` specifies a decimal digit (`\\D` specifies a non-decimal digit). Note that double backslashes must be used -- Max erases single backslashes. `\\s` specifies white space (`\\S` specifies non-white space). Note that double backslashes must be used -- Max erases single backslashes. `\\w` specifies an alphanumeric (`\\W` specifies a nonalphanumeric). Note that double backslashes must be used -- Max erases single backslashes. `^...` specifies a complement of `...*` appears zero times `...+` appears at least once `...?` appears once or not at all `(...)` specifies a capture group that may be referred to in a substitution string such as `%n`, where `n` is the position of the parenthesis in left-to-right order.

### substitute `(symbol, get/set)`

*Substitution String*

Substitution symbol

The word `substitute`, followed by a symbol, passes a symbol to be used in substitutions. If the word `substitute` is not followed by a symbol, the previous substitution symbol is removed. Note: If you need to output a `%` followed by a number in any substitution string, you should use `%%`, so that the `%` is not read as a capture group.

### tosymbol `(int, get/set)`

*Output a Symbol*

Output mode

The word `tosymbol`, followed by `0`, `1` or `2`, modified the output behavior of the `regexp` object. When set to `1`, output from the left outlet of the object will be a single symbol. When set to `2`, the substring and capture group output will also be converted to symbols. See below:

Values:
- `Off` — Convert all output to Max atoms
- `Substitution Output` — Convert substituted output to a symbol
- `Everything` — Convert all output to symbols

## See Also

- [fromsymbol](fromsymbol.md)
- [key](key.md)
- [keyup](keyup.md)
- [message](message.md)
- [spell](spell.md)
- [tosymbol](tosymbol.md)
- [array.regexp](array.regexp.md)
- [string.regexp](string.regexp.md)
