# abl.device.drumbuss~

> Analog-style drum processor

Drum-buss is designed to add body and character to a group of drums, while gluing them together in a tight mix.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): Drive
- **3** (signal): Crunch
- **4** (signal): Boom

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### drive `number` *(optional)*

Drive

### crunch `number` *(optional)*

Crunch

### boom `number` *(optional)*

Boom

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

### boom `(float, get/set)`

*Boom*

Boom

Adjusts the amount of low-frequency enhancement. [0., 1.]

### boomfreq `(float, get/set)`

*Boom Frequency*

Boom Frequency

Adjusts the frequency of the low-frequency enhancer. [30., 90.]

### boomsolo `(int, get/set)`

*Solo Boom*

Solo Boom

Auditions the result of the low-frequency enhancer.

### compressor `(int, get/set)`

*Compressor*

Compressor

Enables the compressor.

### crunch `(float, get/set)`

*Crunch*

Crunch

Adds extra distortion to the mid-high frequencies. [0., 1.]

### damping `(float, get/set)`

*Damping Frequency*

Damping Frequency

Sets the damping frequency in Hz for the output signal. [500., 20000.]

### decay `(float, get/set)`

*Boom Decay*

Boom Decay

Adjusts the decay rate of low frequencies. [0., 1.]

### distortion `(long, get/set)`

Distortion

Sets the type of distortion applied to the input signal.

Values:
- `Soft` — Soft
- `Medium` — Medium
- `Hard` — Hard

### drive `(float64, get/set)`

Drive

Sets the drive amount. [0., 1.]

### input `(float64, get/set)`

Input gain

Sets the gain of the input signal (in dB). [-70., 0.]

### mix `(float64, get/set)`

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### output `(float64, get/set)`

Output gain

Sets the amount of gain applied to the processed signal (in dB). [-40., 3.]

### transients `(float64, get/set)`

Transient shaping

Emphasize or de-emphasize the transients of mid-high frequencies. [-1., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.compressor~](abl.device.compressor~.md)
- [abl.device.roar~](abl.device.roar~.md)
- [abl.device.limiter~](abl.device.limiter~.md)
