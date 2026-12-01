# average~

**Module:** msp · **Category:** MSP Operators, MSP Analysis

> Multi-mode signal average

Use the `average~` to perform `bipolar`, `absolute`, or `rms` averaging on any input signal.

**Tags:** MSP, MSP Analysis, MSP Operators

## Inlets

- **0** (signal): (signal) Input and Messages

## Outlets

- **0** (signal): (signal) Running Mean Average Out

## Arguments

### max-averaging-interval `int` *(optional)*

Maximum averaging interval

Sets the maximum averaging interval in samples. The default value is 100.

### averaging-mode `symbol` *(optional)*

Averaging mode

Sets the averaging mode, as defined in the "Messages" section. The default is `bipolar`.

## Messages

### `int averaging-sample-interval`

Set the averaging sample interval

Sets the interval in samples used for each of the three modes of signal averaging. The default value is `100`.

### `absolute`

Set absolute averaging mode

Sets absolute averaging mode. This mode averages the absolute value of the incoming samples.

### `bipolar`

Set bipolar averaging mode (default)

Sets bipolar averaging mode (default). In bipolar mode, the sample values are averaged.

### `rms`

Set root mean square (RMS) averaging mode

Sets root mean square (RMS) averaging mode. This mode computes the square root of the average of the sample values squared. The RMS mode of the `average~` object is more CPU-intensive than the bipolar and absolute modes.While RMS values are often used to measure signal levels, the absolute mode often works as well as the RMS mode in many level-detection tasks.

### `signal`

The signal to be averaged

The signal to be averaged.

## Attributes

### mode `(symbol, get/set)`

*Averaging Mode*

Set averaging mode

Sets the averaging mode for the input signal.

Values:
- `bipolar` — Average input
- `absolute` — Average the absolute value of input
- `rms` — Root mean square input

## See Also

- [avg~](avg~.md)
- [meter~](meter~.md)
