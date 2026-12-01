# jit.keyscreen

**Module:** jit · **Category:** Jitter Compositing

> Choke chromakey from 3 sources

Takes three 4-plane char matrix and does an interchangeable choke chromakey between the three sources. Any of the three input matrices can be designated as the `key` image (from which the image mask is created), the `target` image (which the mask is overlaid onto), or the `mask` image (which is placed on top of the `target` in the shape of the `key`).

The `jit.keyscreen` object takes a color and a tolerance range for the keying. It can work by cell or by plane (set via the `mode` attribute).

**Tags:** Jitter, Jitter Compositing

## Inlets

- **0** (matrix): in
- **1** (matrix): in2
- **2** (matrix): in3

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### alpha `(float, get/set)`

*Alpha*

Alpha key value

The alpha (plane 0) value for the chroma key (default = 0.)

### alphatol `(float, get/set)`

*Alpha Tolerance*

Alpha tolerance level

The alpha tolerance level for the chroma key (default = 0.)

### blue `(float, get/set)`

*Blue*

Blue key value

The blue (plane 3) value for the chroma key (default = 0.)

### bluetol `(float, get/set)`

*Blue Tolerance*

Blue tolerance level

The blue tolerance level for the chroma key (default = 0.)

### green `(float, get/set)`

*Green*

Green key value

The green (plane 2) value for the chroma key (default = 0.)

### greentol `(float, get/set)`

*Green Tolerance*

Green tolerance level

The green tolerance level for the chroma key (default = 0.)

### key `(int, get/set)`

*Key Input*

Key matrix inlet

The inlet number for the key matrix (default = 0) A matrix received in the `key` inlet is used to build the shape of mask image

### mask `(int, get/set)`

*Mask Input*

Mask matrix inlet

The inlet number for the mask matrix (default = 2) A matrix received in the `mask` inlet is shaped by the key image and occludes the target image

### mode `(int, get/set)`

*Keying Mode*

Chomakeying mode

Chomakeying mode (default = 0 (key entire cells)) 0 = chroma key entire cells of the input matrices 1 = chroma key individual planes of the input matrices

Values:
- `Wrap` — TEXT_HERE
- `Clip` — TEXT_HERE
- `Fold` — TEXT_HERE

### red `(float, get/set)`

*Red*

Red key value

The red (plane 1) value for the chroma key (default = 0.)

### redtol `(float, get/set)`

*Red Tolerance*

Red tolerance level

The red tolerance level for the chroma key (default = 0.)

### target `(int, get/set)`

*Target Input*

Target matrix inlet

The inlet number for the target matrix (default = 1) A matrix received in the `target` inlet is placed behind the mask image

## See Also

- [jit.alphablend](jit.alphablend.md)
- [jit.chromakey](jit.chromakey.md)
- [jit.lumakey](jit.lumakey.md)
- [jit.op](jit.op.md)
