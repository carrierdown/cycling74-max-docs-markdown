# mc.range~

**Module:** msp · **Category:** MC

> Generate a multichannel signal with a range of constant values

The `mc.range~` object generates a multichannel signal filled with constant values distributed across a defined range.

**Tags:** MSP, MC

## Inlets

- **0** (multi-channel signal): Define Range

## Outlets

- **0** (multi-channel signal): Range
- **1** (list): Range
- **2** (setvalue): Range

## Arguments

### size `int`

Channel count

Sets the number of channels in the multichannel output.

## Messages

### `bang`

Output current range out right and middle outlets

The `bang` message causes the current range values to be sent as a series of `setvalue` messages out the right outlet. For example, for a range of three values from 0 to 1, `mc.range~` will output `setvalue 1 0`, `setvalue 2 0.5`, and `setvalue 3 1.0`. Following the output from the right outlet, a list of all range values is sent out the middle outlet.

### `signal`

Define Range

If a multichannel signal is connected to the left inlet, the values of the first two channels determine the output range, overriding the values of the `lo` and `hi` attributes.

## Attributes

### chans `(int, get/set)`

*Number of Channels*

Number of Channels

The `chans` attribute sets the channel count of the output multichannel signal, determining the number of channels that will be used to define the range. If `chans` is modified while the audio is on, extra channels are set to zero. After audio is restarted, the output channel count will be set to the value of `chans`.

### exp `(float, get/set)`

*Expoential Scale Factor*

Expoential Scale Factor

Permits exponential scaling of the range; the value is the exponent of a power function applied to the position (between 0 - 1) of each element within the range.

Default: `0.`

### hi `(float, get/set)`

*Range High End*

Range High End

Sets the high value used when calculating channel output values. Actual values relative to the `lo` and `hi` attributes are determined based on the `inclusive` attribute setting.

### inclusive `(int, get/set)`

*Include Range Endpoints*

Include Range Endpoints

Determines how endpoint values are used when calculating values for each output channel.

Values:
- `Neither` — Ignore Endpoints
- `Both` — Use Endpoints
- `Low Only` — Use Low
- `High Only` — Use High

### lo `(float, get/set)`

*Range Low End*

Range Low End

Sets the low value used when calculating channel output values. Actual values relative to the `lo` and `hi` attributes are determined based on the `inclusive` attribute setting.

### reflection `(float, get/set)`

*Reflection Point*

Reflection Point

The `reflection` attribute sets a relative location within the range where the output reaches its high value and then returns to the low value. By default, the value of `reflection` is 1 which has no effect on the output range. If `reflection` is set to a value between 0 and 1, the output reaches the high value somewhere in the middle of the output channel space, returning to the low value for the last channel in the output multichannel signal. As `reflection` moves toward zero, the output begins to resemble an inverted range and when `reflection` is set to 0, the output is completely inverted.

Default: `1.`

## See Also

- [mc/mc_function_generators](mc/mc_function_generators.md)
- [mc.list~](mc.list~.md)
- [mc.evolve~](mc.evolve~.md)
- [mc.gradient~](mc.gradient~.md)
- [multirange](multirange.md)
