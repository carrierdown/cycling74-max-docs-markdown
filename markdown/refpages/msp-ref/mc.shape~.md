# mc.shape~

**Category:** Multichannel

> Time-scaled Breakpoint Envelope Generator (multichannel)

An envelope for the `shape~` object can be defined using the same format as the `line~` or `zigzag~` objects (and edited graphically by connecting a `function` object). Unlike `line~` the time values of `shape~` are normalized so that the output occurs within signal ramp of a phasor from 0 to 1 (or 1 to 0). This means you can trigger the output sample-accurately and determine the time of the function by using different ramp durations (or `phasor~` frequencies).

**Tags:** MSP

## Inlets

- **0** (signal): Input Phasor, Define Function
  `shape~` starts its output when the input ramp either turns on or resets. To define a new function, connect the second outlet of `function` to the inlet of `shape~`. See the `list` message for information on the breakpoint format used by `shape~`.

## Outlets

- **0** (signal): Time-Scaled Function
  `shape~` outputs a function that is time-scaled to coincide with the duration of its input ramp.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int ARG_NAME_0`

Converted to `float`

TEXT_HERE

### `float initial-value`

Define value at time zero

`float` in the left inlet defines the the initial value of the function. Without a subsequent `list` message, a single `float` does not cause a new function to be defined (or the existing function to be replaced).

### `list breakpoints`

Define breakpoints

`list` message defines the breakpoint function used by `shape~`. There are two options for the format of the list, depending on the setting of the `curvemode` attribute. When `curvemode` is disabled, the format of the list is in `value, time` pairs where the first number is a destination value and the second number is the time in milliseconds it takes to get to that value from the previous value. This format (along with an initial `float` value0) is produced by the second outlet of the `function` object. The millisecond time values are normalized; in other words, they are divided by the total length of the function. Longer times between breakpoints will be longer than shorter times but the exact times will be dependent on the duration of the incoming ramp. When `curvemode` is enabled, the list format starts with the initial `float` followed by triplets of numbers -- `value, time, curvature`-- for each breakpoint. The curvature value ranges from -1 to 1.

### `signal`

Input Phasor

`shape~` starts its output when the input ramp either turns on or resets.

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

### constant `(int, get/set)`

*Constant Time Segments*

Constant Time Segments

Sets the number of initial segments of the envelope that will be played at a constant time based on their millisecond time values independent of the input ramp duration. The default value for `constant` is zero, meaning none of the segments will be played with a constant time -- all segments will be scaled. If `constant` is 1, the first ("attack) segment will have a constant time and the remaining segments will be scaled to occupy the part of the incoming ramp starting when the input value when the constant portion of the output ends. For example, if the first segment is constant and it ends when the input is equal to 0.5, the remaining part of the envelope will be re-normalized to fit into the space between 0.5 and 1. Note that the `constant` attribute only works with ascending ramps and can only designate segments at the beginning of an envelope.

### curvemode `(int, get/set)`

*Curve Mode*

Curve Mode

Sets whether `shape~` plays curved breakpoints and how it interprets incoming lists.

Values:
- `Off` — No curved breakpoints
- `On` — Use curved breakpoints
- `Auto` — Use connected function `mode` setting

### syncupdate `(int, get/set)`

*Sync Breakpoint Update*

Sync Breakpoint Update

When `syncupdate` is enabled, changes to the breakpoint function do not affect the output of `shape~` until the input phasor or ramp resets. When `syncupdate` is disabled, changes happen immediately when `shape~` receives a new list of breakpoints.

Default: `0`

## See Also

- [function](function.md)
- [curve~](curve~.md)
- [line~](line~.md)
- [mc.pattern~](mc.pattern~.md)
- [phasor~](phasor~.md)
- [ramp~](ramp~.md)
- [techno~](techno~.md)
- [zigzag~](zigzag~.md)
