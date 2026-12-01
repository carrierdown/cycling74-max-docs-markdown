# quickthresh

**Module:** max · **Category:** Lists, Timing

> Fast chord detection

Combines numbers when they are received close together. `quickthresh` is a faster, low-latency alternative to `thresh` that is optimized for chord detection.

**Tags:** Max, Lists, Timing

## Inlets

- **0**: Numbers to be Gathered Into list
- **1**: First Arrival Threshold (ms.)
- **2**: Fudge Factor Threshold (ms.)
- **3**: Threshold Extension (ms.)

## Outlets

- **0**: List of Gathered Values

## Arguments

### threshold `number` *(optional)*

Base threshold

The base threshold time in milliseconds; all notes received within this time period The default value for the base threshold is 40 ms.

### fudge `number` *(optional)*

Fudge factor

The "fudge" time in milliseconds - if any notes are played within this amount of time at the end of the base thresh time, the threshold is extended. If not provided, the default value is 10 ms.

### extension `number` *(optional)*

Threshold extension

The thresh extension time in milliseconds. This is an additional time frame added to the first argument, if necessary, in order to capture additional notes (due to sloppy playing) into the list. The default value is 20 ms.

## Messages

### `bang`

Reset and cause output

`bang` will reset `quickthresh` and output the notes in its buffer.

### `int input`

Receive value and store

The incoming values which appear within a certain time threshold are stored and output as a list. See the argument descriptions to learn how the time thresholding works.

### `float input`

Receive value and store

In left inlet: The incoming values which appear within a certain time threshold are stored and output as a list. See the arguments' descriptions to learn how the time thresholding works.

### `ft1 threshold`

Set the base threshold time

In second inlet: Sets the millisecond value for the base thresh time. All values received in the left inlet within this time period are collected into a list.

### `ft2 fudge`

Set the fudge factor

In third inlet: Sets the "fudge" time in milliseconds. If there are any incoming values within this amount of time at the end of the base thresh time, the threshold is extended to allow more values to be added to the list.

### `ft3 extension`

Set the threshold extension

In fourth inlet: Sets the threshold extension in milliseconds. This is an extension of the base thresh time, which is used if values arrive in the object's inlet in the "fudge" time zone.

### `in1 threshold`

Set the base threshold time

Sets the millisecond value for the base thresh time. All values received in the left inlet within this time period are collected into a list.

### `in2 fudge`

Set the fudge factor

Sets the "fudge" time in milliseconds. If there are any incoming values within this amount of time at the end of the base thresh time, the threshold is extended to allow more values to be added to the list.

### `in3 extension`

Set the threshold extension

In fourth inlet: Sets the threshold extension in milliseconds. This is an extension of the base thresh time, which is used if values arrive in the object's inlet in the "fudge" time zone.

### `set threshold fudge extension`

Set all threshold values

The word `set`, followed by three millisecond values, can be used to set the three threshold parameter values (base thresh time, "fudge" time and thresh extension).

## See Also

- [bondo](bondo.md)
- [buddy](buddy.md)
- [iter](iter.md)
- [join](join.md)
- [pack](pack.md)
- [thresh](thresh.md)
