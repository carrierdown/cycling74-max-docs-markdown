# abl.dsp.modalresonator~

> Modal resonator

A physically model resonator using a modal filter bank.

**Tags:** effect

## Inlets

- **0** (signal): Input
- **1** (signal): frequency
- **2** (signal): decay

## Outlets

- **0** (signal): Left Output Channel

## Arguments

### frequency `number` *(optional)*

Frequency

### decay `number` *(optional)*

Decay

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### damping `(float, get/set)`

*Damping*

Damping

Sets the membrane resonator damping amount. [0., 1.]

### decay `(float, get/set)`

*Decay*

Decay

Sets the resonator decay amount. [0., 1.]

### frequency `(float, get/set)`

*Filter Frequency*

Filter Frequency

Sets the resonator frequency. [20., 20480.]

### ratio `(float, get/set)`

*Ratio*

Ratio

Sets the plate resonator ratio amount. [0., 1.]

### resonator_type `(int, get/set)`

*Resonator Type*

Resonator Type

Sets the resonator type.

Values:
- `Plate` — TEXT_HERE
- `Membrane` — TEXT_HERE

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.meldfilter~](abl.dsp.meldfilter~.md)
