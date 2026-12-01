# phasegroove~

> Control groove~ With phasor~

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
