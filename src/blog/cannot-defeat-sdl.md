---
slug: "cannot-defeat-sdl"
title: "You cannot defeat SDL"
description: "A short post on why SDL is so influencial"
date: 2026-12-04
author: Ayush
tags: [gamedev, foss, game, programming]
featured: false
editable: false
draft: false
---

If you have ever been involved with the lower levels of game dev technologies, you might have heard about SDL - Simple DirectMedia Layer. In short it is a library which provides a huge set of functionalities like window creating and management, different kind of inputs, sound support, graphical capabilities and a host of other small but useful things, packed together in a library and available for pretty much every OS platforms.

<br />

I have been using SDL since a long time starting with SDL2. One of the best learning resources even to this day is Lazyfoo which I would recommend to everyone. If you want a all rounder library without drowning in the sea of dependencies, do use SDL. And if you ever want some extra things, pick some of the SDL's companion libraries like SDL_image, SDL_ttf, SDL_mixer and SDL_net.

<br />

A little back story about SDL. It was created by Sam Lantinga at Loki Softwares, the pioneer of porting games to Linux. Now he's at Valve, your favourite game company, the baby of Lord Gaben and the creators of Steam. They seem to use it extensively internally. In fact if you publish your SDL game on steam, they take the responsibility to patch the SDL version for you so that you don't have to worry about bugs or performance improvements. But wait... won't that break your games? That's where SDL's amazing backward compatibility comes into play. Within a major version, not only is it API compatible but also ABI compatible. On top of that when SDL moved from version 1.2 to 2, they provided a compatibility library which implemented the 1.2 API by using SDL2.

<br />

With the launch of SDL3, it just became even more powerful with the introduction of SDL GPU. It is a graphics abstraction library supporting Metal, DirectX 12 and Vulkan. The only thing remaining is web support for SDL GPU which I believe would come soon. They also provide a custom shader compiler called SDL_shadercross which allows you to write shaders in HLSL and compile to the different targets with metadata.

<br />

Hope you try this amazing library!

<br />

Thank you
