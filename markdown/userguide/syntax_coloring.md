---
title: "Syntax Coloring"
description: "Special coloring for different parts of an object box should make it easier to identify the functionality of a patcher"
---

# Syntax Coloring

**Syntax Coloring** uses different colors for a word or number based on the type of token it is in a programming or data description language. Most modern text editors used for programming feature syntax coloring and Max is no exception. The standard text window will adjust text colors based on the [theme](./color_themes.md) and file type. Here are some examples:

![](../../userguide/images/ad82b9dfa15a943e8609023067c9352d_890.webp)

*JavaScript in the **default** theme*

![](../../userguide/images/507b07e2b65453504759f3eaed4ecab5_784.webp)

*Dictionary Editor in the midlight-ash theme*

## Enabling Object Box Syntax Coloring

To apply syntax coloring to the text in object boxes in a patcher, enable **Syntax Coloring** in the **Color and Theme** tab of the Preferences window.

![](../../userguide/images/bc2795a23881b151e8ee7df70b8d1f8a_956.webp)

This applies the current theme's syntax colors to object box text.

![](../../userguide/images/5a88483f5ea3f3aa3e91f9e1db57f50f_802.webp)

In the above example, four colors are used to color the text of object boxes.

- the first word in the object box is the *object name*

![](../../userguide/images/adf7ecc971bfd457ce8c2dc9ba7c49d8_126.webp)

- words starting with **@** are *attribute names*

![](../../userguide/images/25b1a9377edd44383e29de5736f84081_190.webp)

- words or numbers after the object name but before the typed-in attributes are *object arguments*

![](../../userguide/images/8e5280ab118dbe1c4be9454bdff8b47c_90.webp)

- words or numbers after the object name but before the typed-in attributes are *attribute arguments*

![](../../userguide/images/3775a6b741555f1cff10e0b971958f36_174.webp)

## Customizing Object Box Syntax Colors

You can override object box syntax colors set by themes in two ways:

- Select a **Syntax Color Theme** other than *Theme Default* in the **Color and Theme** tab of the Preferences window.

![](../../userguide/images/e86ac9f7193343bad24ee8fa7b2c0554_536.webp)

The various themes in the menu will not be equally legible with all themes, but they may work better for you than the default theme colors. Here's the **olivia** Syntax Color Theme used with the **default** Color Theme.

![](../../userguide/images/3cd48c8aed7eef77c115a94cb1a6b204_760.webp)

Note that Syntax Color Themes typically change only the four object box text colors, not the text editing window colors.

- On a per-patcher basis, you can edit the four object box syntax colors in the [Format Palette](./format_palette.md) for the patcher. With no objects in the patcher selected, show the Format Palette and click the P icon at the far left.

![](../../userguide/images/5dd6e7eb3f6d18038597ce06369f2948_84.webp)

The Format Palette shows the default object, background, and text colors for the patcher. You'll want to locate the four **A** icons to the edit the syntax colors, Syntax Attribute Argument Color, Syntax Attribute Name Color, Syntax Object Argument Color, and Syntax Object Name Color.

![](../../userguide/images/83664bba56601e703d95254ace73ceaa_338.webp)

It's helpful to edit these colors with object boxes showing the various syntax elements in the patcher visible.

Once changed, the customized colors will apply to all object boxes in a patcher (but not its subpatchers). To apply your customized colors more easily to new patchers, you can save the patcher as a [template](./templates.md).

To apply the syntax colors to existing patchers, define a patcher-level [style](./styles.md). Choose **Define New Style** from the Style menu in the [Format Palette](./format_palette.md) when editing the patcher fonts and colors.
