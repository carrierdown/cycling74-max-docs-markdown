# rand~

**Module:** msp · **Category:** MSP Functions

> Band-limited random signal

Use the `rand~` object to generate a signal consisting of random values between -1 and 1 generated at a frequency specified by its input. It interpolates linearly between these values.

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal/float): (signal/float) Frequency

## Outlets

- **0** (signal): (signal) The Noise Path

## Arguments

### initial-frequency `number` *(optional)*

Initial frequency

Sets the initial frequency. The default value is 0. If a signal is connected to the inlet, the argument is ignored.

## Messages

### `int input`

Random number generation frequency

The frequency at which a new random number between -1 and 1 is generated. `rand~` interpolates linearly between random values chosen at the specified rate. If there is a signal connected to the inlet, the `int` is ignored.

### `float input`

Random number generation frequency

The frequency at which a new random number between -1 and 1 is generated. `rand~` interpolates linearly between random values chosen at the specified rate. If there is a signal connected to the inlet, the `float` is ignored.

### `signal`

Random number generation frequency

The frequency at which a new random number between -1 and 1 is generated. `rand~` interpolates linearly between random values chosen at the specified rate.

## See Also

- [line~](line~.md)
- [noise~](noise~.md)
- [pink~](pink~.md)
