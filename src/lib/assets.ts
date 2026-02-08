export const HERO_FRAMES = Array.from({ length: 202 }, (_, i) => {
    const frameNum = (i + 1).toString().padStart(3, "0");
    return `/assets/ezgif-frame-${frameNum}.jpg`;
});
