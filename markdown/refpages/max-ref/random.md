# random

**Module:** max · **Category:** Math

> Generate a random number

Outputs random numbers within the range between 0 and 1 less than the argument specified.

**Tags:** Max, Math

## Inlets

- **0**: Causes Random Number Output
- **1**: Causes Random Number Output

## Outlets

- **0**: Random Number Output

## Arguments

### range `int/float` *(optional)*

Initial limit

Sets an initial limit to the random output. If an `int`, the output will always be between 0 and one less than this maximum limit. If a `float`, the output will be between 0 and the maximum limit. If there is no argument, the limit is initially set to `1`, which causes `random` to output 0 whenever it receives a `bang`.

### seed `int` *(optional)*

Random generator seed value

A second argument is used to set a "seed" value for the random generator. If no argument is specified, the time value will be used to initialize the seed.

## Messages

### `bang`

Output a random number

In left inlet: Sends out a randomly generated number between 0 and one less than its maximum limit.

### `int maximum`

Set the maximum limit

In right inlet: The number is stored as the maximum limit for the random output. The output will always be between 0 and one less than this maximum limit.

### `float maximum`

Set the maximum limit (floating-point)

In right inlet: The number is stored as the maximum limit for the random output. Additionally `floatoutput` will be enabled and the object will generate floating-point output

### `list minimum maximum`

Set the range

In right inlet: The numbers are used to set the `range` of the object. The `range` can be any two numerical values, including negative values. If the `range` contains a floating-point value, `floatoutput` will be enabled, and the object will generate floating-point output.

### `reset cycle-index?`

Reset cycle counter

With no arguments, the `reset` message resets the cycle counter (used when the `cycle` attribute is enabled) to zero. When an optional int argument is present, it becomes the new value of the cycle counter and "fast-forwards" from the beginning of the cycle so that the next output is at the specified position in the cycle. `reset` is useful immediately after changing the `seed` to ensure the cycle outputs values from the start to finish.

## Attributes

### classic `(int, get/set)`

*Use Bad Old Random Number Generator*

Use Bad Old Random Number Generator

Enable/disable classic mode, which uses the legacy random number generator with very poor statistical properties. Default is 0 (disabled).

Default: `0`

### cycle `(atom_long, get/set)`

*Reset Cycle Length*

Cycle Length

When `cycle` is greater than zero, it determines a count of outputs before `random` will reset its random number generator state to the current `seed`. The result is a repeating pattern whose contents is determined by the `seed` value. When `cycle` is 0, `random` never resets its state.

Default: `0`

### floatoutput `(int, get/set)`

*Generate Floating-Point Values*

Generate Floating-Point Values

Enable/disable float output using the current `range`.

Default: `0`

### range `(atom, size 2, get/set)`

*Range of Generated Values*

Range of Generated Values

The `range` can be any two numerical values, including negative values. If the `range` contains a floating-point value, `floatoutput` will be enabled, and the object will generate floating-point output.

Default: `0 1`

### seed `(atom_long, get/set)`

*Random Seed*

Random Seed

The `seed` attribute sets the state of the random number generator. When `seed` is 0 (the default), `random` uses the time elapsed since system startup as the seed. When `seed` is non-zero, the value is used to initialize ("seed") the random number generator, resulting in the same predictable but statistically random sequence. You can reset the random number generator state by changing `seed` or with the `reset` message.

Default: `0`

## See Also

- [decide](decide.md)
- [drunk](drunk.md)
- [urn](urn.md)
