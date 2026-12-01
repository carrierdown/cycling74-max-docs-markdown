---
title: "MC Visualization and Probing"
---

# MC Visualization and Probing

Multichannel signals can be visualized using the following objects:

- [meter~](/reference/meter~) - standard LED-like metering
- [levelmeter~](/reference/levelmeter~) - VU metering
- [number~](/reference/number~) - displays the numerical value a signal
- [scope~](/reference/scope~) - oscilliscope-like signal display
- [spectroscope~](/reference/spectroscope~) - displays the spectral content of a signal

## Selecting a Display Channel

The [number~](/reference/number~), [levelmeter~](/reference/levelmeter~), [scope~](/reference/scope~) and [spectroscope~](/reference/spectroscope~) objects will adapt to show all multichannel signals, but will only display or foreground one channel at a time. Use the *channel display selector* to bring one of the channels into focus.

- Click on one of the channel display selector indicators to switch to the chosen channel.

![](../../userguide/images/475dc244f3a233826958917b7f94f277_932.webp)

The [scope~](/reference/scope~) and [levelmeter~](/reference/levelmeter~) objects have an *inactivealpha* attribute that controls the relative brightness of unselected channels.

![](../../userguide/images/67aa7946a163fdd0b7e2e982bb3da609_946.webp)

## Signal Probing

The Signal Probe works with MC signals.

- Enable *Signal Probe* in the *Debug* menu
- Move the cursor over a multi-channel patch cord to view the signals it contains:

![](../../userguide/images/89718e7849a1e43b7a923aab1afe93f3_738.webp)

- Press the *down-arrow key* to switch to one of the alternative displays:

![](../../userguide/images/859409c45bac2efed78fbfd68705eb2b_772.webp)
