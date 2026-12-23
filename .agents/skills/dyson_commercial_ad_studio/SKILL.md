---
name: dyson_commercial_ad_studio
description: Dyson-grade minimalist industrial commercial ad 3D automation workflow using 100% free open-source Blender 5.2 LTS, Cycles (GPU + OpenImageDenoise + AgX), Infinigen procedural backgrounds, and Poly Haven 4K PBR/HDRI studio assets. Automates 15-second 4K/60fps exploded-view, macro-material sweep, airflow/function showcase, and brand lockup ads.
---

# Dyson-Style Commercial Ad Studio Skill (`dyson_commercial_ad_studio`)

## Target Aesthetic & Free-Only Policy
- **Visual Benchmark**: Dyson-grade minimalist industrial luxury, high-contrast studio lighting, precision mechanical exploded-view animation, macro brushed/anodized material sweeps, and clean airflow/functional visualization.
- **100% Free & Open-Source Only**: Zero paid plugins, zero subscriptions, zero watermarks.

## Core Tech Stack
- **Blender 5.2 LTS**: Hero 3D product modeling, keyframe & Geometry Nodes exploded-view / airflow animation.
- **Cycles Render Engine**: Ray tracing, GPU acceleration, **OpenImageDenoise**, and **AgX** color management.
- **Infinigen**: Procedural studio/architectural environment & background geometry.
- **Poly Haven (CC0)**: 4K PBR textures (anodized aluminum, matte engineering plastic, optical acrylic) & studio HDRI lighting.

## Standard 5-Stage Automation Pipeline
1. **Asset Import & Geometry Calibration**: Load product 3D mesh (`.obj` / `.fbx` / `.glb`), normalize real-world scale (meters), center origin, apply transforms, and verify face normals.
2. **PBR Materials & Surface Micro-Detail**: Attach Poly Haven CC0 4K PBR shaders (anodized metal, matte engineering polymer, clear acrylic, micro-roughness maps).
3. **Studio Lighting Rig**: Build 3-point softbox key light, cool/warm high-contrast rim lights, and Poly Haven studio HDRI reflections.
4. **15-Second Commercial Storyboard & Exploded View** (see `workflow_15s_storyboard.json`):
   - `0.0s–3.5s`: Macro material sweep (extreme close-up on anodized finish, vents, logo)
   - `3.5s–8.0s`: Precision exploded-view breakdown (housing lifts, internal fan/capacitors/heatsink separate cleanly)
   - `8.0s–12.0s`: Airflow / thermal / power-delivery demonstration (clean particle/spline flow)
   - `12.0s–15.0s`: Rapid reassembly & minimalist brand hero lockup
5. **Render & Delivery**: Cycles **4K (3840×2160) / 60fps**, OpenImageDenoise, OpenEXR sequence master + H.265/H.264 preview MP4 (web version `< 24 MB` for Cloudflare Pages).

## Kiss Quiet Brand Integration
- Follow `kissquiet-brand-rules` whenever producing Kiss Quiet commercials (PSU BSMI `R38256`, LED BSMI `R51384`, brand `Kiss Quiet 凱斯克`).
