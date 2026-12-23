---
name: kissquiet-blender-3d-pipeline
description: Kiss Quiet (凱斯克) Blender 5.2 LTS headless 3D rendering and commercial animation automation pipeline with Infinigen procedural scenes and Poly Haven CC0 assets. Supports Kiss Quiet PSUs (Silent G3 / GX3 / ARES / AIBARZA / MEGA-B II), PC cases, and LED lighting for hero stills, interactive 3D models (GLB), and exploded-view product animations. 100% free & open-source only.
---

# Kiss Quiet Blender 3D Rendering Automation Skill (`kissquiet-blender-3d-pipeline`)

## Core Architecture (100% Free & Open-Source)
- **Core Engine**: **Blender 5.2 LTS** (Headless CLI + Python `bpy` scripting, Cycles / EEVEE + AgX color management)
- **Scenes & Assets**: **Infinigen** procedural 3D environment generation + **Poly Haven** CC0 HDRIs/textures/models
- **Supported Kiss Quiet Products**:
  - **Power Supplies (PSU)**: Silent G3, Silent GX3, ARES Platinum, AIBARZA 1616W, MEGA-B II, ELITE II (BSMI `R38256`)
  - **PC Cases / Hardware Builds**
  - **LED Lighting**: Track Lights, Floodlights, Bulbs, Tubes, Downlights, Panel Lights (BSMI `R51384`)
- **Automated Deliverables**:
  1. **Hero Key Visuals (Stills)**: 1600×1600 PDP cutouts / 1920×1080 hero banners
  2. **Interactive 3D Web Models**: Optimized `.glb` exports for web 3D viewers
  3. **Exploded-View & Commercial Animations**: Camera orbit, internal Japanese capacitor / FDB fan / aluminum heatsink exploded-view sequences → FFmpeg H.264 MP4 (`< 24 MB` for Cloudflare Pages)
- **AI Orchestration**: Antigravity dispatches storyboard specs → Blender Python script renders frames/GLB → FFmpeg/Remotion adds titles, specs & audio.

## Directory Structure
- `SKILL.md` — This skill specification & workflow rules
- `scripts/render_pipeline.py` — Headless Blender 5.2 LTS automation script (Infinigen import, Poly Haven CC0 HDRI fetch, studio lighting, still/animation/GLB export)
- `examples/silent-g3-commercial.json` — Ready-to-run commercial storyboard preset for Kiss Quiet Silent G3 / GX3
- `resources/kissquiet_materials_and_presets.json` — Kiss Quiet brand lighting palettes, Poly Haven CC0 HDRI library IDs, and BSMI compliance rules

## Quick Run Command
```powershell
blender --background --python "scripts/render_pipeline.py" -- --job "examples/silent-g3-commercial.json" --output "./render_out/silent_g3_"
```

## Mandatory Brand & Cost Rules
- **100% Free Only**: Never require paid plugins, paid assets, or paid subscriptions.
- **Brand Compliance**: Strictly follow `kissquiet-brand-rules` (LED = `R51384`, PSU = `R38256`, brand = `Kiss Quiet 凱斯克`).
