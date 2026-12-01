# mc.phasegroove~

**Category:** Multichannel

> Control groove~ With phasor~ (multichannel)

The `phasegroove~` object converts ramps between 0 and 1 into a sample-increment signal that you can use to control the `groove~` object. `phasegroove~` must be connected to a `groove~`. Once connected, it knows about the `groove~` object's loop points and the sample it is playing.

**Tags:** MSP

## Inlets

- **0** (signal): Phase Input
  Connect any object that sends a ramp from 0 - 1 or 1 to 0 such as a `phasor~`. Ascanding ramps play the sample forwards; descending ramps play it backwards.

## Outlets

- **0** (signal): Connect to groove~
  The signal outlet produces a signal that increments the `groove~` object's sample position to match the position of the input phase ramp signal.

## Messages

### `signal`

Phase Input

Connect any object that sends a ramp such as a `phasor~` or `ramp~`.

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

### conflict `(int, get/set)`

*Fight With Timestretching*

Fight With Timestretching

Normally, `phasegroove~` uses a different algorithm to control `groove~` when timestretching is enabled. However, by enabling the `conflict` attribute, `phasegroove~` uses the non-timestretching algorithm when timestretching is enabled, resulting in a stuttering effect.

## See Also

- [buffer~](buffer~.md)
- [groove~](groove~.md)
- [mcs.groove~](mcs.groove~.md)
- [phasor~](phasor~.md)
- [ramp~](ramp~.md)
