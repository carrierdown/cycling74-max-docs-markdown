# fpic

**Module:** max · **Category:** U/I

> Display an image

We recommend using files with the PNG file format, though other common file formats such as JPG will also work on all platforms.

**Tags:** Max, U/I

## Inlets

- **0**: read Changes File, offset Changes Visible Area

## Outlets

- **0** (matrix): out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output as matrix

The image loaded by fpic will be sent via the outlet as a matrix in response to a `bang`.

### `(drag)`

Drag-and-drop picture loading

When a image file is dragged from the Max File Browser to an `fpic` object, the image will be loaded.

### `(mouse)`

Offset picture coordinates

In an unlocked patcher, you can change the offset of the picture by holding down the Shift and Command keys on Macintosh or Shift and Control keys on Windows and dragging on `fpic`; the current offset of the picture is shown in the Assistance portion of the patcher window as you drag.

### `noscale`

Disable image scaling

### `offset horizontal vertical`

Adjust image coordinates

The word `offset`, followed by two numbers, specifies the number of pixels by which the left upper corner of the picture is to be offset horizontally and vertically from the left upper corner of the `fpic` box. By default the left upper corner of the picture is located at the left upper corner of `fpic` (that is, with an offset of 0,0). With successive slightly different `offset` messages, a picture can be moved inside `fpic`, and `fpic` can window different portions of a large picture. (In order to give the appearance of smooth transitions when moving an image, the old image is not erased when using the `offset` message. This may cause an undesired appearance if your picture contains a blank background that doesn't cover up what's beneath it.)

### `pict filename`

Load a new image

The word `pict`, followed by the name of a graphics file in Max's search path, opens the file and displays the picture, replacing whatever picture was previously displayed. The `fpic` object accepts PNG files and, if QuickTime Version 7.1 or later is installed, other picture file formats that are listed in the QuickTime appendix.

### `read filename`

Load a new image

The word `read`, followed by a symbol which specifies a filename, looks for a QuickTime graphic file with that name in Max's file search path, and opens it if it exists, displaying it in a graphic window. If the filename contains any spaces or special characters, the name should be enclosed in double quotes or each special character should be preceded by a backslash (`\`). The word `read` by itself puts up a standard Open Document dialog box and displays the common graphics files supported by QuickTime.

### `readany filename`

Load a new file without file filtering

The word `readany`, followed by a symbol which specifies a filename, functions in the same manner as the read message, except that the Open Document dialog box does not filter its display by the currently supported filetypes.

### `rect horizontal vertical width height`

Set the display size

The word `rect`, followed by four numbers that specify the size of scaling rectangle to apply to fit the input image within, loads the graphics file from disc into RAM and displays it. The first two numbers specify the placement in the graphic window as offset values, and the second two numbers specify the width and height, in pixels, of the rectangle.

## Attributes

### alpha `(float, get/set)`

*Transparency*

Transparency

Sets the transparency of the displayed image. The range is a floating point value in the range 0. (transparent) to 1.0 (opaque).

Default: `1.`

### autofit `(int, get/set)`

*Scale to Box*

Automatic scaling flag

Toggles the ability to automatically scale a loaded image file to fit the `fpic` object's display area. This attribute is disabled when using an SVG file.

Default: `0`

Values:
- `Off` — No scaling
- `Autofit` — Full scaling
- `Use Aspect Ratio` — Aspect ratio scaling

### destrect `(float, size 4, get/set)`

*Destination Rectangle*

Destination rectangle for image display

Specifies the left-top and bottom-right positions of the loaded graphic image. If these values do not correspond to the size of the graphic image, the image will be scaled to fit the current `fpic` window size. Note that the `destrect` attribute is not saved; if you want to specify a horizontal and/or vertical offset, use the `xoffset` and `yoffset` attributes.

### embed `(int, get/set)`

*Embed Image in Patcher*

Patcher embedding flag

Toggles the ability to embed the graphic you are using and save it as part of the main patch. The default behavior is 0 (don't save the image with the patcher file).

Default: `0`

### forceaspect `(int, get/set)`

*Fixed Aspect Ratio*

Fixed Aspect Ratio

When enabled, any change to the x or y scale of the fpic automatically adjusts the other so that the aspect ratio of fpic object remains the same as the source image.

Default: `0`

### pic `(symbol, get/set)`

*Image File*

Image filename

Designates the pathname of the graphic file for the `fpic` to use.

Default: `<none>`

### xoffset `(float, get/set)`

*Source X Offset*

Horizontal offset

Specifies the number of pixels by which the upper left corner of the subpatch is to be offset horizontally within the `fpic` object's viewing window.

Default: `0.`

### yoffset `(float, get/set)`

*Source Y Offset*

Vertical offset

Specifies the number of pixels by which the upper left corner of the subpatch is to be offset vertically within the `fpic` object's viewing window.

Default: `0.`

## See Also

- [imovie](imovie.md)
- [lcd](lcd.md)
- [matrixctrl](matrixctrl.md)
- [panel](panel.md)
- [pictctrl](pictctrl.md)
- [pictslider](pictslider.md)
- [ubutton](ubutton.md)
