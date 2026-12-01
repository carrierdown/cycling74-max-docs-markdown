# live.line

**Module:** m4l · **Category:** Live UI Objects

> Straight line

`live.line` displays a straight line. It is useful for delimiting zones in your interface.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Messages in

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Attributes

### arrows `(int, get/set)`

*Display Arrow(s)*

Display Arrow(s)

Sets the display mode for the arrows.

Default: `0`

Values:
- `None` — None
- `Start` — Start
- `End` — End
- `Both` — Both

### border `(float, get/set)`

*Border Thickness*

Border thickness

Defines the thickness of the line in pixels

Default: `1.`

### justification `(int, get/set)`

*Justification*

Justification

Sets the alignment of `live.line` object.

Default: `0`

Values:
- `Left/Top` — Left/top
- `Centered` — Centered
- `Right/Bottom` — Right/bottom
- `Xing 1` — TEXT_HERE
- `Xing 2` — TEXT_HERE

### linecolor `(float, size 4, get/set)`

*Line Color*

Line color

Sets the line color of `live.line` object in RGBA format.

### orientation `(int, get/set)`

*Orientation*

Display orientation

Sets the `live.line` object orientation. The `orientation` attribute only has an effect when `justification` is Left/Top, Centered, or Right/Bottom. The default orientation is automatic (2).

Default: `2`

Values:
- `Vertical` — Vertical orientation
- `Horizontal` — Horizontal orientation
- `Automatic` — Automatic orientation

## See Also

- [panel](panel.md)
