# filtergraph~

**Module:** msp · **Category:** MSP U/I

> Filter editor

Use the `filtergraph~` object to generate filter coefficients for the `biquad~` or `cascade~` objects with a graphical interface.

The horizontal axis of the `filtergraph~` object's display represents frequency and the vertical axis represents amplitude. The curve displayed reflects the frequency response of the current filter model. The frequency response is the amount that the filter amplifies or attenuates the frequencies present in an audio signal. The `biquad~` (or `cascade~`) objects do the actual filtering based on the coefficients that `filtergraph~` provides. The cutoff frequency (or center frequency) is the focal frequency of a given filter's activity. Its specific meaning is different for each filter type, but it can generally be identified as a transitional point (or center of a peak/trough) in the graph's amplitude curve. It is marked in the display by a colored rectangle whose width corresponds to the bandwidth of the filter. The bandwidth (the transitional band in Hz) is the principal range of a filter's effect, centered on the cutoff frequency. The edges of a filter's bandwidth are located where the frequency response has a 3dB change in amplitude from the cutoff or center frequency. Q (also known as resonance) describes filter "width" as the ratio of the center/cutoff frequency to the bandwidth. Using Q instead of bandwidth lets us move the center/cutoff frequency while keeping a constant bandwidth across octaves. The Q parameter for shelving filters is often called S (or slope), although it is ostensibly the same as Q. The filter's gain is the linear amplitude at the center or cutoff frequency. The interpretation of the gain parameter depends somewhat on the type of filter. The gain may also affect a shelf or large region of the filter's response.

**Tags:** MSP, MSP U/I

## Inlets

- **0** (float): a0 coefficient
- **1** (float): a1 coefficient
- **2** (float): a2 coefficient
- **3** (float): b1 coefficient
- **4** (float): b2 coefficient
- **5** (float): Cutoff or Center Frequency
- **6** (float): Gain (Linear)
- **7** (float): Q (Resonance) or S (Slope)

## Outlets

- **0** (list): List of Filter Coefficients
- **1** (float): Frequency Out
- **2** (float): Gain (Linear) Out
- **3** (float): Q (Resonance) or S (Slope) Out
- **4** (float): Bandwidth Out
- **5** (list): Query Result (amp, phase)
- **6** (int): Filter Index Out

## Messages

### `bang`

Report internally-stored biquad coefficients

In left inlet: In display mode, `bang` causes the `filtergraph~` object to send its internally-stored biquad coefficients out the leftmost outlet. In the interactive filter modes, `bang` additionally causes the current filter parameters to be sent out their respective outlets (see Output).

### `int filter-parameter`

Function depends on inlet

All `int` values are converted to `float`. In 1st-5th inlets: When in display mode, a float in one of the first five inlets changes the current value of the corresponding biquad~ filter coefficient (a0, a1, a2, b1, and b2, respectively) for the selected filter in the UI, recalculates the filter's frequency response based on these coefficients and causes a list of the current filter coefficients to be output from the leftmost outlet. In 6th inlet: Sets the center or cutoff frequency parameter for the selected filter in the UI and causes output. In 7th inlet: Sets the gain parameter for the selected filter in the UI and causes output. In 8th inlet: Sets the Q (resonance) or S (slope) parameter for the selected filter in the UI and causes output. Note: Input to any one of the inlets will recalculate the current selected filter in the UI's graph and trigger the output.

### `float filter-parameter`

Function depends on inlet

In 1st-5th inlets: When in display mode, a float in one of the first five inlets changes the current value of the corresponding biquad~ filter coefficient (a0, a1, a2, b1, and b2, respectively), recalculates the filter's frequency response based on these coefficients and causes a list of the current filter coefficients to be output from the leftmost outlet. In 6th inlet: Sets the center or cutoff frequency parameter for the filter and causes output. In 7th inlet: Sets the gain parameter for the filter and causes output. In 8th inlet: Sets the Q (resonance) or S (slope) parameter for the filter and causes output. Note: Input to any one of the inlets will recalculate the current filter's graph and trigger the output.

### `list a0 a1 a2 b1 b2`

Function depends on inlet

In left inlet: A list of five float values which correspond to `biquad~` filter coefficients sets the `filtergraph~` object's internal values for these coefficients and causes the object to output the list out its left outlet. If `filtergraph~` is in display mode, it will display the frequency response of the filter obtained from these coefficients. If more than five values are sent, they are interpreted as sets of cascaded biquad coefficients (see the `cascade` message). in 6th inlet: A list of three values which correspond to center/cutoff frequency, gain and Q/S (resonance/slope), sets these values, recalculates the new filter coefficients and causes output. This is equivalent to the `params` message.

### `anything messages`

Allows for backwards compatibility with obsolete messages

Allows for backwards compatibility with these obsolete messages: `gainlpass`, `gainhpass`, `gainbpass`, `gainbstop`, `rgbcolor`, `freq`, `gain`, `Q`, `fconstrain`, `aconstrain`, `qconstrain`, `lin`, `log`, `log2`, `scale`, `amp`, `phase`, and `spectrum`.

### `allpass center-frequency gain Q`

Set the filter type to allpass mode

In left inlet: The word `allpass` sets the filter type of the `filtergraph~` object to allpass mode.It is equivalent to the `mode 9` message. The frequency response of the filter is based on three parameters: cf (center frequency, or cutoff frequency) gain, and Q (resonance), although only the gain parameter has an effect on the amplitude response. An allpass filter is designed to modify the phase response (use the `phasespect 1` message to view the phase response).

### `analog analog-filter-prototype`

Enable analog filter prototype for bandpass/peaknotch filters

In left inlet: The word `analog`, followed by a `0` or `1`, toggles the analog filter prototype parameter for the bandpass, and peaknotch filters. Unlike the standard digital versions, these "imitation analog" filters do not have a notch at the nyquist frequency, and thus imitate the response of a analog filter. The imitation analog filters are slightly more computationally expensive, so this option is set to 0 (disabled) by default.

### `bandpass center-frequency gain Q`

Set the filter type to bandpass mode

In left inlet: The word `bandpass` sets the filter type of the `filtergraph~` object to bandpass mode. It is equivalent to the `mode 3` message. The frequency response of the filter is based on three parameters: cf (center frequency) gain, and Q (resonance).

### `bandstop cutoff-frequency gain Q`

Set the filter type to bandstop mode

In left inlet: The word `bandstop` sets the filter type of the `filtergraph~` object to bandstop mode. It is equivalent to the `mode 4` message. The frequency response of the filter is based on three parameters: cf (center frequency) gain, and Q (resonance).

### `cascade filter-coefficient-list`

Set the filter to cascade display mode

In left inlet: The `cascade` message works in display mode only. The word `cascade`, followed by up to 24 groups of five float values corresponding to filter coefficients, will display a composite filter response which shows the multiplication of a group of biquad filters in cascade.

### `constraints filter-index minimum-frequency maximum-frequency minimum-gain maximum-gain minimum-Q maximum-Q`

Constrain the frequency, amplitude and Q values within a specified range

In left inlet: The word `constraints`, followed by seven numbers, allows you to constrain the frequency, amplitude and Q values within the specified ranges. This is useful to constrain values obtained by clicking and dragging. The first number should be an integer, and it specified the filter number whose constraints will be set. The remaining six numbers are floating-point values which set the minimum and maximum frequency values, the minimum and maximum amplitude values, and the minimum and maximum Q values, respectively. Specifying constraint values of zero will remove the constraints for that value. The `constrints` message causes the filter coefficients to be output.

### `dictionary dictionary-name`

Use a `filterdesign` dictionary's filter coefficients

The word `dictionary`, followed by a symbol that references a named `filterdesign` object dictionary, will cause the `filtergraph~` object to use the dictionary values for filter coefficients.

### `display filter-type`

Set the display-only mode for the `filtergraph~`.

In left inlet: The word `display` sets the filter type of the `filtergraph~` object to display only. It is equivalent to the `mode 0` message. In display mode, `filtergraph~` simply displays the frequency response for a set of five `biquad~` filter coefficients.

### `displaydot mousable-bandwidth-display`

Enable display of the mousable bandwidth region in display mode

In left inlet: The `displaydot` message, followed by a `0` or `1`, toggles the display of the mousable bandwidth region when `filtergraph~` is in display mode. This allows you to use `filtergraph~` as an interface to design and display your own filter algorithms. The default is disabled (by default, display mode functions uniquely as a display).

### `flat filter-indices`

Enable flat response (no resonance for filtering)

The word `flat`, followed by a list that specifies the indices of filters in a multifilter array, will set the designated filters to flat response (i.e. no resonance for filtering) The changes made to the filters vary depending on filter type: Lowpass and highpass filters: Q values set to 0.707, and gain coefficients are set to 1. (0dB) Band pass and band stop filters are ignored. All other filter types: The gain coefficients are set to 1. (0dB)

### `gainmode gain-parameter`

Set gain parameter for the lowpass, highpass, bandpass, and bandstop filters

In left inlet: The word `gainmode`, followed by a `0` or `1`, toggles the gain parameter for the lowpass, highpass, bandpass, and bandstop filters. The traditional definitions of these filters have a fixed gain of 1.0, but by gain-enabling them, their amplitude response can be scaled without the additional use of a signal multiply at the filters output.The default is 0 (disabled).

### `highorder a/b-grouped-filter-coefficients`

Display the response of an nth order filter

The `highorder` message works in display mode only. The word `highorder`, followed by a list of n groups of biquad filter "a" coefficients and n-1 groups of biquad filter "b" coefficients, will display the response of an nth order filter.

### `highpass cutoff-frequency gain Q`

Set the filter to highpass mode

In left inlet: The word `highpass` sets the filter type of the `filtergraph~` object to highpass mode.It is equivalent to the `mode 2` message. The frequency response of the filter is based on three parameters: cf (cutoff frequency) gain, and Q (resonance) or S (slope - used for the shelving filters).

### `highshelf cutoff-frequency gain slope`

Set the filter to highshelf mode

In left inlet: The word `highshelf` sets the filter type of the `filtergraph~` object to highshelf mode.It is equivalent to the `mode 7` message. The frequency response of the filter is based on three parameters: cf (cutoff frequency) gain, and S (slope).

### `lowpass cutoff-frequency gain Q`

Set the filter to lowpass mode

In left inlet: The word `lowpass` sets the filter type of the `filtergraph~` object to lowpass mode.It is equivalent to the `mode 1` message. The frequency response of the filter is based on three parameters: cf (center frequency, or cutoff frequency) gain, and Q (resonance).

### `lowshelf center-frequency gain slope`

Set the filter to lowshelf mode

In left inlet: The word `lowshelf` sets the filter type of the `filtergraph~` object to lowshelf mode.It is equivalent to the `mode 6` message. The frequency response of the filter is based on three parameters: cf (center frequency, or cutoff frequency) gain, and S (slope).

### `markers frequency-value-markers`

Display frequency values

In left inlet: The word `markers`, followed by a list of up to 64 frequency values will place visual markers (vertical lines) at these frequencies behind the graph. The `markers` message will set the markers used for both linear and logarithmic frequency displays.

### `mode filter-type`

Set the filter type

In left inlet: The word `mode`, followed by a number from 0-9, sets the current filter type. The numbers and associated filter types are. Number - Filter type 0 - display only 1 - lowpass 2 - highpass 3 - bandpass 4 - bandstop 5 - peaknotch 6 - lowshelf 7 - highshelf 8 - resonant 9 - allpass In display mode, `filtergraph~` displays the frequency response for a set of five `biquad~` filter coefficients. In the other modes, it graphs the frequency response of a filter based on three parameters: cf (center frequency, or cutoff frequency) gain, and Q (resonance) or S (slope - used for the shelving filters).

### `(mouse)`

Click and drag to change the filter parameters

You can change the filter parameters by clicking and dragging on the `filtergraph~` object's display. By default, horizontal mouse dragging is mapped to cutoff frequency, and vertical mouse movement is mapped to gain (if `gainmode` is enabled). If the cursor is located directly over the edge of a filter band, however, the band rectangle is highlighted, indicating that clicking and dragging will map x-axis movement to adjust filter bandwidth instead of cutoff frequency.. If multiple bandwidth regions are overlapping, you can cycle through them by double-clicking on the topmost one. This is useful for accessing smaller bandwidth regions that might be otherwise "covered" by a larger region.

### `options filter-number filter-mode gain-enable-flag analog-filter-prototype-flag interactive-filter-mode-flag`

Set filter-specific options

In left inlet: The word `options`, followed by five integers, allows you to set the filter-specific options for a given filter. The first number specifies the filter whose options will be set. The remaining four integers set the filter mode (`mode` message) gain-enabling flag (`gainmode` message), analog filter prototype flag (`analog` message) and interactive filter mode flag (`displaydot` message), respectively. The `options` message causes the filter coefficients to be re-evaluated and output.

### `params filter-index frequency gain Q`

Set filter parameters for the current filter and trigger output

In left inlet: The word `params`, when followed by three numbers specifying frequency, gain and Q, sets the filter parameters for the currently selected filter and triggers output. When followed by four numbers specifying filter number, frequency, gain and Q, this messages sets the filter parameters for the filter indicated and causes output.

### `peaknotch center-frequency gain Q`

Set the filter type to peaknotch mode

In left inlet: The word `peaknotch` sets the filter type of the `filtergraph~` object to peaknotch mode.It is equivalent to the `mode 5` message. The frequency response of the filter is based on three parameters: cf (center frequency, or cutoff frequency) gain, and Q (resonance).

### `query frequency`

Report amplitude and phase response for a specified frequency

In left inlet: The word `query`, followed by a float value, will cause the amplitude and phase response of the graph at that frequency to be sent out the sixth outlet of the `filtergraph~` object as a list.

### `resonant center-frequency gain Q`

Set the filter type to resonant bandpass mode

In left inlet: The word `resonant` sets the filter type of the `filtergraph~` object to resonant mode (resonant bandpass filter). It is equivalent to the `mode 8` message. The frequency response of the filter is based on three parameters: cf (center frequency) gain, and Q (resonance).

### `selectfilt filter-index`

Highlights a specific filter

Highlights a specific filter in the UI. To switch to a filter to edit it, use `whichfilt`.

### `set a0/center frequency a1/gain a2/Q b1 b2`

Function depends on inlet

In left inlet: The word `set`, followed by a list of five int values which correspond to `biquad~` filter coefficients, sets the `filtergraph~` object's internal values for these coefficients but does not cause output. If `filtergraph~` is in display mode, it will display the frequency response of the filter obtained from these coefficients. in 6th inlet: A list of three values which correspond respectively to center/cutoff frequency, gain and Q/S (resonance/slope), sets these values, recalculates the new filter coefficients but does not cause output. In display mode this message has no effect.

### `setconstraints filter-index minimum-frequency maximum-frequency minimum-gain maximum-gain minimum-Q maximum-Q`

Constrain filter values within a specified range without causing output

In left inlet: The word `setconstraints`, followed by seven numbers, allows you to set the frequency, amplitude and Q constraint values within the specified ranges without causing output. This is useful to constrain values obtained by clicking and dragging. The first number should be an integer, and it specified the filter number whose constraints will be set. The remaining six numbers are floating-point values which set the minimum frequency, maximum frequency, minimum amplitude, maximum amplitude, minimum Q and maximum Q, respectively. Specifying constraint values of zero will remove the constraints for that value.

### `setfilter filter number`

Select a filter in a multiple filter array

In left inlet: The word `setfilter`, followed by a number, specifies the filter, by number, which is the currently selected filter in a multiple filter array. Filters are numbered from 0.

### `setoptions filter-number filter-mode gain-enable-flag analog-filter-prototype-flag interactive-filter-mode-flag`

Set filter-specific options without causing output

In left inlet: The word `setoptions`, followed by five integers, allows you to set the filter-specific options for a given filter without triggering output. The first number specifies the filter whose options will be set (filters are numbered from 0). The remaining four integers set the filter mode (`mode` message) gain-enabling flag (`gainmode` message), analog filter prototype flag (`analog` message) and interactive filter mode flag (`displaydot` message), respectively.

### `setparams filter-index frequency gain Q`

Set filter parameters for the current filter without causing output

In left inlet: The word `setparams`, when followed by three numbers specifying frequency, gain and Q, sets the filter parameters for the currently selected filter without triggering output. When followed by four numbers specifying filter number, frequency, gain and Q, this messages sets the filter parameters for the filter indicated, without triggering output.

### `whichfilt filter-index`

Specify a currently edited filter without display highlighting

Selects a specific filter as the one actively being edited (without highlighting it in the display).

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### autoout `(int, get/set)`

*Output Coefficients on Load*

Coefficient output on load enable

Toggles the output of coefficients on load.

Default: `0`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color in RGBA format.

### bordercolor `(atom, get/set)`

TEXT_HERE

### bwidthcolor `(atom, get/set)`

TEXT_HERE

### curvecolor `(float, size 4, get/set)`

*Curve Color*

Curve Color

Sets the curve color in RGBA format. The `curvecolor` attribute is mapped to the `color` style color.

### dbdisplay `(int, get/set)`

*DeciBel Display*

Display numerical values for gain in db with small ticks on the right side

Toggles db gain value display.

Default: `1`

### display_flat `(int, get/set)`

*Display Flat Sign*

Display Flat Sign

Toggles flat sign display.

Default: `1`

### domain `(float, size 2, get/set)`

*Frequency Display Range*

Span of frequencies displayed in Hz

Sets frequency display span.

Default: `20. 20000.`

### edit_Q `(float, get/set)`

*Q or S*

Q for the currently selected filter

Sets the bandwidth (Q) for the currently selected filter.

### edit_amp `(float, get/set)`

*Amplitude*

Amplitude for the currently selected filter

Sets the amplitude for the currently selected filter.

### edit_analog `(int, get/set)`

*Imitation Analog Flavor*

Analog filter prototype toggle for the currently selected filter

Toggles the analog filter prototype parameter for the currently selected filter when `filtergraph~` is in bandpass or peaknotch mode. For more information on analog filter mode, see the `analog` message listing above. For single filters, the filter type displayed by the `filtergraph~` object is the currently selected filter; when dealing with multiple filters, the currently selected filter is set using the `edit_filter` message (with the filters being numbered from 0).

### edit_displaydot `(int, get/set)`

*Interactive User Filter*

Mousable bandwidth region display toggle

Toggles the display of the mousable bandwidth region for the currently selected filter when `filtergraph~` is in display mode. For more information, see the `displaydot` message listing above. For single filters, the filter type displayed by the `filtergraph~` object is the currently selected filter; when dealing with multiple filters, the currently selected filter is set using the `edit_filter` message (with the filters being numbered from 0).

### edit_filter `(int, get/set)`

*Currently Selected Filter*

Filter edit select

Selects which filter to edit if nfilters is greater than 1. Filters are numbered from 0.

Default: `0`

Values:
- `0` — TEXT_HERE

### edit_freq `(float, get/set)`

*Frequency*

Center/cutoff frequency for the currently selected filter

Sets center/cutoff frequency for the currently selected filter.

### edit_gainmode `(int, get/set)`

*Gain-Enabled*

Enable gain parameter for the currently selected filter

Tggles the gain parameter for the currently selected filter.

### edit_maxQ `(atom, get/set)`

*Constrains Maximum Q*

Maximum Q of the currently selected filter

Sets the maximum Q of the currently selected filter.

### edit_maxamp `(atom, get/set)`

*Constrains Maximum Amplitude*

Maximum amplitude for the currently selected filter

Sets the maximum amplitude for the currently selected filter.

### edit_maxfreq `(atom, get/set)`

*Constrains Maximum Frequency*

Upper bound for the frequency of the currently selected filter

Sets the upper bound for the frequency of the currently selected filter.

### edit_minQ `(atom, get/set)`

*Constrains Minimum Q*

Minimum Q value for the currently selected filter

Sets the minimum bandwidth (Q) for the currently selected filter.

### edit_minamp `(atom, get/set)`

*Constrains Minimum Amplitude*

Minimum amplitude for the currently selected filter

Sets the minimum amplitude for the currently selected filter.

### edit_minfreq `(atom, get/set)`

*Constrains Minimum Frequency*

Minimum frequency for the currently selected filter

Sets the minimum frequency for the currently selected filter.

### edit_mode `(int, get/set)`

*Filter Type*

Response shape for the currently selected filter

Sets the response shape for the currently selected filter.

Values:
- `display` — None/arbitrary
- `lowpass` — Low frequencies pass, high frequencies attenuated
- `highpass` — High frequencies pass, low frequencies attenuated
- `bandpass` — A band of frequencies pass, everything else is attenuated
- `bandstop` — A band of frequencies are attenuated, everything else passes
- `peaknotch` — A band of frequencies is attenuated or boosted depending on the gain
- `lowshelf` — Low frequencies are attenuated or boosted depending on the gain
- `highshelf` — High frequencies are attenuated or boosted depending on the gain
- `resonant` — Another bandpass filter
- `allpass` — All frequencies pass through but the phase is affected

### fgcolor `(atom, get/set)`

TEXT_HERE

### fullspect `(int, get/set)`

*Full-Spectrum Display*

Full frequency spectrum enable

Display the full frequency spectrum from -Nyquist to +Nyquist.

Default: `0`

### hbwidthcolor `(atom, get/set)`

TEXT_HERE

### hcurvecolor `(float, size 4, get/set)`

*Selection Color*

Selection Color

Sets the selection color in RGBA format. The `hcurvecolor` attribute is mapped to the `selectioncolor` style color.

### hfgcolor `(atom, get/set)`

TEXT_HERE

### linmarkers `(float, size 64, get/set)`

*Markers When Displaying on a Linear Scale*

Marker positions for the linear frequency display

Marker positions for the linear frequency display. By default, the markers are set at ± SampleRate/4, SampleRate/2, and (3 * SampleRate)/4.

Default: `5512.5 11025. 16537.5`

### logamp `(int, get/set)`

*Amplitude Display*

Amplitude display

Sets the amplitude display mode.

Default: `1`

Values:
- `Linear` — Linear amplitude display
- `Logarithmic` — Log amplitude display

### logfreq `(int, get/set)`

*Frequency Display*

Frequency display

Sets the frequency display mode.

Default: `1`

Values:
- `Linear` — Linear frequency display
- `Logarithmic` — Log frequency display

### logmarkers `(float, size 64, get/set)`

*Markers When Displaying on a Log Scale*

Marker positions for the log frequency display

Marker positions for the log frequency display. By default, the markers are set at± 50Hz, 500Hz and 5kHz at 44.1kHz. These values correspond to ± 0.007124, 0.071238, and 0.712379 radians for any sample rate.

Default: `10. 100. 1000. 10000.`

### markercolor `(float, size 4, get/set)`

*Grid Color*

Grid Color

Sets the grid color in RGBA format. The `markercolor` attribute is mapped to the `elementcolor` style color.

### nfilters `(int, get/set)`

*Active Filter(s)*

Number of cascaded biquad filters displayed

Number of cascaded biquad filters displayed. The range is between 1 and 24. When using more than one filter, the output of the `filtergraph~` should be sent to a `cascade~` object instead of a `biquad~`.

Default: `1`

### numdisplay `(int, get/set)`

*Numerical Display*

Display numerical values for frequency, gain and Q while clicking and dragging the bandwidth rectangle with the mouse

Toggles numerical value display.

Default: `1`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

TEXT_HERE

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial values of parameters](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping). (default = 1).

Default: `1`

### phasespect `(int, get/set)`

*Display Phase Spectrum*

Display phase response instead of magnitude response

Toggles phase response display.

Default: `0`

### range `(float, size 2, get/set)`

*Gain Range (linear)*

Amplitude display range

Sets the amplitude display range.

Default: `0.0625 16.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Label Color*

Label Color

Sets the color of the labels in RGBA format. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

## See Also

- [allpass~](allpass~.md)
- [biquad~](biquad~.md)
- [cascade~](cascade~.md)
- [delay~](delay~.md)
- [filtercoeff~](filtercoeff~.md)
- [lores~](lores~.md)
- [reson~](reson~.md)
- [teeth~](teeth~.md)
- [zplane~](zplane~.md)
