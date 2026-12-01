# mc.rate~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Time-scale the output of a phasor~ (multichannel)

The `rate~` object accepts an input signal from a `phasor~` and time scales it by a multiplier received as a float in its right inlet. Numbers less than 1 create several ramps per phase cycle. Numbers greater than 1 create fewer ramps. This can be useful for implementing a `phasor~`-synchronized system in MSP.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (float/signal): (float/signal) Rate Multiplier

## Outlets

- **0** (signal): (signal) Time-Scaled Version of the Input

## Arguments

### multiplier `float` *(optional)*

Multiplier value

The multiplier value used to scale the output signal.

### sync-mode-flag `int` *(optional)*

Sync mode

Sets the sync mode (see the `sync` message).

## Messages

### `int phase/multiplier`

Function depends on inlet (`int` converted to `float`).

In left inlet: Sets the phase value for the `rate~` object's signal output. In right inlet: The signal multiplier value used to scale the `phasor~` signal input. Integer values greater than 1 create fewer ramps. This can be useful for synchronizing multiple processes to a single reference `phasor~` object, preserving their ratio relationships.

### `float phase/multiplier`

In left inlet: Sets the phase value for the `rate~` object's signal output

In left inlet: Sets the phase value for the `rate~` object's signal output. In right inlet: The signal multiplier value used to scale the `phasor~` signal input. Float values less than 1.0 create several ramps per phase cycle. Numbers greater than 1.0 create fewer ramps. This can be useful for synchronizing multiple processes to a single reference `phasor~` object, preserving their ratio relationships.

### `goto jump-to-value time-of-action?`

Jump to a specified value

In left inlet: The word `goto`, followed by a float, causes the `rate~` object to jump immediately to the specified value. An optional second argument may be used to specify the time at which to jump to the value (e.g., `goto 1.0.5` will output a value of 1.0 at the halfway point of the `phasor~` object's input signal ramp).

### `oneshot loop-flag (0 or nonzero)`

Enable output of a single ramp cycle

The message `oneshot 1` will turn on "oneshot"-mode whereby `rate~` outputs only one cycle of a ramp. The message `oneshot 0` will turn "oneshot"-mode off whereby `rate~` can cycle through ramps continuously when instructed to do so (i.e. by the `sync cycle` message).

### `reset`

Lock the output to the input on the next reset

In left inlet: The word `reset` will lock the output to the input on its next reset. It is equivalent to the message `goto 0. 0`.

### `signal`

Function depends on inlet

In left inlet: An input signal from a `phasor~` object. In right inlet: The `rate~` object time scales the input signal from a `phasor~` by a multiplier value. The multiplier value can be specified as an argument or received as a float to the `rate~` object's right inlet.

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

### sync `(int, get/set)`

Set the sync mode

Sets the sync mode of the `rate~` object. The sync mode determines whether or not the `rate~`"in" will stay in phase with the input signal, and the method used for synchronization. When the output of the `rate~` object is "in phase," the input and output signals align precisely at the least common multiple of their periods (i.e., they pass through zero and begin a new cycle at precisely the same time). If the signals are in phase, and a new multiplier value is received, the `rate~` object changes the frequency of its output ramp accordingly. However, the change in multiplier values means that the two signals may be out of phase. The `rate~` object handles this situation in one of three different ways, depending on the sync mode

Values:
- `cycle` — Set the cycle mode for sync
- `lock` — Set the lock mode for sync
- `off` — Disable the sync mode

## See Also

- [phasor~](phasor~.md)
- [sync~](sync~.md)
- [techno~](techno~.md)
