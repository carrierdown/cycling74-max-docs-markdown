# mc.teeth~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Comb filter with feedforward and feedback delay control (multichannel)

The `teeth~` object implements a comb filter, in which a slightly delayed version of a signal is added to itself, causing phase cancellations and a spectrum that looks like a comb.

The `teeth~` object is a variation of the `comb~` object and implements a similar filter formula: y[n] = a * x[n] + b * x[n - FFdelay] + c * y[n - FBdelay]

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Feedforward Delay in ms
- **2** (signal/float): (signal/float) Feedback Delay in ms
- **3** (signal/float): (signal/float) Gain Coefficient
- **4** (signal/float): (signal/float) Feedforward Coefficient
- **5** (signal/float): (signal/float) Feedback Coefficient

## Outlets

- **0** (signal): (signal) Filter Output

## Arguments

### maxdelaytime `float` *(optional)*

Set the maximum delay time

Sets the maximum delay time in milliseconds; this will be the upper limit for the feedforward and feedback delay. If no argument is present or it is zero, the default maximum delay time is 10 milliseconds.

### feedforward-delay `float` *(optional)*

Set the feedforward delay amount

Sets the initial value for the feedforward delay, in milliseconds. If a signal is connected to this inlet, the coefficient supplied as an argument for that inlet is ignored. If no argument is present, the delay time defaults to 10 milliseconds.

### feedback-delay `float` *(optional)*

Set the feedback delay amount

Sets the initial value for the feedback delay, in milliseconds. If a signal is connected to this inlet, the coefficient supplied as an argument for that inlet is ignored. If no argument is present, the delay time defaults to 10 milliseconds.

### gain `float` *(optional)*

Set the gain

Sets the initial value for the gain. If a signal is connected to this inlet, the coefficient supplied as an argument for that inlet is ignored. If no argument is present, the value defaults to 0.

### feedforward-gain `float` *(optional)*

Set the feedforward gain

Sets the initial value for the feedforward gain. If a signal is connected to this inlet, the coefficient supplied as an argument for that inlet is ignored. If no argument is present, the value defaults to 0.

### feedback-gain `float` *(optional)*

Set the feedback gain

Sets the initial value for the feedback gain. If a signal is connected to this inlet, the coefficient supplied as an argument for that inlet is ignored. If no argument is present, the value defaults to 0.

## Messages

### `int filter-parameters`

Function depends on inlet

The filter parameters in inlets 2 to 6 may be specified by a `float` instead of a signal. If a signal is also connected to the inlet, the `float` is ignored.

### `float filter-parameters`

Function depends on inlet

The filter parameters in inlets 2 to 6 may be specified by a `float` instead of a signal. If a signal is also connected to the inlet, the `float` is ignored.

### `clear`

Clear the `teeth~` object's memory

Clears the `teeth~` object's memory of previous outputs, resetting them to 0.

### `signal`

Function depends on inlet

In left inlet: Signal to be filtered. The `teeth~` object is a variant of `comb~`-- a comb filter that mixes the current input sample with earlier input and/or output samples to accentuate and attenuate the input signal at regularly spaced frequency intervals. Unlike the `comb~` object, `teeth~` adds feedforward and feedback, which adds to the extremity of the effect. In 2nd inlet: Feedforward - the delay, in milliseconds, before past samples of the input are added to the current input. In 3rd inlet: Feedback - the delay, in milliseconds, before past samples of the output are added to the current input. In 4th inlet: Gain coefficient - for scaling the amount of the input sample to be sent to the output. In 5th inlet: Gain coefficient - for scaling the amount of feedforward to be sent to the output. In right inlet: Gain coefficient - for scaling the amount of feedback to be sent to the output.

### `list feedforward-delay feedback-delay gain feedforward-gain feedback-gain`

Set parameters as a list to the left inlet

The five parameters can be provided as a list in the left inlet. The first number in the list is the feedforward delay, the next number is the feedback delay, the third number is the Gain coefficient for the input sample, the fourth number is the feedforward gain coefficient, and the fifth number is the feedback gain coefficient. If a signal is connected to a given inlet, the coefficient supplied in the list for that inlet is ignored.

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
- [comb~](comb~.md)
- [delay~](delay~.md)
- [reson~](reson~.md)
