<p align="center">
  <img src="docs/assets/icon.png" alt="CodeIT Logo" width="112" />
</p>

<h1 align="center">CodeIT</h1>

<p align="center">
  <strong>GPU-Accelerated Windows Video Encoding &amp; Multilingual Subtitle Burn-In at 23× Realtime</strong>
</p>

<p align="center">
  <a href="https://phk00.github.io/CodeIT/"><img src="https://img.shields.io/badge/Website-phk00.github.io%2FCodeIT-42c3ff?style=flat-square" alt="CodeIT Website" /></a>
  <img src="https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-0078D6?style=flat-square" alt="Windows 10/11 x64" />
  <img src="https://img.shields.io/badge/Acceleration-NVIDIA%20NVENC%20%2F%20NVDEC-76B900?style=flat-square" alt="NVIDIA NVENC" />
  <img src="https://img.shields.io/badge/Bundle-FFmpeg%20%2B%20HandBrakeCLI%20Included-42c3ff?style=flat-square" alt="Self-Contained" />
  <a href="https://github.com/PHK00/CodeIT/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/Release-v1.0.0-33d685?style=flat-square" alt="v1.0.0" /></a>
</p>

<p align="center">
  <img src="docs/assets/codeit-screenshot.png" alt="CodeIT Desktop Workspace" width="900" />
</p>

---

## Highlights

- **Self-Contained Windows App** — Bundles `FFmpeg 8.0.1`, `FFprobe`, and `HandBrakeCLI` internally. Available as an instant-launch **Windows Installer (`CodeIT-Setup.exe`, 173.6 MB)** or a single-file **Portable EXE (`CodeIT-Portable.exe`, 245.4 MB)** with zero exposed runtime clutter.
- **Broadcast-Suite Desktop UI &amp; Accurate Live Telemetry** — Matte graphite PySide6 workspace with linked video/subtitle trees in both the Source Deck and Queue, accurate active-frame ETA tracking, recorded job durations in `Completed`, and a clean `Completed (0)` slate on reopen.
- **Parallel Multi-Resolution Exports** — Automatically fans out `720p`, `480p`, and `360p` derived downscales concurrently from verified `1080p` parents in `legacy-medium-v1` quality.
- **Multilingual Subtitle Burn-In** — Uses `HandBrakeCLI` for accurate Unicode &amp; complex-script shaping across all languages (Latin, CJK, Arabic, Southeast Asian, Indic, and more), with live CPU-only ASS/SSA logo previews that stay responsive even while encoding.
- **Overlay-Free Direct-to-HandBrake Bypass** — On ASS-logo episodes, chunks without banners/crawlers bypass compositing completely for 1-pass speed and zero extra generation loss.
- **Even-Aligned `yuv420p` Compositing & `.mov` Fast-Path** — 1-pixel exact alpha-canvas logo placement without full-frame RGB24 roundtrips, Pillow overlay caching, and early frame dropping on 60 fps alpha `.mov` crawlers.
- **Prepared Cache Library & Live Queueing** — Pre-encode reusable lossless chunks and queue final burn-ins at any time without pausing active jobs, backed by an atomic recovery journal.
- **Fail-Closed Verification & CUDA TDR Recovery** — Every output is verified for decoded frame-grid alignment, packet timing, and continuous 48 kHz AAC audio. Transient `CUDA_ERROR_LAUNCH_FAILED` / `cuvidMapVideoFrame` faults automatically retry and fall back to CPU decode + NVENC encode when needed.

---

## Logo Preview &amp; Saved Ads

<p align="center">
  <img src="docs/assets/codeit-logo-ads.png" alt="CodeIT Logo Preview and Saved Ads Manager" width="900" />
</p>

- **Interactive Logo Preview** — Extract 10 cached scene frames, drag PNG or ASS/SSA logos directly on the video canvas with live scale/opacity sliders, and save reusable studio logo presets (with CPU-only ASS previews that remain live even while encoding).
- **Saved Ads &amp; Crawler Scheduler** — Pair preroll videos with animated `.mov` or image crawlers using balanced or custom per-asset display counts, automatic subtitle lift, and one-click reusable campaign presets.

---

## Measured Benchmarks (RTX 5070 Ti + Ryzen 9 9950X3D)

| Workload | Before | CodeIT v1.0.0 | Speedup |
|---|---:|---:|---:|
| Compositing (60s 1080p chunk, padded logo + 4 crawlers) | 14.13s | **2.74s** | **5.16×** |
| 720p validation &amp; audio overhead (120s) | 14.59s | **2.11s** | **6.91×** |
| `720p + 480p + 360p` derive trio (120s, `legacy-medium-v1`) | 13.29s (serial) | **7.49s** (parallel) | **1.78×** |
| 8-min ASS-logo episode (`1080p + 720p + 480p + 360p` all 4) | — | **46.43s total** | **10.3× realtime (all 4)** |
| 32-min episode (57,600f, padded logo + 8× 60 fps `.mov` crawlers) | ~5m+ | **83.02s** (`workers=4`) | **23.1× realtime** |

---

## Download &amp; Verify (v1.0.0)

Visit the **[CodeIT Landing Page](https://phk00.github.io/CodeIT/)** or download directly from **[GitHub Releases](https://github.com/PHK00/CodeIT/releases/tag/v1.0.0)**:

| Edition | File | Size | SHA-256 |
|---|---|---:|---|
| **Windows Installer (Recommended)** | [`CodeIT-Setup.exe`](https://github.com/PHK00/CodeIT/releases/download/v1.0.0/CodeIT-Setup.exe) | 173.6 MB | `30FA8C4839058F8397BD70847B2196DBF21F28205B9EE4CFDF823CA37C6FF24D` |
| **Portable Single-File** | [`CodeIT-Portable.exe`](https://github.com/PHK00/CodeIT/releases/download/v1.0.0/CodeIT-Portable.exe) | 245.4 MB | `3C4F2CA6D7FECAE1297C11105F438EC21E092EED1049E5E00CB593CB605E74C8` |

---

## System Requirements &amp; Usage

- **OS**: Windows 10 / Windows 11 (64-bit)
- **GPU**: NVIDIA GeForce / RTX GPU with NVENC &amp; NVDEC (1–8 configurable workers; 4 recommended on RTX 5070 Ti)
- **Bundled Tools**: `FFmpeg 8.0.1`, `FFprobe`, and `HandBrakeCLI` (NVENC 13.1) included internally — zero external setup required
- **Data Folder**: Stored cleanly in `%LOCALAPPDATA%\CodeIT` (override anytime via `CodeIT.exe --home <folder>`)
