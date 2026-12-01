# mc.stutter~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Signal capture buffer for granular playback (multichannel)

The `stutter~` object keeps a history of its signal input (left inlet). Upon receiving an int (left inlet), it copies that number of the most recently received samples to another playback buffer. This buffer may be cycled through by its phase, 0-1 (right inlet). On receiving a `bang` (left inlet) or a trigger signal (middle inlet), the last integer number of samples are copied to the playback buffer.

**Tags:** MSP, MSP Sampling

## Inlets

- **0** (signal): (signal) Memory Input
- **1** (signal): (signal) Trigger
- **2** (signal): (signal) Playback Input 1

## Outlets

- **0** (signal): (signal) Playback Output 1

## Arguments

### max-buffer-length `int`

Maximum buffer length

The maximum buffer length, in samples. This determines the memory size of the record buffer. Parts of the record buffer are copied to the playback buffer when the object is triggered.

### initial-buffer-size `int`

Initial buffer length

The initial buffer size, in samples, to copy from the record to the playback buffer upon receiving a trigger.

### trigger-polarity `int`

Trigger polarity

The polarity to use for accepting a trigger signal in the middle inlet. If the argument is greater than 0, `stutter~` accepts a positive trigger; otherwise `stutter~` accepts a negative trigger.

### number-of-copied-samples `int`

Number of samples copied from record to playback

The number of samples which are copied from the record buffer to the playback buffer each iteration of the perform loop (the signal vector size). A larger value will decrease the `stutter~` object's memory requirements and increase the CPU requirements.

### number-of-outputs `int` *(optional)*

Number of signal outlets

An optional fifth argument allows you to specify multiple independent signal outputs the `stutter~` object will use when playing back from the playback buffer. The default is 1, and the maximum is 30. The number of phase signal inputs to the `stutter~` object is also determined by this argument.

## Messages

### `bang`

Copy last buffer to the playback buffer

In left inlet: A `bang` causes the last buffer of recorded samples to be copied to the playback buffer. You can use a `bang` instead of or in conjunction with the middle inlet trigger signal.

### `int playback-buffer-size`

Set the playback buffer size

In left inlet: Specifies the size (in samples) of the playback buffer. This can be any number up to the maximum memory determined by the first argument to `stutter~`.

### `ampvar random-amplitude-variation`

Set random amplitude variation in signal output

The word `ampvar`, followed by a float, specifies a random amplitude variation in the output signal(s). The default is 0 (no variation).

### `clear`

Clear the object's sample memory

Clears the object's sample memory.

### `dropout drop-out-chance`

Set the percentage chance of dropout on playback

The word `dropout`, followed by a float, determines the percentage chance of a playback signal dropping out (i.e. 'gapping' or not playing). The default is 0 (no gapping).

### `maxsize max-buffer-size`

Set the maximum buffer size

The word `maxsize`, followed by a number, sets the maximum buffer size, in samples.

### `polarity trigger-polarity`

Change the trigger polarity

The word `polarity`, followed by a zero or one, changes the trigger polarity of `stutter~` to negative or positive, respectively.

### `print`

Print all parameter settings to the Max Console

The word `print` will cause the object to print a detailed listing of all of its parameter settings within the Max Console.

### `repeat repeat-chance`

Set the percentage chance of repeat on playback

The word `repeat`, followed by a float, determines the percentage change of the record buffer not being copied to the playback buffer so that the previous playback buffer is repeated. The default is 0 (no repeat).

### `setbuf buffer-name sample-offset channel-number`

Copy samples to a named `buffer~` object

The word `setbuf`, followed by arguments for a buffer name, a sample offset, and a channel, copies the specified samples to the named `buffer~` object. Note: `stutter~` always uses its internal buffer as the playback buffer; the copied samples can be sent to a named `buffer~` object for use in some other way, if desired. The time required to move the specified amount of memory to the buffer is n/m, there n is the number of samples being copied and m is the fourth argument to the `stutter~` object.

### `signal`

Function depends on inlet

In left inlet: Signals coming into the left inlet are stored in a record buffer, where they can be copied into a playback buffer and used as a playback source. In middle inlet: Accepts a trigger signal, which can be specified to be positive or negative. When the signal changes polarity in the correct direction, samples recorded from the left inlet are copied to the playback buffer. In right and successive inlets: A phase signal input in the range of 0-1 for each inlet controls the output speed of the playback buffer for that inlet. The number of phase inlets in a `stutter~` object is set using the fifth argument; the default is a single inlet. Specifying multiple phase inlets allows you to specify multiple playback points in the sampled buffer.

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## See Also

- [buffer~](buffer~.md)
- [phasor~](phasor~.md)
- [record~](record~.md)
