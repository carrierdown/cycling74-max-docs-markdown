# mc.play~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Position-based sample playback (multichannel)

Use the `play~` object as a playback interface for a `buffer~`. that plays back samples based on an offset within the buffer. It is typically used with the `line~` object, but can be used with any signal that generates a changing position value in milliseconds. The `groove~` object provides another option for sample playback. When the `play~` object is created as `mcs.play~` all of its signal outlets are combined into a single multichannel outlet. The behavior of `mcs.play~` is otherwise identical to `play~`.

**Tags:** MSP, MSP Sampling

## Inlets

- **0** (signal): Sample Time to Play in ms

## Outlets

- **0** (signal): (signal) Channel 1 Output
- **1** (signal): bang When playback reaches destination or when playback is stopped with a `0` or `stop` message
  bang When playback reaches destination or when playback is stopped with a `0` or `stop` message.

## Arguments

### buffer-name `symbol`

Buffer object name

The first argument names the `buffer~` object whose sample memory is used by `play~` for playback.

### number-of-output-channels `int` *(optional)*

Number of output channels

Specifies the number of output channels. The default number of channels is one. If the `buffer~` being played has fewer channels than the number of `play~` output channels, the extra channels output a zero signal. If the `buffer~` has more channels, channels are mixed.

## Messages

### `int start/stop-playback`

Start/stop playback of the `buffer~` object

In left inlet: 1 (or non-zero value) begins playback of the currently set `buffer~` object, and 0 stops playback.

### `(mouse)`

Open a file buffer display window

Double-clicking on `buffer~` opens a display window where you can view the contents of the `buffer~`. object that the `play~` object references.

### `pause`

Pause playback

In left inlet: Sending the message `pause` causes the playback to pause at its current playback position. Playback can be restarted with the `resume` message.

### `resume`

Resume paused playback

In left inlet: If playback was paused, playback resumes from the paused point in the audio buffer.

### `set buffer-name`

Set the name of the `buffer~` used for playback

The word `set`, followed by the name of a `buffer~` object, uses that `buffer~` for playback.

### `signal`

Specify the offset from which to play the `buffer~`

In left inlet: The position (in milliseconds) into the sample memory of a `buffer~` object from which to play. If the signal is increasing over time, `play~` will play the sample forward. If it is decreasing, `play~` will play the sample backward. If it remains the same, `play~` outputs the same sample repeatedly, which is equivalent to a DC offset of the sample value. The direction and speed of playback of a `play~` object can be set using integer messages provided to the `play~` object at signal rate. Typically, this is done using a `line~` object. Integer messages come in pairs - an initial integer that specifies the position in the buffer (in milliseconds) at which to start, followed by a second pair of numbers that specify the ending position in the buffer and the time (in milliseconds) over which the playback will occur. These messages are often sent as messages separated by a comma. Here are some examples: `0, 2000 2000`- Starting at the beginning of the buffer, play 2 seconds of audio at normal speed `500, 0 500`- Play the first half second of a buffer backwards at normal speed. `0, 1000 500`- Play the first second of a buffer at double speed (i.e. transpose it up an octave)

### `start start-time end-time? duration?`

Start playback

In left inlet: The word `start`, followed by a start time in milliseconds, moves to the specified position in the current `buffer~` and begins playing. After the start time, an optional end time can be specified, which will set a point for playback to stop. A third optional value can be provided to set the playback duration from the start point to the end point. When used without arguments, start will begin at the beginning of the `buffer~` and play to the end (equivalent to using the integer value 1 to start playback). The start time may be greater than the end time, in order to play a segment of the buffer in reverse.

### `stop`

Stop playback

In left inlet: The `stop` message causes the playback to stop at its current playback position. (This is equivalent to sending the integer value 0 to stop playback).

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### interptime `(float, get/set)`

*Loop interpolation time*

Set loop interpolation crossfade time.

Sets the crossfade time for loop interpolation. If the value given is greater than the total loop duration, the total loop duration is used. The default crossfade duration is 50 milliseconds.

### loop `(int, get/set)`

*Turn on looping*

Turn on looping

In loop mode, when playback reaches the end time (see `start` message) it continues again from the start time. Loop mode is off by default.

### loopinterp `(int, get/set)`

*Enable loop interpolation*

Enable loop interpolation

Enables interpolation around the start and end points for a loop. By default, loop interpolation is off.

## See Also

- [2d.wave~](2d.wave~.md)
- [buffer~](buffer~.md)
- [buffir~](buffir~.md)
- [groove~](groove~.md)
- [record~](record~.md)
- [wave~](wave~.md)
- [index~](index~.md)
