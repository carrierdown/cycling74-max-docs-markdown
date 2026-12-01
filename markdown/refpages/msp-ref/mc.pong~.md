# mc.pong~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Variable range signal folding (multichannel)

Use the `pong~` object to clip, fold, or wrap its input within the range of a low value and a high value.

The optional arguments are <mode> <lo val> <hi val>. `mode 0` is fold, `mode 1` is wrap, and `mode 2` is clip. The default mode is fold. The default range is zero to one. If <hi val> is greater than <lo val>, their behavior is swapped. All inlets accept both signals and floats. The `mode` message may be used to switch between fold, wrap, and clip modes. It is useful for performing modulo arithmetic, as well as foldover or wraparound distortion.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal/float): (signal/float) Input
- **1** (signal/float): (signal/float) Lo val
- **2** (signal/float): (signal/float) Hi val

## Outlets

- **0** (signal): (signal) Output

## Arguments

### folding-mode `int` *(optional)*

Set fold, wrap, or clip mode.

An optional argument is used to set the mode of the `pong~`. A 0 sets signal folding (the default), a 1 sets signal wrapping, and a 2 sets signal clipping (see the `mode` message).

### low-value `float` *(optional)*

Low range value

When used with the optional mode argument, the low range value for the `pong~` object can be specified by a float argument. If only one argument is given following the mode argument (e.g., `pong~ 0.1`), it specifies the low range value of the `pong~` object above which folding occurs, and the high range value is set to 1.0 (the default).

### high-value `float` *(optional)*

Hight range value

When used with the optional mode argument, the high range value for the `pong~` object can be specified by a float argument.

## Messages

### `int input`

Function depends on inlet

In left inlet: All incoming signal, int, or float values which exceed the high or low value ranges specified by arguments to the `pong~` object are either folded back into this range, wrapped, or clipped according to the `mode` of the `pong~` object. In center or right inlet: The `pong~` object accepts low and high range values for the range outside of which folding occurs. The center inlet specifies the low value range below which folding occurs, and the right inlet specifies the high range limit. If the current low range value is greater than the high range value, their behavior is swapped.

### `float input`

Function depends on inlet

In left inlet: All incoming signal, int, or float values which exceed the high or low value ranges specified by arguments to the `pong~` object are either folded back into this range, wrapped, or clipped according to the `mode` of the `pong~` object. In center or right inlet: The `pong~` object accepts low and high range values for the range outside of which folding occurs. The center inlet specifies the low value range below which folding occurs, and the right inlet specifies the high range limit. If the current low range value is greater than the high range value, their behavior is swapped.

### `signal`

Function depends on inlet

In left inlet: All incoming signal, int, or float values which exceed the high or low value ranges specified by arguments to the `pong~` object are either folded back into this range, wrapped, or clipped according to the `mode` of the `pong~` object. In center or right inlet: The `pong~` object accepts low and high range values for the range outside of which folding occurs. The center inlet specifies the low value range below which folding occurs, and the right inlet specifies the high range limit. If the current low range value is greater than the high range value, their behavior is swapped.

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

### mode `(symbol, get/set)`

Behaviour of limiting when input exceeds range

Behaviour of limiting when input exceeds range.

Values:
- `fold` — TEXT_HERE
- `wrap` — TEXT_HERE
- `clip` — TEXT_HERE

### range `(float, size 2, get/set)`

The range within which to keep values

The range within which to keep values. Values outside of this range will be subject to a limiting algorithm chosen by the `mode` attribute.

## See Also

- [phasewrap~](phasewrap~.md)
