# live.modulate~

**Module:** m4l · **Category:** Live MSP Objects

> Modulate Ableton Live and Max for Live Parameters

The `live.modulate~` object enables you to modulate the value of Live parameters in realtime using signal objects. To understand more about Live's parameters, look up the DeviceParameter Object Class in the [Live Object Model](m4l/live_api_overview).

`live.modulate~` modulates a valid Live parameter by sending an identifier such as `id 3` to the right inlet. A signal to the left inlet within the range -1 to 1 modulates that parameter. The input range is mapped to the full range of the mapped parameter. This means that for a 'bipolar' parameter, a signal value of 1 will modulate the current base value by the maximum - minimum. For example, if the current value is 50 and the minimum and maximum are 0 and 100 respectively and the modulation signal is 1, the resulting modulated value would be 50 + 100. The result is then clamped to the minimum and maximum. For unipolar parameters, the input range of -1 to 1 is interpreted as a percentage of the range between the minimum and current value. For example, if the minimum is 0 and the current value is 50, a modulation signal value of 0.0 would result in a modulated parameter value of 25 (halfway between the current and minimum). A modulation signal value of -1 would result in a modulated parameter value of 0. See the `live.modulate~` help patch for more information on how scaling and parameter modulation types work together to change the behaviour of the object. In this sense, it is similar to `live.remote~`, however, `live.modulate~` does not take over control of the parameter it is modulating. Instead, the current value acts as a 'nominal' reference point that can be changed, with the input signal applying an offset to that reference. To stop modulating a parameter, send an `id 0` message to the right inlet of `live.modulate~`.

**Tags:** Live, Live MSP Objects

## Inlets

- **0**: value (signal/float) clipped to [-1, 1]
- **1**: id in

## Outlets

- **0**: status

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int value`

Send a value to the selected Live Parameter

An integer number value received in the left inlet will be applied to the selected Live parameter (DeviceParameter Object), if any, at the beginning of the next audio buffer, or at the end of a pending ramp (see `smoothing`).

### `float value`

Send a decimal value to the selected Live Parameter

A floating point number value received in the left inlet will be applied to the selected Live parameter (DeviceParameter Object), if any, at the beginning of the next audio buffer, or at the end of a pending ramp (see `smoothing`).

### `list target-value delta-time`

Start a ramp

Start a ramp with a list of two floats, similar to the `line~` object. Sending in “1 500” means that the value 1 will be reached in 500 ms, starting at the current value. New ramps will always override the current ramp, so if you want to cut short a ramp, send another value.

### `getid`

Report the mapped object's id

The mapped object's id is sent from the outlet, preceded by the word `id`. If there is no mapped object, `id 0` will be sent.

### `id parameter id`

Set the Live object using it's `id *nn*`

In right inlet: Sets the selected Live object. The message has no effect if the id is not a parameter (DeviceParameter Object).

### `signal`

Send signal values to the selected Live Parameter

Signal input values received in the left inlet will be applied to the selected parameter (DeviceParameter Object), if any, in realtime.

## Attributes

### depth `(float, get/set)`

*Depth [0., 1.]*

Depth constrains the modulation range

The `live.modulate~` object has an input range of -1 to 1 which maps onto the full range of the modulated parameter. You can control the depth of the modulation with the depth attribute. In other words, you can constrain the modulation to a smaller amount than the full range, expressed as a depth amount between 0 and 1.

### smoothing `(float, get/set)`

*Smoothing (ms)*

Smoothing (ms) downsamples the input signal

Set the ramp time that is used for each incoming event. This also performs an automatic downsampling of any signal you send in. For example, a smoothing value of 1 ms will downsample the signal to 1 ms and send ramp events which output a linear approximation of the initial signal. This attribute defaults to 1 ms.

## See Also

- [JS API](JS API.md)
- [m4l/live_api_overview](m4l/live_api_overview.md)
- [m4l/live_api](m4l/live_api.md)
- [Live Object Model](Live Object Model.md)
- [live.remote~](live.remote~.md)
- [live.object](live.object.md)
- [live.path](live.path.md)
- [live.map](live.map.md)
- [live.observer](live.observer.md)
