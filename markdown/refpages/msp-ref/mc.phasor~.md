# mc.phasor~

**Module:** msp · **Category:** MSP Synthesis, Multichannel

> Generate sawtooth signals (multichannel)

Use the `phasor~` object to generate sawtooth waves suitable for sample-accurate control and timing tasks. For smoother sounding sawtooth generation, use the bandlimited `saw~` object instead. The ramp rate can be set by frequency (Hz), or as an interval using the tempo-relative Max [time format](time_value_syntax) syntax.

**Tags:** MSP, MSP Synthesis

## Inlets

- **0** (signal/float/symbol): Frequency or Time Period
- **1** (float): Phase (float), Trigger Reset (signal)

## Outlets

- **0** (signal): Output (ramp cycle from 0 to 1)
  Note the output rarely reaches 0 or 1 so that the frequency and phase will remain sample-accurate.

## Arguments

### initial-frequency `list` *(optional)*

S Initial frequency

Set the initial frequency in Hz, or as an interval using the tempo-relative Max [time formats](time_value_syntax) syntax.

## Messages

### `bang`

Force frequency to update

When `syncupdate` is set to 1 ***and*** there is no signal input connected to the left inlet, a bang in the left inlet will force the frequency to update immediately (instead of waiting for the phase cycle to end and jump back to 0).

### `int frequency`

Function depends on inlet

In left inlet: Set the frequency of the sawtooth waveform (Hz). If a signal is connected to this inlet, this message is ignored. In right inlet: Set the phase of the waveform (from 0 to 1). Signal output continues from this phase.

### `float frequency`

Function depends on inlet

In left inlet: Set the frequency of the sawtooth waveform (Hz). If a signal is connected to this inlet, this message is ignored. In right inlet: Set the phase of the waveform (from 0 to 1). Signal output continues from this phase.

### `list transport/time-settings`

Set ramp interval in Max [time format](time_value_syntax) syntax.

### `anything transport/time-settings`

Set ramp interval in Max [time format](time_value_syntax) syntax.

### `reset`

Set the phase to the `phaseoffset` value.

The `reset` message immediately sets the phase to the value of the `phaseoffset` attribute.

### `signal`

Function depends on inlet

In left inlet: Set frequency in Hz In right inlet: A signal connected to the right inlet can trigger a phase reset with a non-zero value. When a signal-triggered reset occurs, the phase will be set to the current value of the `phaseoffset` attribute.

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

### frequency `(Time Value, get/set)`

*Frequency*

Ramp rate or interval

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### jitter `(float, get/set)`

*Frequency Jitter*

Frequency Jitter

The `jitter` attributes sets the range of random frequency variation on each phase reset. The frequency deviation above and below will be 1/100th of the value of `jitter` times the frequency. Example: if the current frequency is 440 and `jitter` is 1.0, `phasor~` will generate random frequencies between 439.56 and 440.44 Hz. `jitter` only applies when a signal is not connected to the frequency inlet and the `lock` attribute is disabled.

### limit `(float, get/set)`

*Jitter Limit*

Jitter Limit

The `limit` attribute sets an absolute amount by which the frequency can vary from its set value as a result of a non-zero `jitter` attribute. If `jitter` is reduced, the frequency may be changed gradually to bring it closer to the set value.

### lock `(int, get/set)`

Frequency lock enable

When `lock` is set to 1, the `phasor~` is synchronized to the Max (or Max for Live) transport. When the transport is off, the `phasor~` will output a frequency of zero. For accurate timing, [Scheduler in Audio Interrupt](scheduler) must be enabled. When the `lock` attribute is enabled, frequency can only be set with tempo-relative Max [time formats](time_value_syntax) syntax (for example: ticks, bars.beats.units, or notevalues).

### phaseoffset `(float, get/set)`

*Phase Offset*

Phase Offset

The `phaseoffset` attribute sets the initial phase when audio is turned on as well as the phase assigned when `phasor~` receives the `reset` message. The `phaseoffset` is useful when decorrelating multiple instances within an `mc.phasor~`. If the `phaseoffset` attribute has never been set or the word `phaseoffset` is sent with no arguments, the initial phase will nor be changed when audio processing is started. When you set the phase with a `float` in the right inlet, it is an immediate change but it only happens once. The `phaseoffset` attribute makes it possible to set up repeatable phase relationships between multiple `phasor~` objects or when using `mc.phasor~`.

### syncupdate `(int, get/set)`

*Sync Frequency Update*

Sync Frequency Update

When `syncupdate` is set to 1, the `phasor~` frequency is only set at the end of its cycle, when the phase jumps to 0. In this mode, `phasor~` will not instantly change its slope when it receives a frequency change, but will instead wait until the phase resets. This can prevent typical pitch glitches when reading from a buffer.

### transport `(symbol, get/set)`

*Transport*

Transport

This attribute names a time `transport`. If frequency is specified using a 'relative' unit (for example: ticks, bars.beats.units, or notevalues), then the named `transport` is used to determine the frequency based on tempo, time-signature, and other related information. The default value is the global 'internal' transport.

Default: `internal`

## See Also

- [2d.wave~](2d.wave~.md)
- [cycle~](cycle~.md)
- [kink~](kink~.md)
- [line~](line~.md)
- [saw~](saw~.md)
- [subdiv~](subdiv~.md)
- [swing~](swing~.md)
- [sync~](sync~.md)
- [techno~](techno~.md)
- [transport](transport.md)
- [trapezoid~](trapezoid~.md)
- [triangle~](triangle~.md)
- [updown~](updown~.md)
- [wave~](wave~.md)
