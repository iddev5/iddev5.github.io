---
slug: "designing-prog-lang"
title: "On designing programming languages"
description: "Should you design a new programming language?"
date: 2026-12-11
author: Ayush
tags: [programming, compiler]
featured: false
editable: false
draft: false
---

No, this post isn't about how to make a programming language. You can find thousands of such posts online already. In fact with the boom of LLMs, everyone and their granny are making a new language. And that's exactly what this post is about.

<br />

Making a language on itself is not that hard but designing a good language is almost impossible. Every new language I see nowadays look and feel the same. They are more or less copies of Rust and Zig with few minor differences and some clever techniques. Clever languages rarely work though and these languages are only riding the AI hype train. Most people in fact do not need a custom language. Every single existing language is more than capable to do pretty much anything and any language which simply adds some syntatic sugar doesn't provide anything valuable.

<br />

A better use of computing and time resources in my opinion would be to make your own implementation of existing programming languages, like GCC and Clang is for C/C++ and Free Pascal is for Delphi. But does that even have a benefit nowadays? Well thats debatable. There are various reasons to make your own implementation of an existing language, like:

1. Implement some specific platform or optimizations
2. Use a different runtime
3. Make a simpler version of that language, probably for scripting, and so on...

However this also causes a problem that it fragments the language ecosystem. A class of issues arises solely because MSVC exists and is very different from GCC and Clang. In the Python world, the CPython is just considered the cannonical implementation and all software vendors target it or the few neighbouring mainstream implementations of Python. Niche implementations like MicroPython and PocketPy live on a different world with their own ecosystems.

<br />

The moral of this blog post is think twice before starting a new programming language project - is it useful? what noble features it is providing? why would someone use it? etc...

<br />

Thank you.
