---
title: "Conversion Cheat Sheet"
description: "Common conversions in Max, organized into a quick-reference cheat sheet"
---

# Conversion Cheat Sheet

## Message to Audio

![](../../userguide/images/76b7e1c41581beb4d2e306f139692300_134.webp)

*Convert a message to a signal without any smoothing*

![](../../userguide/images/a2a124877825036e4330b3b42c65e46c_130.webp)

*Convert a message to a signal with linear smoothing*

![](../../userguide/images/e45e0e999e7bb020fe275e54570ec4d0_226.webp)

*Convert a message to a signal with logarithmic smoothing*

## Audio to Message

![](../../userguide/images/1babc25ec88397fc1c170741ce566a1a_190.webp)

*Convert audio to a stream of messages*

![](../../userguide/images/e218f808ba68b9f90ed93d909f227c2c_760.webp)

*Analyze an audio stream for peaks, average, or RMS*

## Signal to Event

![](../../userguide/images/d63274f82625b9f8b9ec1953dc15c8ac_312.webp)

*Signal to Event*

## Unit Conversions

![](../../userguide/images/a227525c3c9b70ac34ff1c2c8c3aca0f_358.webp)

*Samples to Milliseconds*

![](../../userguide/images/877445d1c9e1f5e330c8fb58082dbb8f_368.webp)

*Frequency to MIDI Pitch*

![](../../userguide/images/6fad1ffb784b1302b83605eea4ca7b35_424.webp)

*Amplitude to Decibel*

![](../../userguide/images/571a37a6906a6823313746e5b88df195_304.webp)

*Note Value to Millisecond*

See [Time Value Syntax](./time_value_syntax.md) for more details.

![](../../userguide/images/8c5f80dbf00b586ab3d02d562414d051_200.webp)

*Tempo to Millisecond*

This same patch will convert milliseconds to tempo (kinda cool huh?)

![](../../userguide/images/132bb61bc8dd060f7bf3554ce1d66421_444.webp)

*Linear to Quadratic*

## Multichannel

![](../../userguide/images/b471a9d7944064adef7facf9fb55ef42_360.webp)

*Single channel to multichannel*

![](../../userguide/images/1c8ab34b8cadc1da320a7504052119b7_310.webp)

*Multichannel to separate channels*

![](../../userguide/images/0620dd7b7393eadd41340777c9e744b8_518.webp)

*Multichannel to stereo mixdown*

## List to buffer~

![](../../userguide/images/dc5a8afc953e1fd319928d794a53ae4f_326.webp)

*Fill using peek~*

![](../../userguide/images/dac31e5d58e8a6f20e62b4d96f4e6c66_380.webp)

*Fill using jit.buffer~*

## buffer~ to List

![](../../userguide/images/e5a5106580a3d9c71bccce1e3303b65b_366.webp)

*Using peek~ and zl.group*

![](../../userguide/images/24587cea5167177b5b006b6bb4ac5b66_334.webp)

*Using jit.buffer~ and jit.spill*

## Audio to Matrix

![](../../userguide/images/e72679e412437363bd3b7a8cd69f18f6_382.webp)

*Filling up a matrix*

![](../../userguide/images/263ca220e2919c93a873ad19f6cfde87_758.webp)

*Reading from a buffer*

![](../../userguide/images/0c697e4ea1e27578e1071cffb59b2d48_788.webp)

*Writing into a matrix*

## Matrix to Audio

![](../../userguide/images/71e9d6e2613ff71c5b66553686de44ac_956.webp)

*Scanning a matrix*

![](../../userguide/images/bebdce933967428a0945e449e8424f85_456.webp)

*Read a video as an audio signal*

## Matrix to Texture

![](../../userguide/images/40b53946645575616bf28e4fb9bc8df1_320.webp)

*Convert a matrix to a texture. It really is that simple.*

## Texture to Matrix

![](../../userguide/images/f55661dc653a5416f02bb10fec83f2f2_744.webp)

*Convert a texture to a matrix*

## Matrix to Messages

![](../../userguide/images/d5a419b293c0181562aa34ab531a2b6a_624.webp)

*Get cell values from a matrix as a list*

![](../../userguide/images/7209b6d10e8ea3082af19295eed5dd87_416.webp)

*Read a specific cell from a matrix*

![](../../userguide/images/e2fdc9b4856a1bba7756926d40ecb95a_1384.webp)

*Get a representative number from a matrix*

![](../../userguide/images/3a90b1e88c36fbf9aca7419f1da9b022_470.webp)

*Output the cells of a matrix one by one*

## Message to Matrix

![](../../userguide/images/7b30bd4e4cd3ee20caeaa7d008b6bbd2_544.webp)

*Fill up a matrix using a list*

![](../../userguide/images/46892dc346e4561acb14de117f4d05d8_302.webp)

*Set a single cell in a matrix*

## Matrix Upsampling/Downsampling

![](../../userguide/images/96b0eac29bf40a85244ab455723d317f_406.webp)

*Downsample a matrix, no interpolation*

![](../../userguide/images/cd7bdd1734d73f1a99f5874c6aeb8a37_434.webp)

*Upsample a matrix with interpolation*

## Matrix Color Conversion

![](../../userguide/images/0886163a0c60d7180772202de4789005_282.webp)

*Red-Green-Blue to Hue-Saturation-Lightness*

![](../../userguide/images/9d987a2a2ffc1a66c3b7a8d321b823c0_166.webp)

*Red-Green-Blue to Luminance*

![](../../userguide/images/b3886a6fc2307f588bad6152068ab8f4_360.webp)

*More color space conversions*

## Thread Priority Conversion

![](../../userguide/images/02b58b2495705feed752a3e846ed5552_238.webp)

*Move a high-priority message to the low priority queue*

![](../../userguide/images/83d2be8a827e4021530e5940806b66e2_210.webp)

*Move a low-priority message to the high-priority scheduler*

Note that this won't make the message get processed "sooner", but if you know what you're doing there may be situations where it's useful.

## Dictionaries

![](../../userguide/images/e1adb7a127705578bdf37b858a9a23a8_400.webp)

*Convert a dictionary to a coll*

![](../../userguide/images/e6781c25cea495330ae8c64953471dbb_550.webp)

*Convert a coll to a dictionary*

![](../../userguide/images/a5dabd7e7fc2546d98548ba5e127b6db_672.webp)

*Add an array to a dictionary*

## Number Formats

![](../../userguide/images/47494fb81767f30fe51a5ea021c57dff_222.webp)

*Decimal to Hex*

![](../../userguide/images/d3270fbb5356ea7c9733c995e9ba25ac_214.webp)

*Hex to Decimal*

![](../../userguide/images/1517d65cb4fedc31364a50a417c5dc42_454.webp)

*Decimal to Binary*

![](../../userguide/images/15c1bc9928a3355505415ecd47f941e5_276.webp)

*Binary to Decimal*

## String to Array

![](../../userguide/images/aa9123f400302906ae1aa79c9904dfc2_1010.webp)

*String to Array*

## Array to String

![](../../userguide/images/273a37d1c40b21aad3156176da23ac0e_1012.webp)

*Array to String*

## buffer~ to Array

![](../../userguide/images/9160a7ad18e5756cf33de6148993fddb_770.webp)

*buffer~ to Array*

## Array to buffer~

![](../../userguide/images/ff8d51a068996289445d64021ff0e7a9_528.webp)

*Array to buffer~ using array.tobuffer*

## Array to buffer~ (multiple channels)

![](../../userguide/images/915efa6bfc45a63b43107bddcc74e3b3_1358.webp)

*Each nested array is its own channel*
