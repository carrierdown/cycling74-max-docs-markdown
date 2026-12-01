# mc.>=~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Is greater than or equal to, comparison of two signals (multichannel)

`>=~` outputs a 1 signal when the left input is greater-than or equal-to the right input and a 0 when it is less-than the right input. The right input can be a signal or a float.

**Tags:** MSP, MSP Operators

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

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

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
