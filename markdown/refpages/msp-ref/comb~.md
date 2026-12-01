# comb~

**Module:** msp · **Category:** MSP Filters

> Apply a comb filter effect

Use the `comb~` object to apply the classic comb filtering effect to an audio input. The `comb~` object mixes the current input sample with earlier input and/or output samples, according to the formula: yn = axn + bxn-(DR/1000) + cyn-(DR/1000) where R is the sampling rate and D is a delay time in milliseconds.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Delay in ms
- **2** (signal/float): (signal/float) Gain Coefficient
- **3** (signal/float): (signal/float) Feedforward Coefficient
- **4** (signal/float): (signal/float) Feedback Coefficient

## Outlets

- **0** (signal): (signal) Filter Output

## Arguments

### max-delay `float` *(optional)*

Maximum delay time

The maximum delay time. Defaults to 10 ms if not specified.

### initial-delay `float` *(optional)*

Initial delay time

### gain-coefficient `float` *(optional)*

Gain coefficient

### feedforward-coefficient `float` *(optional)*

The feedforward coefficient

### feedback-coefficient `float` *(optional)*

The feedback coefficient

## Messages

### `float filter-parameters`

Function depends on inlet

2nd inlet: delay time in milliseconds 3rd inlet: gain coefficient 4th inlet: feedforward coefficient Right inlet: feedback coefficient

### `clear`

Reset filter state to zero internal feedback

TEXT_HERE

### `signal`

Function depends on inlet

Left inlet: signal to be filtered 2nd inlet: delay time in milliseconds 3rd inlet: gain coefficient 4th inlet: feedforward coefficient Right inlet: feedback coefficient

## See Also

- [allpass~](allpass~.md)
- [delay~](delay~.md)
- [reson~](reson~.md)
- [teeth~](teeth~.md)
