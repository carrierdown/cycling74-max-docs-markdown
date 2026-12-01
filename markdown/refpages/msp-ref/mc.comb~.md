# mc.comb~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Apply a comb filter effect (multichannel)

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

## See Also

- [allpass~](allpass~.md)
- [delay~](delay~.md)
- [reson~](reson~.md)
- [teeth~](teeth~.md)
