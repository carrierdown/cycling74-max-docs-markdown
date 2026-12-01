# mc.adsr~

**Module:** msp · **Category:** MSP Functions, Multichannel

> ADSR envelope generator (multichannel)

The `adsr~` object is an Attack-Decay-Sustain-Release signal controllable by signals. In some situations, a combination of the `function` and `line~` objects may be a useful alternative.

Any non-zero value in the trigger inlet will trigger an envelope with that amplitude. Like an `adsr~` triggered by an input float, a zero value represents "note-off" and will begin the release stage. unlike the event-trigger model, a signal-triggered `adsr~` must receive a zero before it will retrigger. The `adsr~` object uses the Max [time format](time_value_syntax) syntax; envelope times can be specified in either fixed or tempo-relative formats.

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal/float): trigger
- **1** (signal/float): attack
- **2** (signal/float): decay
- **3** (signal/float): sustain
- **4** (signal/float): release

## Outlets

- **0** (signal): ADSR envelope
- **1** (signal): new envelope trigger
- **2** (message): mute outlet
- **3** (message): dump outlet

## Arguments

### attack `float` *(optional)*

Attack

The initial attack time

### decay `float` *(optional)*

Decay

The initial decay time

### sustain `float` *(optional)*

Sustain

The initial sustain level

### release `float` *(optional)*

Release

The initial release time

## Messages

### `int trigger/ADSR-parameters`

Converted to `float`

### `float trigger/ADSR-parameters`

Function depends on inlet

In left inlet: A non-zero number triggers an envelope with the given amplitude. The envelope will sustain until a zero is input to trigger the release stage, or until another non-zero int retriggers the envelope. In second inlet: sets the attack time in milliseconds. In third inlet: sets the decay time in milliseconds. In fourth inlet: sets the envelope's sustain level, as a factor of the amplitude. For example, a value of 2 means the sustain level will be twice the value of the amplitude height. In fifth inlet: sets the envelope's release time, in milliseconds.

### `list attack decay sustain release`

Set attack, decay, sustain, and release

A list of four numbers will set the attack, decay, sustain and release values.

### `anything attack decay sustain release`

Function depends on inlet

In left inlet: Performs the same function as `list`. Any other inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `signal`

Function depends on inlet

In left inlet: A non-zero value triggers an envelope with that value as its amplitude. After the envelope starts, a zero signal value will begin the release phase of the envelope. If `triggermode` is enabled the envelope is completed fully even if the signal is zero. In second inlet: sets the attack time in milliseconds. In third inlet: sets the decay time in milliseconds. In fourth inlet: sets the envelope's sustain level, as a factor of the amplitude. For example, a value of 0.5 means the sustain level will be half of the amplitude. In right inlet: sets the release time in milliseconds.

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

### attack `(Time Value, get/set)`

*Attack Time*

Attack time

Sets the attack of the ADSR-envelope in milliseconds.

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### decay `(Time Value, get/set)`

*Decay Time*

Decay time

Sets the decay of the ADSR-envelope in milliseconds.

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### legato `(int, get/set)`

*Legato Mode*

Legato enable toggle

Given as input, the word `legato`, followed by a 0 or a non-zero number, disables or enables legato mode. If legato mode is enabled, the envelope will not drop to zero in the event of a retrigger while the envelope is active - instead, the envelope ramps to the new amplitude over the attack period.

### maxsustain `(float, get/set)`

*Maximum Sustain*

Maximum sustain time

Given as input, the word `maxsustain`, followed by a float, sets the maximum amount of time that the envelope will remain in the sustain stage. A negative number sets no maximum; the envelope will remain forever in the sustain stage until a note-off is received. To create a simple three-stage sustainless envelope (an ADR), you can use the message maxsustain 0.0.

### release `(Time Value, get/set)`

*Release Time*

Release time

Sets the release of the ADSR-envelope in milliseconds.

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### retrigger `(float, get/set)`

*Retrigger Delay*

Retriggering interval

Given as input, the word `retrigger`, followed by a float, sets the amount of time taken to ramp down to zero in the event of a retrigger while the envelope is active (the default is 5 milliseconds). This ramping prevents clicking.

### sustain `(float, get/set)`

*Sustain Level*

Sustain Level

Sets the sustain of the ADSR-envelope, as a factor of the amplitude. For example, a value of 0.5 means the sustain level will be half of the amplitude height.

### triggermode `(int, get/set)`

*Trigger Mode*

Trigger Mode

The `triggermode` attributes determines whether the envelope waits for a zero to complete the release phase or plays to the end once triggered.

Values:
- `ADSR` — Normal ADSR triggering
- `Play to End` — Play to End

## See Also

- [function](function.md)
- [line~](line~.md)
- [techno~](techno~.md)
- [transport](transport.md)
- [zigzag~](zigzag~.md)
