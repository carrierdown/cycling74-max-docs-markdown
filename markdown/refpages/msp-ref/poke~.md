# poke~

**Module:** msp · **Category:** MSP Sampling

> Write sample values to a buffer by index

`poke~` allows you to write samples into a `buffer~` at sample locations specified by a signal.

**Tags:** MSP, MSP Sampling

## Inlets

- **0** (signal, float): Sample Value to Write
- **1** (signal, float): Sample Index
- **2** (signal, float): Channel
  The right inlet of `poke~` accepts a signal primarily so that an object such as `index~` can be connected to it. The right outlet of `index~` produces a channel number value usable by `poke~`. This connection guarantees that `index~` will produce output before `poke~` consumes it. This technique is known as *order forcing*.

## Outlets

- **0** (signal): Channel

## Arguments

### buffer-object-name `symbol`

TEXT_HERE

Obligatory. Names the `buffer~` where `poke~` will write its incoming samples.

### channel-number `int` *(optional)*

TEXT_HERE

Sets the channel number of a multichannel `buffer~` where the samples will be written. The default channel is 1.

## Messages

### `int value/sample-index`

In left inlet: Converted to float.

In left inlet: Converted to float. In middle inlet: Sets the sample index for writing subsequent sample values coming in the left inlet. If there is a signal connected to this inlet, a float is ignored.

### `float value/sample-index/channel-number`

Like the `peek~` object, `poke~` can write float values into a `buffer~`.

Like the `peek~` object, `poke~` can write float values into a `buffer~`. Note, however, that the left two inlets are reversed on the `poke~` object compared to the `peek~` object. In left inlet: Sets the value to be written into the `buffer~` at the specified sample index. If the sample index is not `-1`, the value is written. In middle inlet: Converted to `int`. In right inlet: Converted to `int`.

### `list value, sample-index, and channel-number`

In left inlet: A list of two or more values will write the first value at the sample index specified by the second value.

In left inlet: A list of two or more values will write the first value at the sample index specified by the second value. If a third value is present, it specifies the audio channel within the `buffer~` for writing the sample value.

### `(mouse)`

Double-clicking on `poke~` opens an editing window where you can view the contents of its associated `buffer~` object.

### `set buffer-object-name`

The word `set`, followed by the name of a `buffer~`, changes the `buffer~` where `poke~` will write its incoming samples.

### `signal`

In left inlet: Signal values you want to write into a `buffer~`.

In left inlet: Signal values you want to write into a `buffer~`. In middle inlet: The sample index where values from the signal in the left inlet will be written. If the signal coming into the middle inlet has a value of -1, no samples are written.

## See Also

- [buffer~](buffer~.md)
- [buffir~](buffir~.md)
- [peek~](peek~.md)
