# abl.dsp.swarm~

> Multi-oscillator swarm

A swarm of oscillators with modulation and frequency spacing.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: motion
- **2**: spacing

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### motion `number` *(optional)*

Motion

### spacing `number` *(optional)*

Spacing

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

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### motion `(float, get/set)`

*Motion*

Motion

Sets the amount of random pitch modulation. [0., 1.]

### shape `(int, get/set)`

*Oscillator Shape*

Oscillator Shape

Sets the oscillator shape

Values:
- `Saw` — TEXT_HERE
- `Sine` — TEXT_HERE
- `Square` — TEXT_HERE
- `Triangle` — TEXT_HERE

### spacing `(float, get/set)`

*Spacing*

Spacing

Sets the spread and inharmonicity of the chord. [0., 1.]

## See Also

- [abl.dsp.basicshapes~](abl.dsp.basicshapes~.md)
- [abl.dsp.dualbasicshapes~](abl.dsp.dualbasicshapes~.md)
