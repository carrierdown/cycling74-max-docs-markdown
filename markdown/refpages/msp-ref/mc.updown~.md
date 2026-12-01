# mc.updown~

**Module:** MSP · **Category:** msp, Multichannel

> Trapezoidal Function Generator With Constant Attack and Release (multichannel)

The `updown~` object is driven by a ramp from 0 - 1 or 1 - 0. It generates a trapezoidal function where the attack and release times are independent of the speed of the input ramp, unlike `trapezoid~` where start and end times are specified as a proportion of the total input ramp cycle and thus will vary with the speed of the input ramp. Note that the `up` phase of the `updown~` object's output occurs after the reset of a phasor or a zero-to-non-zero transition, whether the input ramp moves up or down. The `down` phase of the output occurs in the time before a reset (or the end of the ramp) is expected to occur.

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal): Phasor Input
  Drive an `updown~` object with a signal that ramps from 0 to 1 or 1 to 0.

## Outlets

- **0** (signal): Trapezoidal Output
  The `updown~` signal ramp that goes from 0 to the value specified by the `level` attribute and back to 0.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

TEXT_HERE

### `signal`

Phasor Input

The `updown~` object produces a trapezoidal output in response to a signal ramp from 0 - 1 or 1 - 0.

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

### down `(float, get/set)`

*Down (Release) Time*

Down (Release) Time

Sets the time of the output ramp descending from the maximum value to 0 in milliseconds

### level `(float, get/set)`

*Level*

Level

Sets the maximum value of the trapezoidal function

Default: `1.`

### reset `(float, get/set)`

*Reset Difference Threshold*

Reset Difference Threshold

TEXT_HERE

Default: `0.5`

### up `(float, get/set)`

*Up (Attack) Time*

Up (Attack) Time

Sets the time of the output ramp ascending from 0 the maximum value in milliseconds

## See Also

- [phasor~](phasor~.md)
- [trapezoid~](trapezoid~.md)
- [kink~](kink~.md)
- [line~](line~.md)
- [subdiv~](subdiv~.md)
- [zigzag~](zigzag~.md)
