import { existsSync } from 'node:fs';

// Under WSL, headless Chromium draws WebGL on the CPU unless it is told to use Mesa's D3D12 driver.
// WAYLAND_DISPLAY is removed because Chrome 150 and later try WSLg's Wayland for EGL when it is set,
// find no usable config and lose the graphics card (https://github.com/heygen-com/hyperframes/pull/5591).
// --disable-software-rasterizer leaves a broken setup without WebGL instead of quietly slow.
// Machines without /dev/dxg keep Chromium's software renderer.
const { WAYLAND_DISPLAY: _wayland, ...inherited } = process.env;

/** Launch options for every Chromium the browser tests open. */
export const gpuLaunch = existsSync('/dev/dxg')
  ? {
      args: ['--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-software-rasterizer'],
      env: { ...inherited, GALLIUM_DRIVER: 'd3d12' } as Record<string, string>,
    }
  : { args: ['--enable-unsafe-swiftshader'] };
