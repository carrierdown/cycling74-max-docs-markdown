# mc.train~

**Module:** msp · **Category:** MSP Synthesis, Multichannel

> Pulse train generator (multichannel)

`train~` generates a pulse signal whose period is specifiable in terms of milliseconds (see `<~` for a method of making a pulse wave at a specified frequency). It also sends out a `bang` when going from 0 to 1, so it can be used as a metronome with a floating-point interval.

The signal output can be used as a control input for `sah~` as shown in the example below, or at very small intervals, it is audible.

**Tags:** MSP, MSP Synthesis

## Inlets

- **0** (signal/float): (signal/float) Pulse Interval in ms
- **1** (signal/float): (signal/float) Pulse Width from 0 to 1
- **2** (signal/float): (signal/float) Phase from 0 to 1

## Outlets

- **0** (signal): (signal) Pulse Output
- **1** (signal): bang on 0 to 1 Transition

## Arguments

### inter-pulse-interval `number` *(optional)*

Set the inter-pulse interval

Sets the initial value for the inter-pulse interval in milliseconds. The default is 1000 ms. If a signal object is connected to this inlet, the corresponding initial argument value is ignored.

### pulse-width `number` *(optional)*

Set the pulse width

Sets the initial value for the pulse width. The default is 0.5. If a signal object is connected to this inlet, the corresponding initial argument value is ignored.

### phase `number` *(optional)*

Set the pulse phase

Sets the initial value for the pulse phase. The default is 0. If a signal object is connected to this inlet, the corresponding initial argument value is ignored.

## Messages

### `bang`

Reset cycle immediately

Sending a bang to `train~` will reset the cycle to make the "high" part of `train~` start immediately.

### `int parameter-settings`

Function depends on inlet

Numbers can be used instead of signal objects to control period, pulse width, and phase. If a `signal` is also connected to the inlet, `float` and `int` messages are ignored.

### `float parameter-settings`

Function depends on inlet

Numbers can be used instead of signal objects to control period, pulse width, and phase. If a `signal` is also connected to the inlet, `float` and `int` messages are ignored.

### `signal`

Function depends on inlet

In left inlet: Specifies the period (time interval between pulse cycles), in milliseconds, of a pulse train sent out the left outlet. In middle inlet: Controls the pulse width or duty cycle. The signal values represent a fraction of the pulse interval that will be devoted to the "on" part of the pulse (signal value of 1). A value of 0 has the smallest "on" pulse size (usually a single sample), while a value of 1 has the largest (usually the entire interval except a single sample). A value of 0.5 makes a pulse with half the time at 1 and half the time at 0. In right inlet: Sets the phase of the onset of the "on" portion of the pulse. A value of 0 places the "on" portion at the beginning of the interval, while other values (up to 1, which is the same as 0) delay the "on" portion by a fraction of the total inter-pulse interval.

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

### interval `(float, get/set)`

*Interval in Milliseconds*

Interval in Milliseconds

Specifies the period (time interval between pulse cycles), in milliseconds, of a pulse train sent out the left outlet. Signal inputs override this attribute value.

### phase `(float, get/set)`

*Phase Offset (0 - 1)*

Phase Offset (0 - 1)

Sets the phase of the onset of the "on" portion of the pulse. A value of 0 places the "on" portion at the beginning of the interval, while other values (up to 1, which is the same as 0) delay the "on" portion by a fraction of the total inter-pulse interval. Signal inputs override this attribute value.

### resetmode `(int, get/set)`

*Defer Interval Change*

Defer Interval Change

When resetmode is set to 1, `train~` will defer an interval change. If the interval is 2000 and you change it 400, `train~` will wait until it completes the current cycle to change the interval to 400. When resetmode is set to 0 (the default), the interval is changed immediately.

### width `(float, get/set)`

*Pulse Width (0 - 1)*

Pulse Width (0 - 1)

Controls the pulse width or duty cycle. A value of 0 has the smallest "on" pulse size, while a value of 1 has the largest. A value of 0.5 makes a pulse with half the time at 1 and half the time at 0. Signal inputs override this attribute value.

## See Also

- [<~](<~.md)
- [>~](>~.md)
- [clip~](clip~.md)
- [phasor~](phasor~.md)
