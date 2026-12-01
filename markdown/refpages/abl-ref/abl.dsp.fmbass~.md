# abl.dsp.fmbass~

> Three operator FM oscillator

A simple 3-operator FM oscillator with two modulators and one carrier. Also known as the 'squelch' oscillator in Live's Meld Instrument, it is ideal for making FM bass sounds.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: index
- **2**: feedback

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### index `number` *(optional)*

FM index

### feedback `number` *(optional)*

Feedback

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

### feedback `(float, get/set)`

*Feedback*

Feedback

Sets the macro controlling both the feedback of modulator 1 and the modulator 1 to 2 amount. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### index `(float, get/set)`

*FM Index*

FM Index

Sets the FM index as a macro. Internally, this is mapped (nonlinearly) from 0.01 to 4.0. [0., 1.]

## See Also

- [abl.dsp.foldfm~](abl.dsp.foldfm~.md)
- [abl.dsp.harmonicfm~](abl.dsp.harmonicfm~.md)
- [abl.dsp.simplefm~](abl.dsp.simplefm~.md)
- [abl.dsp.subosc~](abl.dsp.subosc~.md)
