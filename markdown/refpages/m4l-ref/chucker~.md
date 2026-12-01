# chucker~

**Module:** msp · **Category:** MSP Sampling

> Segment audio and reorder it on looped playback

`chucker~` takes a specified amount of audio data, stores the data in an internal buffer, divides the buffered data into equal sections, and allows the sections to be reordered on playback.

**Tags:** TEXT_HERE

## Inlets

- **0**: Left Audio Input
- **1**: Right Audio Input
- **2**: Audio Sync Input
  The right inlet of the object accepts a signal input in the range 0. - 1.0 (typically from the right outlet of a `groove~` object) to control the playback of the object's buffered contents.

## Outlets

- **0**: *signal:* Out left outlet: The segmented and reordered playback of the left channel of the `chucker~` object's buffered contents.
- **1**: Right Audio Output
  *signal:* Out middle outlet: The segmented and reordered playback of the right channel of the `chucker~` object's buffered contents.
- **2**: Current Step Number
  *signal:* Out right outlet: The current step number in the playback cycle is sent out the right outlet as a signal value. Note: This is the *step number*, not the index of the segment being played back.

## Arguments

### buffer-size-in-ms `int`

Buffer size

An optional integer argument can be used to set the number of milliseconds to allocate for the recorded sound. (e.g. an argument of 8000 will allocate enough memory for a stereo output of 8 seconds) Note: The actual allocation will be larger than what is specified by the argument, since the `chucker~` object supports two buffers and provides for double-buffering.

## Messages

### `directions direction-specifier`

Set playback direction for steps

The word `directions`, followed by a 1 or 2 to indicate left or right channel and a list of integer values whose length is equal to the number of steps, sets the direction of playback for the sections. Playback direction is specified as follows: 1: forward (the default) 0: mute -1: reverse

### `fademode mode`

Set the fade method

Sets the fade method for segment smoothing. Modes include: 0: Classic (same as Max 5) 1: Pre-fade (fades use buffered audio, fade executes prior to segment transition) 2: Post-fade (fades use buffered audio, fade executes after segment transition)

### `freeze buffer-segment`

Loop the current buffer segment on playback

The message `freeze 1` causes the current buffer segment to loop on playback. Sending the message `freeze 0` resumes normal playback.

### `nstep number-of-steps`

Set the number of buffer segments

The word `nsteps`, followed by an integer in the range 1 - 64, sets the number of equal portions into which the `chucker~` object's internal buffer is segmented for playback.

### `signal`

Function depends on inlet

In left inlet: Left channel audio input. In middle inlet: Right channel audio input. In right inlet: An audio signal in the range 0. - 1.0 provides the audio sync input. This task is typically done using a `phasor~` object's output as input.

### `smooth smooth-amount`

Set a crossfade amount between segments

The word `smooth`, followed by a floating point number in the range 0. - 1.0, sets an amount of smoothing (crossfading) between the individual segments being reordered for playback.

### `steps channel and range`

Set the playback order for the sections

The word `steps`, followed by a 1 or 2 to indicate left or right channel and a list of integer values whose range is between 1 and the number of steps and whose length is equal to the number of steps, sets the order of playback for the sections. e.g. the message `steps 1 4 3 2 1, steps 2 1 2 3 4`, when sent to a `chucker~` object whose number of steps is set to 4, will play the four left channel segments in reverse order, and the right channel in regular order. order

## See Also

- [buffer~](buffer~.md)
- [groove~](groove~.md)
