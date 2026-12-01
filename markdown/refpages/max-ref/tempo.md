# tempo

**Module:** max · **Category:** Timing

> Output numbers at a metronomic tempo

Produces metronomic output controllable in beats per minute, and with specifiable whole-note divisions.

**Tags:** Max, Timing

## Inlets

- **0**: Start/Stop Metronome
- **1**: Tempo in Beats Per Minute
- **2**: Beat Multiplier
- **3**: Beat Divisions of a Whole Note

## Outlets

- **0**: Beat Count at Current Tempo

## Arguments

### tempo `int or float` *(optional)*

Initial tempo

The first argument sets an initial tempo, from 5 to 300 beats per minute. If there is no argument, the initial tempo is 120 beats per minute. The second argument is the beat multiplier and is set to `1` by default. The third argument sets an initial rhythmic value of the output, from a whole note (`1`) to a 64th note triplet (`96`). If the argument is not present, the initial value is `16`.

## Messages

### `bang`

Start metronome output

In left inlet: Starts the `tempo` object's metronome process, or restarts it if `tempo` is already on.

### `int input`

Function depends on inlet

Converted to `float`.

### `float input`

Function depends on inlet

In left inlet: If the number is not 0, it has the same effect as bang. If the number is 0, it has the same effect as stop. In 2nd inlet: The number is stored as the tempo, in beats per minute (quarter notes per minute). In 3rd inlet: The number is a beat multiplier, which can lengthen the amount of time taken for one beat. It slows the tempo down by a factor. For example, a multiplier of `2` will make `tempo` send out its output half as fast. In right inlet: The number is the rhythmic value sent out by `tempo`, specified as a fraction of a whole note. For example, the number 8 causes `tempo` to output eighth notes, relative to the specified (quarter note) tempo. The numbers sent out the outlet cycle continuously between 0 and the number 1 less than the rhythmic value. The divisions of a whole note must be between 1 and 96.

### `clock name`

Choose a clock object for timing

The word `clock`, followed by the name of an existing `setclock` object, sets the `tempo` object to be controlled by that `setclock` object rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `tempo` object back to using Max’s regular millisecond clock.

### `stop`

Stop metronome output

In left inlet: Stops `tempo`.

### `tempo tempo`

Set current tempo

In left inlet: The word `tempo`, followed by a float, sets the current tempo to the number.

## See Also

- [clocker](clocker.md)
- [metro](metro.md)
- [setclock](setclock.md)
