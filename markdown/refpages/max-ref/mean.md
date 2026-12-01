# mean

**Module:** max · **Category:** Math

> Calculate a running average

Calculates the mean (average) of all the numbers it has received and outputs it.

**Tags:** Max, math

## Inlets

- **0** (int/float/list): (int/float/list) Numbers to be averaged

## Outlets

- **0** (float): (float) Mean value
- **1** (int): (int) Sample size

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output previous calculation

Sends out the previous output (the stored average value).

### `int input`

Calculate and cause output

The number is added to the sum of all numbers received up to that point, and the mean is sent out.

### `float input`

Calculate and cause output

The number is added to the sum of all numbers received up to that point, and the mean is sent out.

### `list input`

Calculate mean of list elements

The numbers in the list are added together, the sum is divided by the number of items in the list, and the mean is sent out. All previously received numbers are cleared from memory.

### `clear`

Clear previous values

Resets the stored and calculated contents of the object to zero.

## See Also

- [accum](accum.md)
- [anal](anal.md)
- [bag](bag.md)
- [histo](histo.md)
- [prob](prob.md)
