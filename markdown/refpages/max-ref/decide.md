# decide

**Module:** max · **Category:** Math

> Choose randomly between 1 and 0

Outputs random `1` and `0` messages. The output sequence depends on the seed value to determine the sequence of values.

**Tags:** Max

## Inlets

- **0**: Make A Decision
- **1**: Set Seed (0 = Use System Time)

## Outlets

- **0**: Randomly Generated 0 or 1

## Arguments

### seed `int` *(optional)*

Random seed value

Sets a "seed" value to cause a specific (reproducible) sequence of pseudo-random `0` and `1` outputs to occur. If there is no argument, the time elapsed since system startup (an unpredictable value) is used as the seed, ensuring an unpredictable sequence for output.

## Messages

### `bang`

Output `1` or `0`

Causes a randomly chosen output of `1` or `0`.

### `int input`

Output `1` or `0`

In left inlet: Same as `bang`.

### `in1 seed`

Change the seed value

In right inlet: A given "seed" number causes a specific (reproducible) sequence of pseudo-random `0` and `1` outputs to occur. The number `0` uses the time elapsed since system startup (an unpredictable value) as the seed, ensuring an unpredictable sequence of `0` and `1` outputs.

## See Also

- [drunk](drunk.md)
- [random](random.md)
- [toggle](toggle.md)
- [urn](urn.md)
