# jit.bsort

**Module:** jit · **Category:** Jitter Analysis

> Bubble sort

Performs a bubble sort on an incoming matrix, sorting the cells in ascending order.

**Tags:** Jitter, Jitter Analysis

## Inlets

- **0** (matrix): in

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

### dimmode `(int, get/set)`

*Dimension to Sort Across*

Select dimension to sort

Sorts along the dimension specified the integer (0 or 1)

### maxiter `(int, get/set)`

*Maximum Iterations*

Maximum search iterations

The maximum number of search iterations (default = -1). A value of -1 sets the search iterations based on the matrix size.

### planemode `(int, get/set)`

*Plane to Sort*

Sorting plane

Sorts cells based on the values contained in the plane specified by the *planemode* 0-(planecount-1)

### summode `(int, get/set)`

*Sum of Plane Sorting*

Summing flag

Summing flag (default = 0) When the flag is set, sorting is based on the sum of the planes.

## See Also

- [jit.3m](jit.3m.md)
- [jit.histogram](jit.histogram.md)
