# mc.clip~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Limit signal amplitude (multichannel)

Use the `clip~` to constrain input signals between two specified values.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input to be Clipped
- **1** (signal): Minimum Level
- **2** (signal): Maximum Level

## Outlets

- **0** (signal): (signal) Clipped Output

## Arguments

### minimum `float` *(optional)*

Minimum value for clipping

Initial minimum limit for the range of the output signal. If no argument is supplied, the minimum limit is initially set to `0`. If a signal is connected to the middle inlet, the corresponding argument is ignored.

### maximum `float` *(optional)*

Maximum value for clipping

Initial maximum limit for the range of the output signal. If no argument is supplied, the maximum limit is initially set to `0`. If a signal is connected to the middle inlet, the corresponding argument is ignored.

## Messages

### `int minimum/maximum`

Function depends on inlet

The middle and right inlets can receive a `float` or `int` instead of a signal to set the minimum and/or maximum.

### `float minimum/maximum`

Function depends on inlet

The middle and right inlets can receive a `float` or `int` instead of a signal to set the minimum and/or maximum.

### `signal`

Function depends on inlet

In left inlet: Any signal, which will be restricted within the minimum and maximum limits received in the middle and right inlets. In middle inlet: Minimum limit for the range of the output signal. In right inlet: Maximum limit for the range of the output signal.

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

### mode `(int, get/set)`

*Boundary Mode*

Boundary Mode

When the `mode` attribute is non-zero, `clip~` outputs 0 for values above its maximum or below its minimum to 0. When `mode` is disabled, `clip~` constrains its input between its minimum and maximum.

Values:
- `Clip` — Clip input outside minimum and maxmimum
- `Zero` — Zero input outside minimum and maxmimum

## See Also

- [<~](<~.md)
- [>~](>~.md)
- [trunc~](trunc~.md)
