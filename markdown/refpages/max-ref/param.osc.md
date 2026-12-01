# param.osc

> Control and report info about parameters using OSC.

Controls and reports info about parameters using OpenSoundControl (OSC).

**Tags:** Max, OSC, Parameters

## Inlets

- **0**: OSC in

## Outlets

- **0**:
  OSC out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Generate OSC output

Then bang message will cause param.osc to output OSC according to the outputmode.

### `anything ARG_NAME_0`

OSC-like Max messages

param.osc accepts normal Max messages that represent OSC, for example: /param/live.gain~ -18.

### `FullPacket ARG_NAME_0 ARG_NAME_1`

OSC packet

An OSC packet containing messages to be dispatched to parameters in the patch.

### `allparams`

Output the values of all parameters in a patch as an OSC bundle

Generate an OSC bundle containing the values of every parameter in a patch.

### `info ARG_NAME_0`

Extended info about all parameters in a patch as an OSC bundle

Generate an OSC bundle containing comprehensive info about every parameter in the patch, for example the long name, short name, minimum, maximum, etc.

### `osc_packet ARG_NAME_0`

TEXT_HERE

### `param ARG_NAME_0`

Output the value(s) of the most recently changed parameter as an OSC bundle

Generate an OSC bundle containing the value of the most recently changed parameter.

### `set ARG_NAME_0`

Dispatch OSC to parameters without triggering output.

Dispatches OSC to parameters without triggering output from param.osc or UDP if enabled.

## Attributes

### auto `(int, get/set)`

*Auto*

Auto

Automatically report changes to the parameters of a patch.

### outputformat `(symbol, get/set)`

*Output Format*

Output Format

TEXT_HERE

Values:
- `osc_packet` — TEXT_HERE
- `fullpacket` — TEXT_HERE

### outputmode `(symbol, get/set)`

*Output Mode*

Output Mode

The type of output to produce in response to changes if `auto` is set to 1. This attribute also controls the behavior of `bang`.

Values:
- `param` — The most recently updated parameter only
- `allparams` — The values of all parameters
- `info` — Comprehensive info about all parameters.

## See Also

- [osc.codebox](osc.codebox.md)
