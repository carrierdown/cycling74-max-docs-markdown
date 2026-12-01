# jit.bfg

**Module:** jit · **Category:** Jitter Generators

> Evaluate a procedural basis function graph

Evaluates and exposes a library of procedural basis functions. Each of these basis functions can be evaluated in any number of dimensions, across any coordinate, without any need of referencing existing calculations. In addition, since they all share a common interface, basis functions can be combined together and evaluated in a function graph by cross-referencing several `jit.bfg` objects.

There are several categories of functions, each of which are characterized by a different intended use. These categories include fractal, noise, filter, transfer, and distance operations. Functions contained in these folders can be passed by name to `jit.bfg` either fully qualified (category.classname) or relaxed (classname). By default, `jit.bfg` will generate spatial coordinates across a grid, however, if a `jit.matrix` is attached to the left-most inlet, the matrix's planar values will instead be used (planar values correspond to dimensions for the coordinates e.g. RGB == XYZ). After creation, `jit.bfg` requires a basis to be specified before any evaluation will be performed.

**Tags:** Jitter, Jitter Generators

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `setattr`

Forward attributes to internal objects

The word `setattr`, followed by the name of an attribute and value or list of values, forwards attribute messages on to internal objects (e.g. setattr `basis abs 0` would set the basis function object's *abs* attribute to zero.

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

### align `(float, get/set)`

Fractional alignment

The fractional alignment for offsetting each plane. (default = 10)

### autocenter `(int, get/set)`

Auto-center the origin

Flag for enabling or disabling automatically placing the origin at the center of the output matrix. (default = 0)

### basis `(symbol, get/set)`

Basis function name

The name of the basis function to use for the evaluation. (default = none) Supported basis functions are: Distance Functions chebychev (Absolute maximum difference between two points) euclidean (True straight line distance in Euclidean space) euclidean.squared (Squared Euclidean distance) manhattan (Rectilinear distance measured along axes at right angles) manhattan.radial (Manhattan distance with radius fall-off control) minkovsky (Exponentially controlled distance) Filter Functions box (Sums all samples in the filter area with equal weight) gaussian (Weights samples in the filter area using a bell curve) lanczossinc (Weights samples using a steep windowed sinc curve) mitchell (Weights samples using a controllable cubic polynomial) disk (Sums all samples inside the filter's radius with equal weight) sinc (Weights samples using an un-windowed sinc curve) catmullrom (Weights samples using a Catmull-Rom cubic polynomial) bessel (Weights samples with a linear phase response) triangle (Weights samples in the filter area using a pyramid) Transfer Functions step (Always 0 if value is less than threshold, otherwise always 1) smoothstep (Step function with cubic smoothing at boundaries) bias (Polynomial similar to gamma but remapped to unit interval) cubic (Generic 3rd order polynomial with controllable coefficients) saw (Periodic triangle pulse train) quintic (Generic 5th order polynomial with controllable coefficients) gain (S-Shaped polynomial evaluated inside unit interval) pulse (Periodic step function) smoothpulse (Periodic step function with cubic smoothing at boundaries) sine (Periodic sinusoidal curve) linear (Linear function across unit interval) solarize (Scales given value if threshold is exceeded) Noise Functions cellnoise (Coherent blocky noise) checker (Periodic checker squares) value.cubicspline (Polynomial smoothed pseudo-random values) value.convolution (Convolution filtered pseudo-random values)) sparse.convolution (Convolution filtered pseudo-random feature points) gradient (Directionally weighted polynomially interpolated values) simplex (Simplex weighted pseudo-random values) voronoi (Distance weighted pseudo-random feature points) distorted (Domain distorted combinational noise) Fractal Functions mono (Additive fractal with global simularity across scales) multi (Multiplicative fractal with varying simularity across scales) multi.hybrid (A hybrid additive and multiplicative fractal) multi.hetero (Heterogenous multiplicative fractal) multi.ridged (Multiplicative fractal with sharp ridges) turbulence (Additive mono-fractal with sharp ridges)

Values:
- `distance.euclidean` — TEXT_HERE
- `distance.euclidean.squared` — TEXT_HERE
- `distance.manhattan` — TEXT_HERE
- `distance.manhattan.radial` — TEXT_HERE
- `distance.chebychev` — TEXT_HERE
- `distance.minkovsky` — TEXT_HERE
- `filter.bessel` — TEXT_HERE
- `filter.box` — TEXT_HERE
- `filter.catmullrom` — TEXT_HERE
- `filter.disk` — TEXT_HERE
- `filter.gaussian` — TEXT_HERE
- `filter.lanczossinc` — TEXT_HERE
- `filter.mitchell` — TEXT_HERE
- `filter.sinc` — TEXT_HERE
- `filter.triangle` — TEXT_HERE
- `transfer.step` — TEXT_HERE
- `transfer.smoothstep` — TEXT_HERE
- `transfer.bias` — TEXT_HERE
- `transfer.cubic` — TEXT_HERE
- `transfer.saw` — TEXT_HERE
- `transfer.quintic` — TEXT_HERE
- `transfer.gain` — TEXT_HERE
- `transfer.pulse` — TEXT_HERE
- `transfer.smoothpulse` — TEXT_HERE
- `transfer.sine` — TEXT_HERE
- `transfer.linear` — TEXT_HERE
- `transfer.solarize` — TEXT_HERE
- `noise.cell` — TEXT_HERE
- `noise.checker` — TEXT_HERE
- `noise.distorted` — TEXT_HERE
- `noise.gradient` — TEXT_HERE
- `noise.simplex` — TEXT_HERE
- `noise.voronoi` — TEXT_HERE
- `noise.value.cubicspline` — TEXT_HERE
- `noise.value.convolution` — TEXT_HERE
- `noise.sparse.convolution` — TEXT_HERE
- `fractal.mono` — TEXT_HERE
- `fractal.hetero` — TEXT_HERE
- `fractal.multi` — TEXT_HERE
- `fractal.multi.hybrid` — TEXT_HERE
- `fractal.multi.ridged` — TEXT_HERE
- `fractal.turbulence` — TEXT_HERE

### classname `(symbol, get/set)`

Basis function class

The name of the basis function class (eg cellnoise) (default = none)

### offset `(float, size 32, get/set)`

Dimensional offsets

The dimensional offsets to use for generating the spatial grid coordinates (only valid when an input matrix is not attached). (default = 0)

### origin `(float, size 32, get/set)`

Dimensional origin

The dimensional origin to use for generating the spatial grid coordinates (only valid when an input matrix is not attached). (default = 0)

### precision `(symbol, get/set)`

Internal precision for evaluation

Internal precision for to use for evaluation, independent of matrix datatype. (default = float32)

Values:
- `float32` — TEXT_HERE
- `float64` — TEXT_HERE
- `fixed` — TEXT_HERE
- `float` — TEXT_HERE
- `double` — TEXT_HERE

### rotation `(float, size 32, get/set)`

Rotation angles

The rotation angles to use for generating the spatial grid coordinates (only valid when an input matrix is not attached). (default = 0)

### scale `(float, size 32, get/set)`

Dimensional scale factors

The dimensional scale factors to use for generating the spatial grid coordinates (only valid when an input matrix is not attached). (default = 0)

### seed `(int, get/set)`

Pseudo-random seed value

The seed value to use for initializing the pseudo-random number generator for alignment. The same seed will result in the same output (default = -1138).

### weight `(float, size 32, get/set)`

Scaling weight factors

The weight factors for scaling the output values. (default = 1)

## See Also

- [jit.gencoord](jit.gencoord.md)
- [jit.matrix](jit.matrix.md)
- [jit.normalize](jit.normalize.md)
