# playbar

**Module:** max · **Category:** U/I

> Control video or audio file playback

Interacts with `movie`, `imovie`, `sfplay~` or `jit.movie` to control the playback, position and looping of the media

**Tags:** Max

## Inlets

- **0**: Commands For Controller and Its Movie

## Outlets

- **0**: Connect to Movie to be Controlled
- **1**: Command Numbers

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Link to a movie player

If the left outlet of a `playbar` object is connected to a `movie` or `imovie` object, `bang` links the two objects together so the `playbar` can control the movie. After `playbar` and `movie` are linked, any messages sent to the `movie` object which change its location or playing status are reflected in the `playbar` object. (Linking will happen automatically when a patcher file containing connected `playbar` and `movie` objects is loaded. Thus, sending the `bang` to `playbar` is only necessary when you're building a patch.)

### `loop flag`

Sets looping mode

The word `loop` followed by a non-zero number will turn looping on; `loop` followed by a 0 will turn looping off.

### `(mouse)`

Manipulate movie playback

Clicking and dragging with the mouse can be used to start/stop a movie, rewind/fast-forward it, or to select a particular point in the movie.

### `palindrome flag`

Set palidrome playback mode

The word `palindrome` followed by a non-zero number will turn palindrome-playback on (loop forward and backwards); `palindrome` followed by a 0 will turn palindrome-playback off. Looping must be turned on for palindrome-playback. Note: the palindrome mode of playback does not work with the `sfplay~` object.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of the `playbar` object in RGBA format.

### color `(float, size 4, get/set)`

*Controls Color*

Controls Color

Sets the color of the controls for the `playbar` object in RGBA format.

### disabledcolor `(float, size 4, get/set)`

*Disabled Color*

Disabled Color

Sets the controls color of the `playbar` object in RGBA format when the object is disabled.

### hideloop `(int, get/set)`

*Hide Loop*

Hide loop control

Default: `0`

### hiderwff `(int, get/set)`

*Hide Rewind/Forward*

Hide rewind/forward controls

Hide the rewind/forward controls

Default: `0`

### refreshrate `(float, get/set)`

*Refresh Rate (fps)*

Refresh Rate (fps)

When `playbar` is controlling a jit.movie, the `refreshrate` attribute sets the rate in fps at which the movie is played back.

Default: `30.`

### selectioncolor `(float, size 4, get/set)`

*Selection Color*

Selection Color

Sets the selection color of the `playbar` object in RGBA format.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [jit.movie](jit.movie.md)
- [movie](movie.md)
- [imovie](imovie.md)
