# mc.swing~

**Category:** Multichannel

> Subdivide a phasor into two unequal phasors (multichannel)

The `swing~` object outputs two phasor signals in the space of one input phasor, with the ability to adjust the "swing" or proportion of the time of the input phasor given to the first of the two output phasors. If the swing is set to 0.5, both the first and second output phasors are equal. But if the swing is set to 0.75, the first phasor lasts for three fourths of the input and the second phasor lasts for one fourth of the time.

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal): Phasor Input
  Drive the `swing~` object with a signal that ramps from 0 to 1.

## Outlets

- **0** (signal): Output
  The output phasor signals that subdivide the input phasor unequally.
- **1** (signal): Step Number
  `swing~` outputs a constant 0 signal when the first step begins and 1 signal when the second step begins.
- **2** (int): Step Number
  `swing~` outputs a 0 when the first step begins and 1 when the second step begins. Note that these outputs are not synchronized with the audio signal.

## Arguments

### swing `float` *(optional)*

Initial Swing Value

The initial proportion of the total time taken up by the first phasor. If no argument is supplied the default is 0.5.

## Messages

### `int ARG_NAME_0`

Swing Proportion

Converted to `float`.

### `float ARG_NAME_0`

Swing Proportion

Sets the swing proportion between 0.15 and 0.85

### `signal`

Phasor Input

Drive the `swing~` object with a signal that ramps from 0 to 1.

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

### swing `(float, get/set)`

*Swing (0.15 - 0.85)*

Swing (0.15 - 0.85)

Sets the swing proportion between 0.15 and 0.85

### syncupdate `(int, get/set)`

*Sync Updates to Resets*

Sync Updates to Resets

If `syncupdate` is enabled, changes to the swing proportion will only take effect when either the input or output resets.

## See Also

- [phasor~](phasor~.md)
- [kink~](kink~.md)
- [line~](line~.md)
- [mc.snowphasor~](mc.snowphasor~.md)
- [subdiv~](subdiv~.md)
