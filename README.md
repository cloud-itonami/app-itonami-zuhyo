# Itonami Zuhyo（図表）

Zuhyo is the planned Itonami presentation dapp. Its model and UI are intended
to be written in Kotoba and built by Amu selfhost for the user's browser and
Itonami OS. Browser execution targets Wasm; QEMU is used to qualify the OS
host. The deck editor, presentation mode and local storage live in `src/zuhyo`
and `browser/`; nothing is deployed or released.

The [shared office dapps design](https://github.com/cloud-itonami/app-itonami-bunsho/blob/main/docs/office-dapps-spec.md)
covers the app/host boundary, state and migration, consent, and release gates.
The shared specification is a design proposal;
[JUN-705](https://linear.app/kotobalabs/issue/JUN-705) tracks Zuhyo.

This is the only screen: the Reagent placeholder was removed on 2026-12-25. Its
static form is in [docs/publication.md](docs/publication.md).
The candidate `zuhyo.itonami.app` is not a claim of an available or deployed
service.

## Android

See [the independent Tauri build](android/README.md).
