# >=~

**Module:** msp · **Category:** MSP Operators

> Is greater than or equal to, comparison of two signals

`>=~` outputs a 1 signal when the left input is greater-than or equal-to the right input and a 0 when it is less-than the right input. The right input can be a signal or a float.

**Tags:** MSP

## Inlets

- **0** (signal/float): (signal) This >= Right Inlet
- **1** (signal/float): (signal/float) Left Inlet >= This

## Outlets

- **0** (signal): (signal) Comparison Result (1 or 0)

## Arguments

### initial-comparison-value `number` *(optional)*

Comparison value

Sets an initial comparison value for the signal coming into the left inlet. `1` is sent out if the signal is greater than or equal to the argument; otherwise, `0` is sent out. If a signal is connected to the right inlet, the argument is ignored. If no argument is present, and no signal is connected to the right inlet, the initial value is `0` by default.

## Messages

### `int comparison-value`

Compare value with left input signal

In right inlet: A number to be used for comparison with the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `float comparison-value`

Compare value with left input signal

In right inlet: A number to be used for comparison with the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is compared to a signal coming into the right inlet, or a constant value received in the right inlet. If it is greater-than or equal-to the value in the right inlet, 1 is sent out; otherwise, 0 is sent out. In right inlet: The signal is used for comparison with the signal coming into the left inlet.

## Attributes

### fuzzy `(atom, get/set)`

*Fuzzy floating-point comparison epsilon*

Fuzzy floating-point comparison epsilon

When non-zero, an epsilon value to use for fuzzy floating-point comparison. Note that this isn't an absolute tolerance value, but is scaled to accommodate relative error for very large and very small values. The word `epsilon` can be used to denote the system `FLT_EPSILON` value. When zero (default), standard floating-point comparison is used, which may cause apparently equal numbers to not be detected as such.

Default: `0.`

## See Also

- [<~](<~.md)
- [<=~](<=~.md)
- [>~](>~.md)
- [==~](==~.md)
- [!=~](!=~.md)
- [sah~](sah~.md)
