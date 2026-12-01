# urn

**Module:** max · **Category:** Math

> Generate random numbers without duplicates

Outputs random numbers and keeps track of each number that has been generated. When all numbers up to the maximum (set via an argument or the right inlet) have been output, a `bang` is send out the right outlet.

**Tags:** Max, Math

## Inlets

- **0**: bang Generates Random Number
- **1**: Set Range of Random Numbers

## Outlets

- **0**: Random Number Output
- **1**: bang If All Numbers in Range Chosen

## Arguments

### limit `int` *(optional)*

Random number limit

The number of possible values for the random number generator. If no argument is typed in, there will be only `1` possible number. The maximum limit is 4096.

### seed `int` *(optional)*

Random generator seed

A second argument is used to set a "seed" value for the random generator. If no argument is specified, the time value will be used to initialize the seed.

## Messages

### `bang`

Output random number

In left inlet: Sends out a previously unchosen random number from 0 to one less than the specified maximum limit.

### `int limit`

Set random number limit

In right inlet: Clears the list of already chosen numbers, and specifies the number of possible values for the random number generator. The random numbers will range from 0 to one less than this maximum limit. The maximum limit is 4096.

### `clear`

Clear the list of output numbers

In left inlet: Clears the list of already chosen numbers.

### `in1 limit`

Set random number limit

Clears the list of already chosen numbers, and specifies the number of possible values for the random number generator. The random numbers will range from 0 to one less than this maximum limit. The maximum limit is 4096.

### `seed seed`

Seed the random generator

In left inlet: The word `seed`, followed by a number, provides a "seed" value for the random generator, which causes a specific (reproducible) sequence of pseudo-random numbers to occur. The number `0` uses the time elapsed since system startup (an unpredictable value) as the seed, ensuring an unpredictable sequence of numbers. This unpredictable seed is used by default when the `urn` object is created. However, once all numbers have been chosen, the sequence will repeat. Therefore, in order to achieve a non-repeating sequence of numbers, you will need to send the `urn` object the `seed 0` message each time you send it the `clear` message.

## See Also

- [decide](decide.md)
- [deferlow](deferlow.md)
- [drunk](drunk.md)
- [random](random.md)
