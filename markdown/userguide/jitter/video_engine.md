---
title: "Video Engine"
description: "How to change the video engine in Max, and the differences between the various video engines."
---

# Video Engine

The **Video Engine** is responsible for interfacing with the operating system to manages access to video hardware devices and to video files on disk.

## Changing the Video Engine

Max's *Video Engine* preference allows users to switch the backend video implementation for all video objects.

![](../../userguide/images/50ff8097f3701c96fc4fd37074bab850_942.webp)

Objects affected include [jit.movie](/reference/jit.movie), [jit.record](/reference/jit.record), [jit.playlist](/reference/jit.playlist), and [jit.matrixset](/reference/jit.matrixset). Still image loading may be affected by the video engine for [jit.matrix](/reference/jit.matrix) and [jit.gl.texture](/reference/jit.gl.texture). Individual [jit.movie](/reference/jit.movie), [jit.grab](/reference/jit.grab) and [jit.record](/reference/jit.record) objects may override the Video Engine application preference by typing `@engine`, followed by the engine name argument, into the Max object box.

Objects previously initialized are unaffected by a preference change, therefore open patches should be closed and reopened after switching the video engine.

## Platform Specifics

Max ships with support for two video engines on Mac platforms, **avf** (AVFoundation - the default) and **viddll** (Viddll - FFmpeg), and two on Windows, **viddll** (the default) and **qt** (DirectShow). The DirectShow based engine is named **qt** for historical reasons, and has limited functionality. Windows users wishing to install third-party codecs for the **qt** engine should follow the instructions [here](https://www.ableton.com/en/help/article/live-64-windows-video-playback/). The **viddll** engine utilizes the [FFmpeg](https://ffmpeg.org/) library to provide support for a wide variety of file formats and codecs. Both **avf** and **viddll** engines provide native playback support for [HAP](https://hap.video/) encoded video files.

## Codec and Format Support

Common supported codecs for movie file reading with [jit.movie](/reference/jit.movie) and [jit.playlist](/reference/jit.playlist) and file writing with [jit.record](/reference/jit.record) and [jit.matrixset](/reference/jit.matrixset):

- H264
- Photo-Jpeg
- ProRes (422 and 4444)
- Animation (**viddll** only)
- Many additional formats and codecs when using **viddll**

Supported image types for file reading with [jit.matrix](/reference/jit.matrix) and [jit.gl.texture](/reference/jit.gl.texture):

- JPEG
- PNG
- TIFF
- GIF

## jit.grab

The [jit.grab](/reference/jit.grab) object is unaffected by the video engine preference. On Mac, [jit.grab](/reference/jit.grab) will use AVFoundation as the video digitizer, and on Windows DirectX is used. Additionally both platforms include native support for [Blackmagic](https://www.blackmagicdesign.com/) video input devices. See the *Blackmagic* tab of the [jit.grab](/reference/jit.grab) help file for more information.
