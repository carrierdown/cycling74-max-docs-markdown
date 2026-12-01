# mc.tapin~

**Module:** msp · **Category:** MC, MSP, MSP System

> Input to a delay line

`mc.tapin~` receives a multichannel in and copies into a delay line. Using `mc.tapout~`, you can read from the delay line at various delay times. You must connect the outlet of an `mc.tapin~` object to the `mc.tapout~` object you want to use with the delay line. Note that this is not a signal connection, since no signal travels between the objects. It is merely a way to indicate that the objects share the same delay memory.

**Tags:** MSP

## Inlets

- **0** (multi-channel signal): Input Written To Delay Line

## Outlets

- **0**: Connect To One Or More mc.tapout~ Objects

## Arguments

### maximum-delay `number` *(optional)*

Maximum delay time

The maximum delay time in milliseconds. This determines the size of the delay line memory. If the sampling rate is increased after the object has been created, `mc.tapin~` will attempt to resize the delay line. If no argument is present, the default maximum delay time is 100 milliseconds.

## Messages

### `int memory-size`

Resize and clear the delay line memory

In left inlet: An `int` resizes the delay line memory with the new maximum delay time specified in milliseconds (this clears the memory of the delay line, which may produce a click in the output).

### `float memory-size`

Resize and clear the delay line memory

In left inlet: A `float` resizes the delay line memory with the new maximum delay time specified in milliseconds (this clears the memory of the delay line, which may produce a click in the output).

### `clear`

Clear the delay line

Clears the memory of the delay line (which may produce a click in the output).

### `freeze behavioral-flag (0 or nonzero)`

Freeze the buffer memory

The word `freeze` followed by a non-zero number will cause `mc.tapin~` to freeze its buffer memory. This means the object will keep echoing out of its output what has already been recorded into its memory at the point of freezing and no further input will be recorded. The word `freeze` followed by a 0 will reset the object to its default state of constantly recording and rerecording any given input into its memory buffer and outputting it after the specified delay time.

### `signal`

Write signal into a delay line

The signal is written into a delay line that can be read by the `mc.tapout~` object.

## See Also

- [delay~](delay~.md)
- [mc.tapout~](mc.tapout~.md)
- [tapin~](tapin~.md)
- [tapout~](tapout~.md)
