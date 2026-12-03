# panel

**Module:** max · **Category:** U/I

> Colored background area

The `panel` object lets you create colored panels for use in creating user interfaces. The panel can be a variety of shapes, including circles, triangles, arrows, and rectangles with optional rounded corners. Shadows and gradients can also be used.

**Tags:** Max, U/I

## Inlets

- **0**: Graphics commands

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(mouse)`

Drags patcher window

When `drag_window` is set to 1 and the patcher is locked, click-dragging on the panel will drag the patcher window.

### `size width (pixels) height (pixels)`

Specify the size of the `panel`

The word `size`, followed by two numbers, specifies the width and height, in pixels, of the `panel` object. The default panel size has a width of 69 and a height of 57.

## Attributes

### angle `(atom, get/set)`

TEXT_HERE

### arrow_orientation `(int, get/set)`

*Arrow Orientation*

Arrow orientation

If `shape` is set to 3 (arrow), this attribute sets the direction that the arrow is pointing.

Default: `0`

Values:
- `Left to Right` — TEXT_HERE
- `Right to Left` — TEXT_HERE
- `Top to Bottom` — TEXT_HERE
- `Bottom to Top` — TEXT_HERE

### bgcolor `(atom, get/set)`

TEXT_HERE

### bgfillcolor `(float, size 4, get/set)`

*Interior Color*

Panel color

Sets the color of the `panel` in RGBA format. By default, the panel is configured to display a gradient, but can be changed to use a single color fill using the [format palette](format_palette).

### border `(int, get/set)`

*Border Size*

Draw a border

Sets the size in pixels of the `panel` object's border.

Default: `0`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Panel border color

Sets the color of the `panel` border in RGBA format.

### drag_window `(int, get/set)`

*Drag Window*

Enable window dragging

When `drag_window` is set to 1 and the patcher is locked, click-dragging on the panel will drag the patcher window.

Default: `0`

### grad1 `(atom, get/set)`

TEXT_HERE

### grad2 `(atom, get/set)`

TEXT_HERE

### horizontal_direction `(int, get/set)`

*Horizontal Direction*

Triangle horizontal direction

If `shape` is set to 2 (triangle), this attribute sets the horizontal direction that the triangle is oriented.

Default: `0`

Values:
- `Left to Right` — TEXT_HERE
- `Right to Left` — TEXT_HERE

### mode `(atom, get/set)`

TEXT_HERE

### rounded `(int, get/set)`

*Roundness of Box Corners*

Roundness of box corners

Sets the amount in pixels by which to round a rectangular panel.

Default: `8`

### shadow `(int, get/set)`

*Shadow Size*

Shadow size

Sets the size, in pixels for a "shadow" effect for the `panel` object. Positive numbers create a "raised" shadow effect, and negative numbers created a "recessed" effect. To enable this attribute, the panel `bgfillcolor` attribute must be configured to display a color fill, using the [Color Palette](color_palette) via the [format palette](format_palette) or Object Inspector.

Default: `0`

### shape `(int, get/set)`

*Shape*

Shape

Sets the shape of the panel.

Default: `0`

Values:
- `Rectangle`
- `Circle`
- `Triangle`
- `Arrow`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### vertical_direction `(int, get/set)`

*Vertical Direction*

Triangle vertical direction

If `shape` is set to 2 (triangle), this attribute sets the vertical direction that the triangle is oriented.

Default: `0`

Values:
- `Top to Bottom` — TEXT_HERE
- `Center`
- `Bottom to Top` — TEXT_HERE

## See Also

- [fpic](fpic.md)
- [jsui](jsui.md)
- [lcd](lcd.md)
- [textbutton](textbutton.md)
- [ubutton](ubutton.md)
- [live.line](live.line.md)
