# jit.anim.path

**Module:** jit · **Category:** Jitter Animation

> Evaluate a path of 3D transform points

Takes a series of 3D transform points and interpolates between them. See the `jit.path` object for more information on this interpolation. Each point stores 11 values: a time value, 3 position values, 3 scale values and 4 quaternion rotation values.

**Tags:** Jitter

## Inlets

- **0**: messages or matrix in

## Outlets

- **0**: evaluated position/scale/quat values
- **1**: dumpout

## Messages

### `bang`

Update the path animation

Cause the animation to update, if currently active, and the transform messages to output.

### `addquat x y z w`

Add quaternion orientation values

Add quaternion orientation values to the last point in the path.

### `addrotate angle x y z`

Add angle-axis orientation values

Add angle-axis orientation values to the last point in the path. The values are converted to a quaternion before adding.

### `addrotatexyz x y z`

Add euler orientation values

Add euler orientation values to the last point in the path. The values are converted to a quaternion before adding.

### `addscale x y z`

Add scale values

Add scale values to the last point in the path.

### `append time x y z scale-x? scale-y? scale-z? quat-x? quat-y? quat-z? quat-w?`

Append point values

Append point values to the end of the path. If necessary, the path will be resorted based on the `time` value prior to evaluation.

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

Delete the point at `index`.

### `edit index time x y z scale-x scale-y scale-z quat-x quat-y quat-z quat-w`

Edit the point at `index`.

Edit the point at `index`

### `edithandle index time x y z scale-x scale-y scale-z quat-x quat-y quat-z quat-w`

Edit the point handle at `index`

Edit the point handle at `index`.

### `eval parameter`

Evaluate the path using `parameter`

Evaluate the path using `parameter`, (between 0. and 1.) and output the interpolated values.

### `evallength length-parameter`

Evaluate the path using `length-parameter`

Evaluate the path using the `length-parameter` (between 0 and `pathlength`) and output the interpolated values.

### `evaltime time`

Evaluate the path using `time`

Evaluate the path using `time` (between 0 and `duration`) and output the interpolated values.

### `gethandle index`

Get handle values at `index`

Get handle values at `index` and output through the right (dumpout) outlet.

### `getpoint index`

Get point values at `index`

Get point values at `index` and output through the right (dumpout) outlet.

### `insert index time x y z scale-x? scale-y? scale-z? quat-x? quat-y? quat-z? quat-w?`

Insert a new point at `index`

### `next`

Advance to next point

Advance the path animation to the next point.

### `prev`

Rewind to previous point

Rewind the path animation to the previous point

### `setquat index x y z w`

Set quaternion orientation values at `index`

TEXT_HERE

### `setrotate index angle x y z`

Set angle-axis orientation orientation values at `index`

TEXT_HERE

### `setrotatexyz index x y z`

Set euler orientation orientation values at `index`

TEXT_HERE

### `setscale index x y z`

Set scale values at `index`

TEXT_HERE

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

### automatic `(int, get/set)`

*Automatic*

Enable automatic animation

Enable automatic animation notifications from the attached render context (default = 1).

### closed `(int, get)`

*Closed*

Indicates a closed path

Indicates the path is closed (first and last points are equal).

### drawpath `(symbol, get/set)`

*Draw Path*

Name of `jit.gl.path` object

Name of a `jit.gl.path` object used to draw this path.

### drawto `(symbol, get/set)`

*Drawto*

Assign to named drawing context.

Assign to the named drawing context, allowing for updates to be received automatically.

### duration `(float, get)`

*Duration*

Path duration in seconds

Path duration in seconds (default = 0.)

### endreport `(int, get/set)`

*End Report*

Enable animation end reporting

Enable animation end reporting (default = 0). The symbol `endnotify` is sent out the dumpout when the animation ends. Only valid if `loop`= 0.

### evalquat `(int, get/set)`

*Eval Quat*

Output evaluated quaternion values

Output evaluated quaternion values (default = 0). Adding orientation values to the path enables.

### evalreport `(int, get/set)`

*Eval Report*

Enable/disable evaluation parameter reporting

Enable/disable the evaluation parameter reporting out the dumpout (default = 0). The report is a 3 element list where each element represents the current evaluation parameters as 0 to 1, 0 to duration, and 0 to length, in that order.

### evalscale `(int, get/set)`

*Eval Scale*

Output evaluated scale values

Output evaluated scale values (default = 0). Adding scale	values to the path enables.

### fixed_delta `(float, get/set)`

*Fixed Delta Time*

Lock animation to a fixed rate

Locks the delta time value used when animating, in seconds (default = 0). When non-zero, updates are calculated using this value, rather than the actual time between frames. Useful for non realtime frame capture. If non-zero will override that of the bound `jit.world` `fixed_delta` value.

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

### loopreport `(int, get/set)`

*Loop Report*

Enable animation loop reporting

Enable animation loop reporting (default = 0). The symbol `loopnotify` is sent out the dumpout when the animation loops. Only valid if `loop` is not 0.

### name `(symbol, get/set)`

*Name*

Instance name

Specifies the name of the instance (default = UID).

### play `(int, get/set)`

*Play*

Enable path animation

Enable path animation (default = 0).

### pointcount `(int, get)`

*Point Count*

Number of path points

Number of path points (default = 0).

### position `(float, size 3, get)`

*Position*

Current path position

Current path position (default = 0. 0. 0.).

### quat `(float, size 4, get)`

*Quat*

Current path quaternion orientation

Current path quaternion orientation (default = 0. 0. 0. 1.)

### rate `(float, get/set)`

*Rate*

Animation rate value

Animation rate value (default = 1.)

### scale `(float, size 3, get)`

*Scale*

Current path scale value

Current path scale value (default = 1. 1. 1.).

### shortestrot `(int, get/set)`

*Shortest Rotation*

Use the shortest path between rotations

Use the shortest path between rotations (default = 1).

### targetname `(symbol, get/set)`

*Target Name*

Name of target object

The name of the target object that should be either an OpenGL object, or a `jit.anim.node` object.

### time `(float, get/set)`

*Time*

Current path time value

Current path time value (default = 0.)

### timemode `(symbol, get/set)`

*Time Mode*

Determine how time values added to path

Determine how time values added to the path (default = relative).

Values:
- `absolute` — Time value is set to argument
- `relative` — Time value is set to argument plus previous time value

## See Also

- [jit.anim.drive](jit.anim.drive.md)
- [jit.anim.path](jit.anim.path.md)
- [jit.path](jit.path.md)
- [jit.gl.path](jit.gl.path.md)
