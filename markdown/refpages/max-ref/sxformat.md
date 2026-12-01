# sxformat

**Module:** max · **Category:** MIDI

> Prepare MIDI system exclusive messages

Accepts, as arguments, a list of numbers which are sent out sequentially. In addition, you may use one or more "expr"-style statements, which start with the word "is", which will be evaluated with the result being sent out. "is" statements need to be separated by slashes.

The format of `sxformat` arguments is similar to statements in a "lib" object script.

**Tags:** Max, MIDI

## Inlets

- **0**: First Argument, Causes Output

## Outlets

- **0**: Formatted String as a Message

## Arguments

### SysEx `list`

MIDI sysex bytes

Obligatory. The arguments are a list of numbers which represent the values of individual bytes of a MIDI system exclusive message. The first number should be `240` (or `240`), the system exclusive status byte and the last number should be `247` (or `247`), the end byte. There can be any number of values for data bytes in between. Arguments for data bytes can also be in the form of a mathematical expression (like the expressions in `expr` and `if` objects) to be evaluated before numbers are sent out the outlet. The expressions can contain changeable arguments in the form `$i`, followed immediately by an inlet number (for example, `$i2`). The changeable arguments are replaced by numbers received in the specified inlet. Expressions used in place of numbers should be preceded by the word `is`, and should be separated from other arguments with a slash (/) on either side of the expression (see example). If the value of an evaluated expression is less than 0, no number is sent out in place of that expression. This allows you to send variable-length system exclusive messages.

## Messages

### `bang`

Output using the most recent input values

In left inlet: Sends out the bytes of the formatted message, using the most recently received numbers.

### `int input`

Replace expression value and cause output

In left inlet: The number replaces any $ `i1` arguments in the object box, and the entire list of arguments is evaluated and sent out the outlet, one-by-one.

### `in1 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in2 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in3 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in4 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in5 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in6 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in7 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in8 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `in9 input`

Replace expression value

In any other inlet besides left: The number is stored in place of the `$i` argument that corresponds to that inlet, until a number is received in the left inlet.

### `list input`

Replace expression values and cause output

In left inlet: The numbers in the list are used to replace the corresponding $i arguments in the object box, then the list of arguments is evaluated and the numbers are sent out one-by-one.

## See Also

- [expr](expr.md)
- [midiout](midiout.md)
- [sysexin](sysexin.md)
