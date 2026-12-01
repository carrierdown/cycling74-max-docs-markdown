# abl.dsp.velvetnoise~

> A velvet noise generator

A noise generator useful for noise convolution. Velvet noise is an impulse train where impulses are randomly positive and negative. The spacing between the impulses is derived from the number of samples that defines a temporal slice in which only one impulse exists. The impulse can be located anywhere within its slice. One characteristic of this impulse train is that even with a relatively low density, it has a fairly even spectrum.

**Tags:** utility

## Inlets

- **0**:

## Outlets

- **0** (signal): output

## Arguments

### spacing `number` *(optional)*

Impulse spacing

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

### spacing `(float, get/set)`

*Spacing*

Spacing

Sets the average spacing between impulses. [5, 100000]
