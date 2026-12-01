# array.regexp

**Module:** max · **Category:** Array

> Use regular expressions to process input

With `array.regexp`, it's possible to use PERL-compatible regular expressions (PCRE) to match or make substitutions within arrays.

The first argument is a symbol that sets the regular expression (RE), as does the `re` attribute in the left inlet. Subsequent arguments (or the `substitute` attribute) are treated as array values to be used in substitutions. Any other input in the left inlet is converted to an array object and treated as the subject "string". The subject array is processed according to the `re` and `substitute` values. The middle outlet reports an array of the instances where the RE matched portions of the subject array. If the RE contains parentheses, they are treated as capture groups, and the center-left outlet puts them into a array upon every match within the subject array. If a 'substitute' array has been set, the leftmost output returns the subject array with necessary substitutions. Note that, unlike other objects supporting regular expression in Max, which expect UTF-8 data, `array.regexp` will work with any byte buffer, including binary bufferrs containing 0s. Any incoming list or array is converted to a byte array (with 8-bit values from 0-255). If you intend to work with strings, you'll need to convert them to a list of bytes using `atoi` or similar before using `array.regexp`.

**Tags:** Max

## Inlets

- **0**: re, substitute, or text in
- **1**: re (regular expression) in
- **2**: substitute in

## Outlets

- **0**: substitutions
- **1**: capture groups
- **2**: subarrays
- **3**: unmatched
- **4**: subarray offsets

## Arguments

### expression `symbol` *(optional)*

Regular expression

A regular expression may be used as an argument to set the regular expression (see above for regular expression formatting and metacharacter information).

### substitution `array` *(optional)*

Substitution array

An optional second argument will set the substitution array. As in other regexp objects, substitution arrays may contain capture groups; here they can be in the classic form `%n` (e.g. `%1` for the first capture group), or encoded as bytes (`%`= `37`, `1`= `49`).

## Messages

### `bang`

Trigger output

Reprocess previously received array and trigger output.

### `int value`

Convert an integer to an array.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float value`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message. In the middle inlet, a symbol/list can be provided as a new `re`. In the right inlet, a symbol/list can be provided as a `substitute`.

### `array ARG_NAME_0`

Process an array using PERL-Compatible Regular Expressions (PCRE)

In the left inlet, an array will be processed as the subject array by the PCRE engine, using any `re` and `substitute` provided.

### `dictionary ARG_NAME_0`

TEXT_HERE

### `string ARG_NAME_0`

TEXT_HERE

## Attributes

### re `(symbol, get/set)`

Regular expression

[The PCRE reference](https://pcre.org/original/doc/html/pcrepattern.html) is the best place to learn more about how regular expressions in Max are built, but here is a quick summary of the basics: The word `re`, followed by a PERL-compatible regular expression, sets the regular expression rules to be used when parsing or making substitutions within any symbol or list input. If a regular expression contains spaces, it must be enclosed within double quotes when specified using the `re` message or as a typed-in argument to the `array.regexp` object. Regular expressions use the following form and syntax: `[...]` defines a 'class' of characters. any of the characters within it may be matched. several special symbols may also appear within it: `...-...` specifies a range (within ASCII codes) `\\d` specifies a decimal digit (`\\D` specifies a non-decimal digit). Note that double backslashes must be used -- Max erases single backslashes. `\\s` specifies white space (`\\S` specifies non-white space). Note that double backslashes must be used -- Max erases single backslashes. `\\w` specifies an alphanumeric (`\\W` specifies a nonalphanumeric). Note that double backslashes must be used -- Max erases single backslashes. `^...` specifies a complement of `...*` appears zero times `...+` appears at least once `...?` appears once or not at all `(...)` specifies a capture group that may be referred to in a substitution array such as `%n`, where `n` is the position of the parenthesis in left-to-right order.

### substitute `(atom, get/set)`

Substitution array

The word `substitute`, followed by a list of integer values between 0 and 255, specifies an array to be used in substitutions. If the word `substitute` is not followed by any values, the previous substitution symbol is removed. The word `<none>` can also specify that no substitution should occur. The word `emptyarray` indicates that substitution should occur, but that the matched values should be deleted from the final output array. Note: If you need to output a `%` followed by a number in any substitution array, you should use `%%` (encoded: `37 37`), so that the `%` is not interpreted as a capture group.

## See Also

- [fromsymbol](fromsymbol.md)
- [key](key.md)
- [keyup](keyup.md)
- [message](message.md)
- [regexp](regexp.md)
- [spell](spell.md)
- [tosymbol](tosymbol.md)
- [array](array.md)
- [string.regexp](string.regexp.md)
