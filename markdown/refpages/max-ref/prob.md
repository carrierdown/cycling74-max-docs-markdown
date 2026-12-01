# prob

**Module:** max · **Category:** Data

> Create a weighted transition table

Creates a table of weighted numeric transitions. A `bang` message causes the weighting, and a potential transition, to be calculated.

`prob` accepts lists of three numbers in its inlet. The third number represents the weight of the probability of going from states represented by the first two numbers. For example, `1 2 4` would mean that there is a weight of 4 in going from state 1 to state 2. When `prob` receives a `bang`, it makes a random jump from its current state to another state based on its current weighting of transitions. If a transition can be made, the new state is sent out the left outlet. If not, a `bang` is sent out the right outlet. For any particular state, the weights of all possible transition states are summed. Thus if a state could jump to three states that had weights of 3 4 and 1, the first one (3) would occur 37.5% of the time, the second 50% of the time, and the third 12.5%. Note that any state can make a transition to itself with a list of the form (state state weight).

**Tags:** Max, math, Data

## Inlets

- **0**: bang Chooses State, list Assigns Transition

## Outlets

- **0**: State Chosen (int)
- **1**: bang When In Stuck State

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output a weighted random value

Makes a weighted random choice of a number to be sent out, based on the immediately previous output and on the specified likelihoods of subsequent numbers. No output will be produced if no input has been received or if the contents of the `prob` object have been cleared using the `clear` message.

### `int input`

Set the current value

Sets (but does not send out) out the current number value. The subsequent output, in response to a `bang` message, will be determined by the stored matrix of probable transitions from that number.

### `list matrix`

Set probability matrix entry

The numbers make an entry in a probability matrix of transitions from one number to another (known as a first-order Markov chain). The list should consist of three numbers: a current value, a next value, and a probability that current will be followed by next. The first two numbers in the list identify a possible succession of output values: a possibility that the first number will be followed by the second. The third number sets the relative likelihood that the sequence of numbers will occur. Once the first number has been sent out, the next output is determined by the relative likelihood(s) assigned to each possible subsequent number.

### `clear`

Clear all values

Erases the contents of the `prob` object.

### `dump`

Output transitions to the Max Console

Prints out a complete list of the stored transition probabilities (Markov chain) in the Max Console.

### `reset value`

Store reset number

The word `reset`, followed by a number, tells `prob` what number to revert to in the event that it gets "stuck" on a number that has no possible next number.

## Attributes

### embed `(int, get/set)`

*Embed Data in Patcher*

Embed Data in Patcher

When non-zero (on), the contents of `prob` will be saved as part of the patcher which contains it. When zero (off, default) `prob` will forget its contents when the patcher is closed.

Default: `0`

## See Also

- [anal](anal.md)
- [histo](histo.md)
- [mean](mean.md)
