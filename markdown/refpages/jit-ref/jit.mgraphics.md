# jit.mgraphics

**Module:** jit · **Category:** Jitter Generators

> 2D Vector Graphics

The `jit.mgraphics` object supports drawing 2D vector graphics with the MGraphics API.

This is the Max wrapper for the JGraphics API. Documentation on JGraphics is available online [https://sdk.cdn.cycling74.com/max-sdk-8.2.0/group__jgraphics.html](https://sdk.cdn.cycling74.com/max-sdk-8.2.0/group__jgraphics.html). They are both loosely based on the API of [http://cairographics.org](http://cairographics.org). When looking at the JGraphics documentation, the functions don't pass in t_jgraphics *. Otherwise arguments are similar.

**Tags:** Jitter

## Inlets

- **0**:

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `append_path path`

Add a path to a graphics context

Add a path to a graphics context.

### `arc xc yc radius angle1 angle2`

Add a circular, clockwise, arc to a path

Add a circular, clockwise, arc to the current path.

### `arc_negative xc yc radius angle1 angle2`

Add a circular, counter-clockwise, arc to a path

Add a circular, counter-clockwise, arc to the current path.

### `attr_setfill`

Fill a pattern with a named style color

TEXT_HERE

### `clear_surface`

Clear the drawing surface

Clear the drawing surface and reset to it's initial state.

### `close_path`

Close the current path in a context

Close the current path in a context.

### `curve_to x1 y1 x2 y2 x3 y3`

Add a cubic Bezier spline to a path

Add a cubic Bezier spline to the current path.

### `device_to_user x y`

Convert device coordinates to user coordinates

Converts device coordinates to user coordinates. User coordinates are those passed to drawing functions. Device coordinates are those of the display device. The result is sent out the dumpout outlet with a `device_to_user` prefix.

### `ellipse x y width height`

Add a closed elliptical path in the context

Add a closed elliptical path in the context.

### `fill`

Fill the current path and discard it when filled

Fill the current path, discarding the path once filled.

### `fill_extents`

Report the current path's extents if filled

Return the current path's extents if filled. The result is 4 floating point numbers of the form x1, y1, x2, y2, and is sent out the dumpout outlet with a `fill_extents` prefix.

### `fill_preserve`

Fill the current path and preserve it for further path operations

Fill the current path, preserving the path for further path operations.

### `fill_preserve_with_alpha alpha`

Fill the current path, applying a global alpha, and preserve it for further path operations

Fill the current path, applying a global alpha, and preserving the path for further path operations.

### `fill_with_alpha alpha`

Fill the current path, applying a global alpha, and discard it when filled

Fill the current path, applying a global alpha, and discarding the path once filled.

### `font_extents`

Report the extents of the currently selected font

Return the extents of the currently selected font. The result is 3 floating point numbers of the form ascent, descent, height, and is sent out the dumpout outlet with a `font_extents` prefix.

### `get_current_point`

Report location of the cursor in a graphics context

Get the current location of the cursor in a graphics context. The result is sent out the dumpout outlet with a `get_current_point` prefix.

### `get_line_cap`

Report the current line cap style

Return the current line cap style. The result is a symbol, and is sent out the dumpout outlet with a `get_line_cap` prefix.

### `get_line_join`

Report the current line join style

Return the current line join style. The result is a symbol, and is sent out the dumpout outlet with a `get_line_join` prefix.

### `get_line_width`

Report the current line width

Return the current line width. The result is a floating point number, and is sent out the dumpout outlet with a `get_line_width` prefix.

### `get_matrix`

Report the transform matrix

Return the transform matrix. The result is 6 floating point numbers of the form xx, yx, xy, yy, x0, y0, and is sent out the dumpout outlet with a `get_matrix` prefix.

### `getfontlist`

Report the current font list

Return the current font list. The result is a list of symbols, and is sent out the dumpout outlet with a `getfontlist` prefix.

### `identity_matrix`

Set the current transform to be the identity matrix

Set the current transform to be the identity matrix.

### `image_surface_create name source width? height?`

Create a named image surface, filling with the contents of specified source

Create a named image surface, filling with the contents of specified source. Source can be a file name or a matrix name.

### `image_surface_destroy name`

Destroy a named image surface

Destroy a named image surface.

### `image_surface_draw source`

Draw an image surface

Draw an image surface. Supports zoom, but not rotations. Source can be a surface name, file name or a matrix name.

### `image_surface_draw_fast source`

Draw an image surface quickly

Draw an image surface quickly. Does not support zoom or rotations. Source can be a surface name, file name or a matrix name.

### `image_surface_get_size name`

Report size of an image surface

Return the size of an image surface. The result is sent out the dumpout outlet with a `image_surface_get_size` prefix.

### `in_fill x y`

Check if a point is in the current path's fill region

Check if a point is in the current path's fill region. The result is sent out the dumpout outlet with a `in_fill` prefix.

### `line_to x y`

Add a line segment to a path

Add a line segment to the current path.

### `move_to x y`

Move the cursor to a new point and begin a new subpath

Move the cursor to a new point and begin a new subpath.

### `new_path`

Begin a new path

Begin a new path.

### `ovalarc xc yc radiusx radiusy angle1 angle2`

Add a non-circular arc to a path

Add a non-circular arc to the current path.

### `paint`

Paint current source in entire current clip region

Paint current source in entire current clip region.

### `paint_with_alpha`

Paint current source with alpha in entire current clip region

Paint current source with alpha in entire current clip region.

### `parentpaint`

Call the paint method in the parent object

This is primarily used for jspainter functionality to tell the parent object to call it's native paint method.

### `path_roundcorners corner_radius`

Round out corners in a path

Round out any corners in a path.

### `pattern_add_color_stop_rgba pattern_name offset red green blue alpha`

Add a color stop to a gradient pattern

Add a color stop to a gradient pattern.

### `pattern_create_for_surface pattern_name source`

Create a named image pattern, filling with the contents of specified source

Create a named image pattern, filling with the contents of specified source. Source can be an image surface name, a file name, or a matrix name.

### `pattern_create_linear pattern_name x0 y0 x1 y1`

Create a named linear gradient pattern

Create a named linear gradient pattern.

### `pattern_create_radial pattern_name cx0 cy0 radius0 cx1 cy1 radius1`

Create a named radial gradient pattern

Create a named radial gradient pattern.

### `pattern_create_rgba pattern_name red green blue alpha`

Create a named solid color pattern

Create a named solid color pattern.

### `pattern_destroy pattern_name`

Destroy a named pattern

Destroy a named pattern.

### `pattern_get_extend pattern_name`

Report the pattern's extend mode

Get the pattern's extend mode. The result is sent out the dumpout outlet with a `pattern_get_extend` prefix.

### `pattern_get_matrix pattern_name`

Report the pattern's transform matrix

Get the pattern's transform matrix. The result is sent out the dumpout outlet with a `pattern_get_matrix` prefix.

### `pattern_get_type pattern_name`

Report the pattern's type

Get the pattern's type. The result is sent out the dumpout outlet with a `pattern_get_type` prefix.

### `pattern_identity_matrix pattern_name`

Set the pattern's transform matrix to the identity matrix

Set the pattern's transform matrix to the identity matrix.

### `pattern_rotate pattern_name radians`

Rotate the pattern's transform matrix

Rotate the pattern's transform matrix.

### `pattern_scale pattern_name sx sy`

Scale the pattern's transform matrix

Scale the pattern's transform matrix.

### `pattern_set_extend pattern_name extend_mode`

Set a pattern's extend mode

Set a pattern's extend mode. Values can be: none, repeat, reflect, or pad. However, many of these are not implemented for various pattern types.

### `pattern_set_matrix pattern_name xx xy yx yy x0 y0`

Set the pattern's transform matrix

Set the pattern's transform matrix.

### `pattern_translate pattern_name tx ty`

Translate the pattern's transform matrix

Translate the pattern's transform matrix.

### `pop_group_to_source`

Pops the current group to the current source pattern

Pops the current group to the current source pattern.

### `push_group`

Redirect drawing to an intermediate surface known as a group

Temporarily redirects drawing to an intermediate surface known as a group. Use pop_group, pop_group_to_source, or pop_group_to_surface to use it.

### `rectangle x y width height`

Add a closed rectangle path in the context

Add a closed rectangle path in the context.

### `rectangle_rounded x y width height ovalwidth ovalheight`

Add a closed rounded-rectangle path in the context

Add a closed rounded-rectangle path in the context.

### `rel_curve_to x1 y1 x2 y2 x3 y3`

Add a cubic Bezier spline to the current path using relative coordinates

Add a cubic Bezier spline to the current path, using coordinates relative to the current point.

### `rel_line_to x y`

Add a line segment to the current path using relative coordinates

Add a line segment to the current path, using coordinates relative to the current point.

### `rel_move_to x y`

Move the cursor and start a new subpath using relative coordinates

Move the cursor to a new point and begin a new subpath, using coordinates relative to the current point.

### `restore`

Restore the saved graphics settings

Restores the saved graphics settings ("pops" the graphics state stack).

### `rotate radians`

Rotate the transform matrix

Rotate the transform matrix.

### `save`

Save the current graphics settings to be restored later

Saves the current graphics settings to be restored later ("pushes" the graphics state stack).

### `scale tx ty`

Scale the transform matrix

Scale the transform matrix.

### `scale_source_rgba redscale greenscale bluescale alphascale`

Set the source color transform's scale factor

Set the source color transform's scale factor.

### `select_font_face fontfamily slant? weight?`

Specify a font for a graphics context

Specify a font for a graphics context. The `slant` may be `normal` or `italic`, and The `weight` may be `normal` or `bold`.

### `set_dash dash-length gap-length`

Set line style to dash for stroked paths

Sets the line drawing style to a dash. The first argument sets the dash length, and the second sets the gap length.

### `set_font_size size`

Specify the font size

Specify the font size.

### `set_line_cap style`

Set the current line cap style

Set the current line cap style. Values can be: butt, round, or square.

### `set_line_join style`

Set the current line join style

Set the current line join style. Values can be: miter, round, or bevel.

### `set_line_width width`

Set the current line width

Set the current line width.

### `set_matrix xx xy yx yy x0 y0`

Set the transform matrix

Set the transform matrix.

### `set_source source`

Set the current source to the named pattern or image surface

Set the current source to the named pattern or image surface.

### `set_source_rgb red green blue`

Set the current source color

Set the current source color.

### `set_source_rgba red green blue alpha`

Set the current source color

Set the current source color.

### `set_source_surface source`

Set the current source to the named image surface or file name

Set the current source to the named image surface or file name.

### `show_text text`

Display text at the current position

Display text at the current position.

### `stroke`

Stroke the current path, discarding the path once filled

Stroke the current path, discarding the path once filled.

### `stroke_preserve`

Stroke the current pathand preserve the path

Stroke the current path, preserving the path for further path operations.

### `stroke_preserve_with_alpha alpha`

Stroke the current path, applying a global alpha, and perserve the path

Stroke the current path, applying a global alpha, and preserving the path for further path operations.

### `stroke_with_alpha alpha`

Stroke the current path, applying a global alpha, discarding the path once filled.

Stroke the current path, applying a global alpha, and discarding the path once filled.

### `svg_create svg_name source`

Create a named svg object, filling with the contents of specified source

Create a named svg object, filling with the contents of specified source. Source can be a file name, or an XML svg string.

### `svg_destroy svg_name`

Destroy a named svg object

Destroy a named svg object.

### `svg_get_size svg_name`

Get a named svg object's size

Get a named svg object's size. The result is sent out the dumpout outlet with a `svg_get_size` prefix.

### `svg_render svg_name`

Render a named svg object

Render a named svg object.

### `svg_set svg_name`

Reuse an existing SVG object

Reuse an existing SVG object that was created with `svg_create`.

### `text_measure text`

Report the width/height of a string given current graphics settings in a context

Return the width and height of a string given current graphics settings in a context. The result is sent out the dumpout outlet with a `text_measure` prefix.

### `text_path text`

Add a path of text to a path

Add a path of text to the current path.

### `transform xx xy yx yy x0 y0`

Multiply the transform matrix by another matrix

Multiply the transform matrix by another matrix.

### `translate tx ty`

Translate the transform matrix

Translate the transform matrix.

### `translate_source_rgba redoffset greenoffset blueoffset alphaoffset`

Set the source color transform's offset values

Set the source color transform's offset values.

### `updatetextfield`

TEXT_HERE

### `user_to_device x y`

Converts user coordinates to device coordinates

Converts user coordinates to device coordinates. User coordinates are those passed to drawing functions. Device coordinates are those of the display device. The result is sent out the dumpout outlet with a `user_to_device` prefix.

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `outputmatrix`

### `summary`

## Attributes

### autofill `(int, get/set)`

Automatically fill paths when closed

Automatically fill paths when closed.

### dim `(int, size 2, get/set)`

*Dimensions*

Dimensions

Dimensions.

### relative_coords `(int, get/set)`

Use relative coordinates flag

Use relative coordinates (0.-1. rather than pixels).

### textfieldvisible `(int, get/set)`

TEXT_HERE

## See Also

- [JS MGraphics API](JS MGraphics API.md)
- [jit.lcd](jit.lcd.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jsui](jsui.md)
