# live.push

> Configuration of Push 2 and 3

**live.push** allows a Max for Live device to override the settings of a connected Push instrument. The Push settings are only overridden if the Max for Live device containing live.push is selected, or if the device is the first in the device chain. This behavior can be configured with the **play_usage** attribute.

**Tags:** Live API Objects Push, Live API Objects

## Inlets

- **0**: messages in

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Attributes

### play_flat_zone `(int, get/set)`

*In tune width*

Width of pad that is in tune.

Width of pad that is in tune (mm), -1 means use value set on Push. Only works for a Push with expressive pads.

### play_in_tune_location `(symbol, get/set)`

*In tune location*

In Tune Location

When the In Tune Location is set to Finger, the location where you initially set your finger will have zero pitch bend. For example, if you place your finger on the right side of a pad, the pitch remains in tune until you slide your finger horizontally to initiate the pitch bend. When the In Tune Location is set to Pad, wherever you place your finger on the pad determines the initial pitch bend, with zero pitch bend at the center of the pad. Only works for a Push with expressive pads, if the Push's Expression Mode is set to MPE.

Values:
- `default` — Use the value set on Push
- `finger` — Wherever the musician places their finger on the pad initially
- `pad` — The middle of the pad

### play_note_colors `(symbol, size 128, get/set)`

*Note colors*

Colors of notes

A list of up to 128 symbols that will be used as colors for each MIDI note if **play_pad_map** is **serial**. The first color will be used for MIDI note 0, the second for MIDI note 1, and so on. If there are fewer than 128 symbols, the given symbols will repeat. It is important to note that the positioning of MIDI notes on matrix pads can change according to the user-selected layout and the octave up and down buttons on Push, so the assigned colors do not necessarily correspond to a specific pad. Three symbols have special meanings: scale_base_note - uses whatever color Push uses normally for the scale base note, currently the track's color scale_note - uses whatever color Push uses normally for a note that's in the scale, but not the base note, currently white non_scale_note - uses whatever color Push uses normally for a note that's not in the scale, currently black (off) The other possible symbols are specific colors: orange_one, orange_one_shade, orange_one_shade_two, brown_two, brown_two_shade, brown_two_shade_two, yellow_highlight, purple, ocean, deep_ocean, sky, green_green, green_green_shade, red_red, red_red_shade, red_red_shade_two, blue_blue, light_grey, dark_grey, black, white

### play_pad_map `(symbol, get/set)`

*Pad map*

Pad MIDI note mapping

Controls how MIDI notes are distributed over the pads. In both **scale** and **serial** modes, the user can cycle through layouts with the Push Layout button allowing quick access to macro variations and note sequencing.

Values:
- `scale` — Pad notes follow scale
- `serial` — Pad notes ignore scale

### play_slide_height `(int, get/set)`

*Slide height*

Height of pad with slide expression (mm).

Height of pad with slide expression (mm), -1 means use value set on Push, values less than 10mm rounded up to 10mm. Only works for a Push with expressive pads.

### play_usage `(symbol, get/set)`

*When to use*

When to use the **play_** attributes

When to use the values of the attributes preceded with **play_** to override Push, taking into account potential other devices that use live.push.

Values:
- `never` — Never override Push behavior
- `first_or_selected` — Override Push if device is first in the chain or device is selected
- `first` — Override Push if device is first in the chain

## See Also

- [live.banks](live.banks.md)
