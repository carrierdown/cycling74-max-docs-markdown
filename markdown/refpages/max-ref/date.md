# date

**Module:** max · **Category:** System

> Report current date and time

Reports the current date, time, or the number of 1/60th-second ticks since startup.

**Tags:** Max, System

## Inlets

- **0**: date, time, or ticks Message

## Outlets

- **0**: Date (Month/Day/Year)
- **1**: Time (Hour/Minute/Second)
- **2**: Ticks (1/60th Second)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `date`

Output the current date

Outputs the current date as a list (month/day/year) out the left outlet.

### `ticks`

Output the tick count

Outputs the current value of Ticks (the number of 1/60ths of a second since system startup) out the right outlet.

### `time`

Output the current time

Outputs the current time as a list (military hours/minutes/seconds) out the middle outlet.

## See Also

- [clocker](clocker.md)
- [timer](timer.md)
