# jit.dx.videoout

**Module:** jit · **Category:** Jitter Devices

> Output video to DirectX (Windows)

The `jit.dx.videoout` object takes a matrix as input, compresses the data and sends it directly over FireWire to an attached DV camera.

MACINTOSH USERS: The `jit.dx.videoout` object uses DirectX, and is Windows-only. Please refer to the `jit.qt.videoout` object.

**Tags:** Jitter, Jitter Devices

## Inlets

- **0** (matrix): (matrix) in
- **1** (matrix):

## Outlets

- **0** (matrix): (matrix) out
- **1** (matrix): dumpout

## Messages

### `open`

Open a connection to a device

Opens a connection to a FireWire device for video output. You must open the connection before the `jit.dx.videoout` object does anything.

### `close`

Close the connection to an open device

Closes the connection to an open FireWire device. The connection is automatically closed when the object is freed.

## Jitter Messages

### `bang`

### `jit_matrix`

### `outputmatrix`

### `clear`

### `getattributes`

### `getstate`

### `summary`

### `importattrs`

### `exportattrs`

### `exportsummary`

## See Also

- [jit.qt.effect](jit.qt.effect.md)
- [jit.dx.grab](jit.dx.grab.md)
- [jit.qt.grab](jit.qt.grab.md)
- [jit.qt.movie](jit.qt.movie.md)
- [jit.qt.record](jit.qt.record.md)
- [jit.qt.videoout](jit.qt.videoout.md)
