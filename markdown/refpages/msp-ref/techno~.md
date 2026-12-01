# techno~

**Module:** msp · **Category:** MSP Functions

> Signal-driven step sequencer

`techno~` is a signal-based step-sequencer that facilitates sample-accurate timing of events.

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal/message): (signal/message) phasor/note messages

## Outlets

- **0** (signal): (signal) frequency
- **1** (signal): (signal) amplitude envelope
- **2** (signal): (signal) step position

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `amplitude sequencer-step amplitude-value`

Set the amplitude for a step's note

The word `amplitude`, followed by a number that specifies the sequencer step and a float that specifies an amplitude value, sets the amplitude (as an absolute factor) of a step's output note. The amplitude is specified as an absolute factor of that step's note -- an amplitude of 1.0 will result in the amplitude output signal having a value of 1.0 at the very beginning of the step.

### `attack sequencer-step attack-curve-exponent`

Set the attack curve

The word `attack`, followed by a number that specifies the sequencer step and a float that specifies the exponent of a curve, sets the curve used to calculate the amplitude trajectory from 0.0 at the beginning of the previous step to the amplitude value at the beginning of the current step. The values used to specify the exponents of the curve are the same as those used for the `curve` message.

### `curve sequencer-step curve-exponent`

Set the pitch trajectory curve

The word `curve`, followed by a number that specifies the sequencer step and a float that specifies the exponent of a curve, sets the curve used to calculate the trajectory of pitch from the previous step. A value of 1.0 represents a linear slide from the previous step; a value of 0.5 represents a square root function; a value of 2.0 represents a second-order parabolic slide; etc. The `curve` message lets you set and experiment with different varieties of portamento.

### `decay sequencer-step decay-trajectory-exponent`

Set the decay curve

The word `decay`, followed by a number that specifies the sequencer step and a float that specifies the exponent of a curve, sets the curve used to calculate the decay trajectory from the amplitude value at the beginning of this previous step to 0.0 at the beginning of the next step. The values used to specify the exponents of the curve are the same as those used for the `curve` message.

### `length number-of-steps`

Set the number of steps in the sequence

The word `length`, followed by a number, sets the number of notes in the sequence. The default is 1.

### `pitch sequencer-step frequency`

Set the pitch for a step's note

The word `pitch`, followed by a number that specifies the sequencer step and a float that specifies a pitch as a Hertz frequency, sets the pitch of that step's note.

### `pos sequencer-step start-position (step-size-coefficient)`

Set the sequencer step position

The word `pos`, followed by an integer that specifies the sequencer step and a float that specifies a start position, positions the step to the specified position. A step may not be placed before the previous step or after the next step. For instance, a uniformly-spaced four step sequence will have its steps in positions 0.0, 0.25, 0.5 and 0.75, so a `pos` message for the third step (index 2) can only specify positions between 0.25 and 0.75.

### `repeatpos step-width`

Enable repeat settings of non-uniform step sizes

The word `repeatpos`, followed by one or more floats, allows repeating settings of non-uniform sequencer step sizes. The number of floats following the lengths message represents one less than the size of the repeating segment of steps - this segment size can be any even divisor of the total number of steps in the sequence. So for instance with an eight-step sequence the length of the segment can be 2, 4, or 8 steps. The floating point arguments, which must be strictly increasing and in the range between 0 and 1, set the relative width of each step. For instance, one can set uniform divisions for a sequence with an even number of steps with any of the following messages: repeatpos 0.5 repeatpos 0.25 0.5 0.75 repeatpos 0.125 0.25 0.375 0.5 0.625 0.75 0.875 The message `repeatpos 0.66` affects a repeating segment two steps long, giving the first step 66% of the time and the second step 34%. (This is like classic "swing" on a drum machine.)

### `signal`

Identify step position in a sequence

A signal is used as an input to the `techno~` object to specify the step position in a sequence. The signal is in the range 0 - 1.0 and indicates a phase value, expressed as a fraction of the number of total steps in the sequence (set using the `length` message). A `phasor~` object is customarily used as input to the `techno~` object. All input signals are clipped to the range 0 - 1.0.

## See Also

- [adsr~](adsr~.md)
- [cycle~](cycle~.md)
- [phasor~](phasor~.md)
- [rate~](rate~.md)
- [rect~](rect~.md)
- [saw~](saw~.md)
- [seq~](seq~.md)
- [svf~](svf~.md)
- [tri~](tri~.md)
