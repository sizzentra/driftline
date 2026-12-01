# Overnight batch, note 2 of 2: performance requirement (received 2026-12-01, pasted by the director, stored word for word)

FINAL REQUIREMENT — PERFORMANCE ACROSS ALL MAPS, WEATHER, TIMES OF DAY, AND PLATFORMS
Performance is just as important as visual quality throughout this entire environmental overhaul.
I want every one of Driftline's 20 maps to become substantially more beautiful, atmospheric, detailed, and alive while remaining extremely well optimized.
This applies to all maps, all supported times of day, all weather conditions, all environmental transitions, and every supported platform, including PC, Android, and iOS.
A map running smoothly in clear daylight means nothing if it stutters during rain, nighttime, fog, auroras, or transitions between them.

Performance expectations

* PC: Target a consistent 120 FPS on suitable hardware, with smooth performance on lower-spec supported computers.
* Mobile: Target a stable 60 FPS on representative supported Android and iOS devices, with appropriate fallbacks for less capable hardware.
* Frame consistency: Avoid noticeable stuttering, long frame-time spikes, excessive memory consumption, and unnecessary CPU/GPU usage.
* Gameplay: Performance must remain stable while casting, reeling, fighting fish, displaying UI, and running environmental animations simultaneously.
* Long sessions: Test for memory leaks, accumulating objects, garbage-collection spikes, and performance degradation over extended gameplay.

These targets must be verified through actual testing rather than assumed from desktop results.

Optimization priorities
1. Eliminate wasteful environmental animation. The Willow Pond tree is a prime example. Investigate the reported thousands of individually updated components and replace unnecessary per-leaf animation with a small number of carefully animated, cached foliage groups. Apply the same principles to vegetation, wildlife, clouds, and decorative effects elsewhere.
2. Improve effects without multiplying rendering costs. Better water reflections, sunlight, moonlight, fog, storms, auroras, and wildlife should come from stronger artwork and smarter rendering—not simply adding thousands of particles, expensive blur filters, or continuously recalculated geometry.
3. Optimize the existing Canvas renderer wherever possible. Investigate excessive draw calls, repeated path construction, unnecessary calculations, transparency overdraw, large offscreen buffers, excessive device-pixel-ratio scaling, and per-frame allocations. Use caching selectively and measure whether it actually improves performance.
4. Make environmental effects scalable. Mobile should retain the same major artwork, compositions, landmarks, and atmosphere as PC. Reduce unnecessary secondary animation and effect resolution before sacrificing visual quality.
5. Optimize transitions. Day-to-dusk, dusk-to-night, changing weather, approaching storms, dissipating fog, and aurora appearances must transition smoothly. Avoid expensive simultaneous full-scene rendering, sudden effect creation, unnecessary cache rebuilding, and abrupt full-screen fading.

Mandatory testing
Claude and Codex must establish a repeatable performance-testing process covering:

* All 20 maps individually.
* Dawn, day, dusk, and night.
* Every weather condition each map supports.
* Transitions between time and weather states.
* Demanding combinations, such as storms during fishing or auroras at night.
* Active gameplay rather than idle scenery alone.
* Landscape mobile layouts, desktop resolutions, and different device pixel ratios.
* Actual representative Android and iOS devices, not just desktop browser emulation.
* Extended gameplay sessions and repeated map changes.

Record FPS, frame-time consistency, rendering cost, memory consumption, and major performance spikes. Track the results in a simple environment performance dashboard.
No environment should be considered finished simply because it looks beautiful in a screenshot or runs smoothly during one test.
Claude should optimize and measure each implementation, while Codex independently reviews major rendering changes for unnecessary complexity, regressions, and performance risks.

NON-NEGOTIABLE STANDARD
Every map must look excellent while stationary, become more beautiful through carefully designed lighting and animation, and remain smooth across every supported condition and platform.
I do not want prettier environments at the expense of performance, nor do I want stripped-down environments just to achieve higher FPS.
I want better artwork, smarter effects, less wasted processing, consistent frame times, and exceptional optimization.
Preserve Driftline's existing art style and improve the current rendering architecture wherever possible rather than introducing unnecessary new systems.
The goal is a visually polished, living world that runs beautifully on both computers and phones—even during the most demanding combination of weather, lighting, wildlife, water effects, and active fishing gameplay.
