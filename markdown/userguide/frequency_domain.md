---
title: "Frequency Domain Processing"
description: "Performing a Fourier transform on an audio signal in Max, and working with signals in the frequency domain"
---

# Frequency Domain Processing

Max provides several objects for working in the **Frequency Domain**, including an object for performing a **Fourier Transform** [fft~](/reference/fft~), as well as an object that can perform an **Inverse Fourier Transform** [ifft~](/reference/ifft~). Most of the time, it's easier to work with the convienience object [pfft~](/reference/pfft~), which abstracts over some of the technical details of working with the Fourier transform, including windowing and overlap-add. Very often, you'll see Fourier transform abbreviated to FFT, or **Fast Fourier Transform**.

## What is Frequency Domain Signal Processing?

Fourier analysis transforms a signal from a **time domain** representation to one in the frequency domain. Instead of specifying the value of a discete signal (for example sound) at a specific point in time, a frequency domain representation gives the amplitude and phase of each of several sinusoidal functions that, when summed together, would reproduce the original function.

## The [fft~](/reference/fft~) and [ifft~](/reference/ifft~) Objects

The [fft~](/reference/fft~) object takes a signal as input and outputs the real and imaginary components. The arguments to the [fft~](/reference/fft~) object let you specify the size of the analysis window, as well as the spacing between analysis frames. You can also specify a global offset in frames, which will offset the Fourier analysis of this particular [fft~](/reference/fft~) object against other [fft~](/reference/fft~) objects. This is useful for performing overlap-add. The [cartopol~](/reference/cartopol~) object converts between cartesian and polar coordinates, and will transform real-imaginary pairs to amplitude-phase pairs. The last outlet of [fft~](/reference/fft~) and [ifft~](/reference/ifft~) is the current analysis bin, which is useful for synchronizing the Fourier transform with other processes.

![](../../userguide/images/be0f7030b3d817209259ede0beb50222_1406.webp)

*Fourier analysis of a sawtooth signal at 220 Hertz, using an fft~ object. The cartopol~ object converts to the more intuitive amplitude and phase.*

You can perform the inverse of a Fourier transform with the [ifft~](/reference/ifft~) object. The arguments to an [ifft~](/reference/ifft~) object are the same as to [fft~](/reference/fft~), and passing a signal first through [fft~](/reference/fft~) and then [ifft~](/reference/ifft~) should recover the original signal exactly.

![](../../userguide/images/9f0b10b849a7b4d76133d6ad540c60dd_576.webp)

## The [pfft~](/reference/pfft~) Object

Most of the time, we want to do something with the signal after taking the Fourier transform. Techniques like phase vocoding, comvolution, and spectral delay all work by taking an input signal, transforming that signal to a frequency domain representation, doing some operation, and then transforming the signal back. However, since we're working with successive frames of Fourier analysis, this can introduce discontinuities, which will become very audible distortions to the final signal.

Commonly, we combine a windowing technique with an overlap-add technique to smooth out the audio signal. Essentially, we analyze the same input signal multiple times with a sliding window, and add the output together after transforming back from the frequency domain.

It's possible to use multiple [fft~](/reference/fft~) and [ifft~](/reference/ifft~) objects to do this, but it's usually much easier to use [pfft~](/reference/pfft~). The [pfft~](/reference/pfft~) object loads a patch as an [**abstraction**](./abstractions.md), and then takes care of all of the windowing and overlap-add behind the scenes. The abstraction loaded by [pfft~](/reference/pfft~) is free to work entirely in the frequency domain, without worrying about the details of how the Fourier analysis is taking place.

![](../../userguide/images/371a750fe7c1796cb76d68961f099b83_1556.webp)

*A classic vocoder effect, using pfft~. The pfft~ object takes care of windowing and overlap-add, without the user needed to think about these details.*

The argument to a [pfft~](/reference/pfft~) object is simply the name of the patcher to load as an abstraction. Similar to [fft~](/reference/fft~), it's also possible to specify the size of the FFT analysis frame, which must be a power of two. Because [pfft~](/reference/pfft~) is also performing overlap-add, it's also possible to set the overlap factor as an argument. Changing the analysis frame size and the overlap factor will affect the quality of the FFT output.

### Inlets and outlets

Similar to [**polyphonic**](./polyphony.md) patches loaded with [poly~](/reference/poly~), the [pfft~](/reference/pfft~) object uses special inlet and outlet objects. For regular Max messages, use the [in](/reference/in) and [out](/reference/out) objects. For signal, [pfft~](/reference/pfft~), uses the [fftin~](/reference/fftin~) and [fftout~](/reference/fftout~) objects.

As is the case with [poly~](/reference/poly~), if a signal inlet created with [fftin~](/reference/fftin~) shares an index with an [in](/reference/in) object, the parent [pfft~](/reference/pfft~) object will create in inlet that can accept messages or signals.

![](../../userguide/images/ad2d5c2fc5c61b277cb45ee2d7562c71_1112.webp)

*The in object has an index 1, and fftin~ has the same index. The parent inlet can accept a message 'hello' or a signal.*

Unlike regular [inlet](/reference/inlet) and [outlet](/reference/outlet) objects, the [fftin~](/reference/fftin~) and [fftout~](/reference/fftout~) objects take an argument to specify their index. This means that multiple [fftin~](/reference/fftin~) objects can refer to the same inlet, and multiple [fftout~](/reference/fftout~) objects can refer to the same outlet. If a signal goes to two different [fftout~](/reference/fftout~) objects that refer to the same outlet, those signals will be summed.

The [fftin~](/reference/fftin~) and [fftout~](/reference/fftout~) objects also let you specify a window function to use on the incoming signal. The special window name `nofft` disables the Fourier transform entirely, which lets you send audio signals into the subpatcher without transforming them.

![](../../userguide/images/501644321ddd07d48a0709db9fb54c8b_586.webp)

*A simplistic noise gate effect implemented in pfft~. The second inlet uses the 'nofft' window, which disables the FFT operation on the second inlet. This lets the user set the threshold for the gate using a signal.*

### Bin index

The last outlet of the [fftin~](/reference/fftin~) object specifies the **bin index**, a continuous ramp from `00`0 to `Fr/2−1Fr/2 - 1`Fr/2−1, where `FrFr`Fr is the frame size. This is very useful for synchronizing the the FFT itself with other processes. For example, it's common to use the bin index in conjunction with [poke~](/reference/poke~) and [index~](/reference/index~), to record and play back an FFT.

![](../../userguide/images/066a6db7d6c2a5dc6930f3e318222f3c_1122.webp)

*Using poke~ and index~ in conjunction with the bin index output of fftin~. This patcher wouldn't really do anything, since the amplitude and phase signals are being read back from the buffer as soon as they're written. However, this illustrates the principle.*

### fftinfo

In the context of a [pfft~](/reference/pfft~) subpatcher, use the [fftinfo~](/reference/fftinfo~) object to report information about the [pfft~](/reference/pfft~) parent patcher. This can be very useful if your [pfft~](/reference/pfft~) patcher needs to work differently depending on the way in which the FFT is being computed. For example, you might resize a buffer to hold a single frame of FFT analysis data.

### Window function

Specify a window function as an argument to [fftin~](/reference/fftin~) or [fftout~](/reference/fftout~).  Supported window functions are `square` (no window), `triangle`, `hanning` (the default), `hamming`, and `blackman`. The special window name `nofft` disables the Fourier transform entirely, which lets you send audio signals into the subpatcher without transforming them.

### Full spectrum

The second argument to [pfft~](/reference/pfft~) lets you specify the size of the analysis frame for the Fourier transform. For a given FFT frame size `NN`N, this will generate `NN`N complex pairs. This means that the larger the analysis frame size, the greater the frequency resolution if the FFT (although because the frame is larger, this reduces the temporal resolution). However, the full FFT is actually symmetric, so even though an FFT frame size `NN`N will yield `NN`N complex pairs, the result has only really resolved the input into `N/2N/2`N/2 unique frequencies. Normally, [pfft~](/reference/pfft~) abstracts over this, and simply leaves out the symmetric, complex pairs. However, you can use the `fullspectrum` argument to ask for the complete FFT analysis. This is an argument to [pfft~](/reference/pfft~), so all other arguments must be supplied as well.

![](../../userguide/images/efcf9b5860d80a71bf39e1d6c9780daf_492.webp)

*A pfft~ object with the text 'pfft~ gate-subpatcher 512 4 0 1'. The arguments '512 4 0' specify the default values for the first three numeric arguments, but they must be supplied in order to specify a non-default value for the last argument, asking for a full spectrum analysis.*

## Using [gen~](/reference/gen~)

When using [gen~](/reference/gen~) inside of a [pfft~](/reference/pfft~) object, you can use the gen objects [fftinfo](/reference/gen_dsp_fftinfo), [fftfullspect](/reference/gen_dsp_fftfullspect), [ffthop](/reference/gen_dsp_ffthop), [fftoffset](/reference/gen_dsp_fftoffset), and [fftsize](/reference/gen_dsp_fftsize) to retrieve information about the FFT context in which [gen~](/reference/gen~) is operating. You can also make use of the gen~ constants `FFTFULLSPECT`, `FFTHOP`, `FFTOFFSET`, and `FFTSIZE`.
