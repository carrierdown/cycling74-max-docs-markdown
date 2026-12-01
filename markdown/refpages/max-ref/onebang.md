# onebang

**Module:** max · **Category:** Control

> Gate bangs using a bang

Allows a `bang` in the left inlet to pass through ONLY if a `bang` has been received in the right inlet. After that, a `bang` in the left inlet will not get through again until a `bang` has been received again in the right inlet.

**Tags:** Max, Control

## Inlets

- **0** (bang/anything): (bang/anything) Only first bang gets through
- **1** (bang/anything): (bang/anything) Set to let one bang through

## Outlets

- **0** (bang): (bang) First bang
- **1** (bang): (bang) All other bangs

## Arguments

### initialization `int` *(optional)*

First-time pass-through

A non-zero argument sets `onebang` to permit a `bang` to be sent out the left outlet the first time a `bang` is received in the left inlet.

## Messages

### `bang`

Function depends on inlet

In left inlet: Causes a `bang` to be sent out the left inlet only if a bang has been received in the right inlet since the last bang was sent out. In right inlet: Resets `onebang` to permit a `bang` to be sent out the next time a `bang` is received in the left inlet.

### `int input`

Function depends on inlet

In either inlet: Same as a `bang`.

### `float input`

Function depends on inlet

In either inlet: Same as a `bang`.

### `list input`

Function depends on inlet

In either inlet: Same as a `bang`.

### `anything input`

Function depends on inlet

In either inlet: Converted to `bang`.

### `stop`

Ignore previous right inlet input

In left inlet: Undoes the effect of a `bang` in the right inlet.

## See Also

- [gate](gate.md)
- [gswitch2](gswitch2.md)
