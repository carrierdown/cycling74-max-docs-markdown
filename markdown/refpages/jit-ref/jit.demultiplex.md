# jit.demultiplex

**Module:** jit · **Category:** Jitter Data

> Demultiplex (deinterleave) one matrix into two

Accepts a single matrix as input, and derives two output matrices from it by demultiplexing across a specified dimension.

Specifically, the object takes a set of scanlines across the input matrix, placing these into the first output matrix, and then takes the next set of scanlines, placing those into the second output matrix, alternating between the two until the input matrix's data is exhausted.

**Tags:** Jitter, Jitter Data

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): out2
- **2** (matrix): dumpout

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

### autoclear `(int, get/set)`

*Auto-Clear*

Clear following output

Matrix clear following output flag (default = 1)

### demultiplexdim `(int, get/set)`

*Dimension to Demultiplex*

Demultiplex dimension

The dimension across which demultiplexing occurs (default = 0)

Values:
- `0` — TEXT_HERE
- `1` — TEXT_HERE
- `2` — TEXT_HERE
- `3` — TEXT_HERE
- `4` — TEXT_HERE
- `5` — TEXT_HERE
- `6` — TEXT_HERE
- `7` — TEXT_HERE
- `8` — TEXT_HERE
- `9` — TEXT_HERE
- `10` — TEXT_HERE
- `11` — TEXT_HERE
- `12` — TEXT_HERE
- `13` — TEXT_HERE
- `14` — TEXT_HERE
- `15` — TEXT_HERE
- `16` — TEXT_HERE
- `17` — TEXT_HERE
- `18` — TEXT_HERE
- `19` — TEXT_HERE
- `20` — TEXT_HERE
- `21` — TEXT_HERE
- `22` — TEXT_HERE
- `23` — TEXT_HERE
- `24` — TEXT_HERE
- `25` — TEXT_HERE
- `26` — TEXT_HERE
- `27` — TEXT_HERE
- `28` — TEXT_HERE
- `29` — TEXT_HERE
- `30` — TEXT_HERE
- `31` — TEXT_HERE

### scan_a `(int, get/set)`

*Scanline Count (Left)*

Scanlines for first matrix

The number of scanlines across the input matrix sampled into the first output matrix (default = 1) To perform a standard deinterleave of NTSC video, `scan_a` and `scan_b` would both be set to 1.

### scan_b `(int, get/set)`

*Scanline Count (Right)*

Scanlines for second matrix

The number of scanlines across the input matrix sampled into the second output matrix (default = 1) To perform a standard deinterleave of NTSC video, `scan_a` and `scan_b` would both be set to 1.

## See Also

- [jit.concat](jit.concat.md)
- [jit.glue](jit.glue.md)
- [jit.matrix](jit.matrix.md)
- [jit.multiplex](jit.multiplex.md)
- [jit.scissors](jit.scissors.md)
- [jit.split](jit.split.md)
