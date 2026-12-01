# jit.path

**Module:** jit · **Category:** Jitter Generators

> Evaluates a series of N-dim points as a path

The `jit.path` object takes a series of N-dimensional points retrieves interpolated values based on an input parameter. It is useful for creating user interfaces for parameter morphing.

The `jit.path` object performs this interpolation using either linear or Hermite spline interpolation. The Hermite splines are automatically calculated using the Catmull-Rom method, which creates a single tangent for each point. The interpolated values are retrieved based on an input parameter. There is also the option of outputting a matrix out the second outlet filled with the interpolated values, with the number of planes equal to the dimension of the path. Points are added to the path either with messages, or by passing in a 1D matrix of point values. A 2D matrix will be output containing the path points in the first row, and the automatically calculated tangents in the second row. The length of the path can be calculated by treating the first three dimensions as x/y/z position values. The path can optionally be evaluated based on the length.

**Tags:** Jitter

## Inlets

- **0**: point matrix in

## Outlets

- **0**: point matrix
- **1**: evaluated matrix
- **2**: evaluated values
- **3**: dumpout

## Messages

### `bang`

Output the point matrix

TEXT_HERE

### `append values`

Append point values

Append point values to the end of the path. If `dim` is 0, it is set to length of arg list.

### `calc_evalmatrix`

Calculate the eval matrix

Calculate the eval matrix by filling with the evaluated values of the path. The matrix is 1D, the size is equal to the `evalmatrixsize`, and the planes are equal to path `dim`. Useful in conjunction with the `evalmatrixname` attribute when accessing `jit.path` in javascript.

### `calc_outmatrix`

Calculate the point output matrix

Calculate the point output matrix by filling with the path point and handle values. The matrix is 2D with the size is equal to number of points, and planes equal to path `dim`. Useful in conjunction with the `outmatrixname` attribute when accessing `jit.path` in javascript.

### `calchandles`

Calculate the path handles

Calculate the path handles of each point in the path using the Catmull-Rom method. This will overwrite any previously stored handles.

### `clear`

Remove all points from the path

TEXT_HERE

### `closepath`

Create a closed path

Close the path by adding a point to the end equal to the first point.

### `delete index`

Delete the point at `index`

### `edit index values`

Edit the point at `index`

### `edithandle index values`

Edit the point handle at `index`

### `eval parameter`

Evaluate the path using `parameter`

Evaluate the path using `parameter`, (between 0. and 1.) and output the interpolated values.

### `evallength length-parameter`

Evaluate the path using `length-parameter`

Evaluate the path using the `length-parameter` (between 0 and `pathlength`) and output the interpolated values.

### `evaltime time`

Evaluate the path using `time`

Evaluate the path using `time` (between 0 and `duration`) and output the interpolated values. The `usetime` attribute must be set to 1, causing the first dim of the path to be treated as time values.

### `gethandle index`

Get handle values at `index`

Get handle values at `index` and output through dump outlet.

### `getpoint index`

Get point values at `index`

Get the point values at `index` and output through dump outlet. *point*.

### `insert index values`

Insert a new point at `index`

Insert a new point at `index`. Index value is ignored if `usetime` is enabled.

### `next`

Advance to next point

Advance the path animation to the next point.

### `outputeval`

Output eval matrix

Output a matrix from the second outlet, filled with the evaluated values of the path. The matrix is 1D, the size is equal to the `evalmatrixsize`, and the planes are equal to path `dim`.

### `prev`

Rewind to previous point

Rewind the path animation to the previous point

### `settime index`

Set time at `index`

Set time at `index`. If necessary, the path will be resorted prior to evaluation.

### `sorttime`

Sort path based on time values

TEXT_HERE

### `start`

Start path animation

TEXT_HERE

### `stop`

Stop path animation

TEXT_HERE

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### autohandles `(int, get/set)`

*Auto Handles*

Enable automatic handle calculation

Enable the calculation of handle values every time the path is edited (default = 1).

### closed `(int, get)`

*Closed*

Indicates a closed path

Indicates the path is closed (first and last points are equal).

### dim `(int, get/set)`

*Dim*

Path dimension

Path dimension and number of planes in point and eval matrices (default = 0).

### duration `(float, get)`

*Duration*

Path duration in seconds

Path duration in seconds (default = 0.)

### evalmatrixmode `(symbol, get/set)`

*Eval Matrix Mode*

Matrix evaluation mode

Determines how the eval-matrix is evaluated (default = eval). In evalmatrixmode `eval`, the evaluated values are spaced using the distance between the points. In evalmatrixmode `evallength`, the evaluated values are spaced evenly along the path length.

Values:
- `eval` — Normalized by `pointcount`
- `evallength` — Normalized by `pathlength`

### evalmatrixname `(symbol, get)`

*Eval Matrix Name*

Eval matrix name

The eval matrix name (default = UID). This is a read-only attribute and is useful in conjunction with the `calc_evalmatrix` message when accessing `jit.path` in javascript.

### evalmatrixsize `(int, get/set)`

*Eval Matrix Size*

Size of the eval-matrix

The size of the eval-matrix (default = 100).

### grain `(int, get/set)`

*Grain*

Time grain used when animating

Time grain used when animating in milliseconds (default = 50).

### interpmode `(symbol, get/set)`

*Interpolation Mode*

Path interpolation method

Path interpolation method (default = linear).

Values:
- `linear` — Linear interpolation
- `spline` — Hermite interpolation

### length `(float, get)`

*Length*

Path length

Path length (default = 0.)

### loop `(int, get/set)`

*Loop*

Path animation loop method

Path animation loop method (default = 1).

Values:
- `off` — TEXT_HERE
- `on` — TEXT_HERE
- `palindrome` — TEXT_HERE

### outmatrixname `(symbol, get)`

*Output Matrix Name*

Point output matrix name

The point output matrix name (default = UID). This is a read-only attribute and is useful in conjunction with the `calc_outmatrix` message when accessing `jit.path` in javascript.

### play `(int, get/set)`

*Play*

Enable path animation

Enable path animation (default = 0).

### pointcount `(int, get)`

*Point Count*

Number of path points

Number of path points (default = 0).

### rate `(float, get/set)`

*Rate*

Animation rate value

Animation rate value (default = 1.)

### thru `(int, get/set)`

*Thru*

Output point matrix receiving input matrix

Output point matrix receiving input matrix (default = 1).

### time `(float, get/set)`

*Time*

Current path time value

Current path time value (default = 0.)

### timemode `(symbol, get/set)`

*Time Mode*

Determine how time values added to path

Determine how time values added to the path (default = relative). When timemode is set to absolute and `usetime` is on, inserting a new point to the path will ignore the point index and sort the points according to their time value.

Values:
- `absolute` — Time value is set to argument
- `relative` — Time value is set to argument plus previous time value

### usetime `(int, get/set)`

*Use Time*

Determine if first path dim is used as time

Determine if first path dim is used as time value (default = 0).

## See Also

- [jit.anim.path](jit.anim.path.md)
- [jit.gl.path](jit.gl.path.md)
