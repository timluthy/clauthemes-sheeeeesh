// The foto theme's backdrop: a photo redrawn as flat color tones, small and
// framed on the right, still, with no blur. The traced portrait is kept out of
// this public repo: put your own traced paths in a 523 by 800 viewBox where
// the portrait comment is.
export const FOTO_SCENE_ID = 'foto'

export const FOTO_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMid slice">
<rect width="1600" height="1000" fill="#15130f"/>
<!-- frame -->
<rect x="1222" y="236" width="340" height="510" rx="10" fill="#27221b" stroke="#e0a080" stroke-width="3"/>
<svg x="1232" y="246" width="320" height="490" viewBox="0 0 523 800" preserveAspectRatio="xMidYMid slice">
<rect width="523" height="800" fill="#27221b"/>
<!-- portrait: left out of the public repo -->
</svg>
</svg>`
