# Performance checklist

- [ ] Capture baseline before changes and after implementation.
- [ ] Optimize LCP image; do not lazy-load the hero/LCP resource.
- [ ] Lazy-load below-fold media and all nonessential 3D scenes.
- [ ] Split visualization bundles from primary content routes.
- [ ] Serve responsive modern image formats, correct intrinsic dimensions and `sizes`.
- [ ] Avoid layout shifts by reserving media dimensions.
- [ ] Limit font families/weights; self-host licensed subsets where appropriate.
- [ ] Prefer transforms/opacity; avoid expensive paint and continuous render loops when idle.
- [ ] Provide low-power/mobile fallbacks and handle WebGL unsupported/context-loss cases.
- [ ] Monitor real devices and Core Web Vitals; use network throttling/CPU throttling.
- [ ] Keep first route functional before 3D assets complete.
