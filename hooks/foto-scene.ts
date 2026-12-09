// The foto theme's backdrop: a photo rebuilt pixel by pixel as vector rows
// (170 by 260, 64 colors), small and framed on the right, sharp, still.
// The photo is kept out of this public repo: put your own rows, in a
// 170 by 260 viewBox, where the photo comment is.
export const FOTO_SCENE_ID = 'foto'

export const FOTO_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMid slice">
<rect width="1600" height="1000" fill="#15130f"/>
<!-- frame -->
<rect x="1222" y="240" width="340" height="510" rx="10" fill="#27221b" stroke="#e0a080" stroke-width="3"/>
<svg x="1232" y="250" width="320" height="490" viewBox="0 0 170 260" preserveAspectRatio="xMidYMid slice">
<rect width="170" height="260" fill="#27221b"/>
<!-- photo: left out of the public repo -->
</svg>
</svg>`
