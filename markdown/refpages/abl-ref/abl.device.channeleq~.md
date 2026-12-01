# abl.device.channeleq~

**Category:** filter

> Semi-parametric 3-band channel EQ

Semi-parametric 3-band channel EQ

**Tags:** filter, utility

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): lowgain
  Low Gain
- **3** (signal): midgain
  Mig Gain
- **4** (signal): midfreq
  Mid Frequency
- **5** (signal): highgain
  High Gain

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### lowgain `number` *(optional)*

Low gain

### midgain `number` *(optional)*

Mid gain

### midfreq `number` *(optional)*

Mid frequency

### highgain `number` *(optional)*

High gain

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

### gain `(float, get/set)`

*Gain*

Gain

Sets the overall gain of the EQ in dB. [-12., 12]

### highgain `(float, get/set)`

*High Gain*

High Gain

Sets the gain amplitude of the high-shelf filter in dB. [-15., 15.]

### highpass `(int, get/set)`

*Optional Highpass*

Optional Highpass

Enables the optional highpass filter at 80 Hz.

### lowgain `(float, get/set)`

*Low Gain*

Low Gain

Sets the gain amplitude of the low-shelf filter in dB. [-15., 15.]

### midfreq `(float, get/set)`

*Mid Frequency*

Mid Frequency

Sets the frequency of the mid-peak filter in Hz. [120., 75,000.]

### midgain `(float, get/set)`

*Mid Gain*

Mid Gain

Sets the gain amplitude of mid-peak filter in dB. [-12., 12.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.autofilter~](abl.device.autofilter~.md)
- [abl.dsp.meldfilter~](abl.dsp.meldfilter~.md)
