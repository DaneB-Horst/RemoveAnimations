# Remove Animations — After Effects

An Adobe After Effects script designed to quickly remove animation, effects, and layer controls from selected layers.

This is particularly useful for cleaning up layers that have been animated or processed using plugins such as **BadFX**, allowing you to strip away unwanted animation and layer properties without manually removing each item.

Created by **Dane**.

---

## Features

The script gives you control over several different types of animation and layer properties:

### Animation

* Remove Expressions
* Remove Keyframes
* Remove Text Animators

### Effects

* Remove Effects

### Layer

* Remove Parenting
* Remove Time Remapping

Each option can be enabled or disabled independently.

---

# What It Removes

## Expressions

Removes expressions from properties throughout the selected layers.

The script recursively searches through the layer's properties and clears any expressions it finds.

---

## Keyframes

Removes all keyframes from properties throughout the selected layers.

After removing the keyframes, the script retains the property's current value rather than leaving it at the first keyframe or another default value.

For example:

```text
Before

Position
0s ─────●────────●────────●
        0         500      1000


After

Position
────────────────────────────
                  1000
```

The current property value is preserved when the keyframes are removed.

---

## Text Animators

Removes all Text Animators from selected text layers.

This is useful when a plugin or animation setup has added multiple text animators that you want to completely remove.

---

## Effects

Removes all effects from the selected layers.

For example:

```text
Before

Layer
├── Effect 1
├── Effect 2
├── Effect 3
└── Effect 4


After

Layer
```

---

## Parenting

Removes the parent relationship from selected layers.

This sets the selected layer's parent to `None`.

---

## Time Remapping

Disables Time Remapping on selected layers where it is enabled.

---

# User Interface

The script provides a simple panel divided into three sections.

```text
Remove Animations

Animation
☑ Remove Expressions
☑ Remove Keyframes
☑ Remove Text Animators

Effects
☑ Remove Effects

Layer
☐ Remove Parenting
☐ Remove Time Remapping

[ All ] [ None ]

[ Remove Selected ]
```

Expressions, keyframes, text animators, and effects are enabled by default.

Parenting and Time Remapping are disabled by default.

---

# All / None

### All

Enables every removal option:

```text
☑ Remove Expressions
☑ Remove Keyframes
☑ Remove Text Animators
☑ Remove Effects
☑ Remove Parenting
☑ Remove Time Remapping
```

### None

Disables every option so you can manually select exactly what you want to remove.

---

# How To Use

1. Open your After Effects composition.
2. Select the layer or layers you want to clean.
3. Open the **Remove Animations** panel.
4. Select the properties you want to remove.
5. Click **Remove Selected**.

The script processes every selected layer using the options you have enabled.

---

# Example: Cleaning a BadFX Layer

If you have a layer that has been processed with BadFX and contains unwanted animation or effects, you can use the script to clean it.

For a complete cleanup, select:

```text
☑ Remove Expressions
☑ Remove Keyframes
☑ Remove Text Animators
☑ Remove Effects
☑ Remove Parenting
☑ Remove Time Remapping
```

Then click:

**Remove Selected**

This gives you a quick way to strip the selected layer of the supported animation and layer properties.

---

# Important

The script operates on the **currently selected layers**.

It does not automatically process every layer in the composition.

If no composition is open, the script displays:

```text
Please open a composition.
```

If no layers are selected, it displays:

```text
Please select at least one layer.
```

---

# Installation

1. Download `Remove Animations.jsx`.
2. Place it in your After Effects Scripts folder.

### Windows

```text
C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\Scripts
```
### Put script in here to dock

```text
C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\Scripts\ScriptUI Panels
```

### Mac

```text
/Applications/Adobe After Effects/Scripts/
```

3. Restart After Effects.
4. Run the script from:

```text
File → Scripts → Run Script File...
```

For a dockable panel, place the script in the `ScriptUI Panels` folder and restart After Effects.

---

# Requirements

* Adobe After Effects
* A composition with at least one selected layer

No external dependencies are required.

---

# Undo Support

The entire operation is wrapped inside a single After Effects undo group.

This means the changes made by one execution of the script can be undone together using:

```text
Edit → Undo
```

The undo group is named:

```text
Remove Animations
```

---

## License

MIT License

---

## Author

**Dane**

A simple cleanup tool for removing unwanted animation, effects, and layer controls from After Effects projects.
