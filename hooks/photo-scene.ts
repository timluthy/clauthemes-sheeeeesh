// A photo redrawn as green vector tones, pinned to the right, with the falling
// 1s and 0s behind it. The traced portrait is kept out of this public repo: put
// your own traced <svg> where the portrait comment is.
export const PHOTO_SCENE_ID = 'photo-rain'

export const PHOTO_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="trail" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#00ff66" stop-opacity="0"/>
<stop offset="0.7" stop-color="#00e05a" stop-opacity="0.7"/>
<stop offset="0.97" stop-color="#5dff9a"/>
<stop offset="1" stop-color="#d8ffe4"/>
</linearGradient>
<radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
<stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
<stop offset="1" stop-color="#000000" stop-opacity="0.7"/>
</radialGradient>
<text id="s0" fill="url(#trail)"><tspan x="0" y="0">1</tspan><tspan x="0" y="44">1</tspan><tspan x="0" y="88">0</tspan><tspan x="0" y="132">0</tspan><tspan x="0" y="176">0</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">0</tspan><tspan x="0" y="308">0</tspan><tspan x="0" y="352">1</tspan><tspan x="0" y="396">0</tspan><tspan x="0" y="440">1</tspan><tspan x="0" y="484">1</tspan><tspan x="0" y="528">1</tspan><tspan x="0" y="572">1</tspan><tspan x="0" y="616">0</tspan><tspan x="0" y="660">0</tspan><tspan x="0" y="704">0</tspan><tspan x="0" y="748">1</tspan><tspan x="0" y="792">0</tspan><tspan x="0" y="836">0</tspan><tspan x="0" y="880">1</tspan><tspan x="0" y="924">0</tspan></text>
<text id="s1" fill="url(#trail)"><tspan x="0" y="0">0</tspan><tspan x="0" y="44">1</tspan><tspan x="0" y="88">0</tspan><tspan x="0" y="132">1</tspan><tspan x="0" y="176">1</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">1</tspan><tspan x="0" y="308">0</tspan><tspan x="0" y="352">1</tspan><tspan x="0" y="396">1</tspan><tspan x="0" y="440">0</tspan><tspan x="0" y="484">0</tspan><tspan x="0" y="528">1</tspan><tspan x="0" y="572">0</tspan><tspan x="0" y="616">1</tspan><tspan x="0" y="660">0</tspan><tspan x="0" y="704">0</tspan><tspan x="0" y="748">0</tspan><tspan x="0" y="792">1</tspan><tspan x="0" y="836">0</tspan><tspan x="0" y="880">1</tspan><tspan x="0" y="924">0</tspan></text>
<text id="s2" fill="url(#trail)"><tspan x="0" y="0">1</tspan><tspan x="0" y="44">1</tspan><tspan x="0" y="88">1</tspan><tspan x="0" y="132">0</tspan><tspan x="0" y="176">1</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">1</tspan><tspan x="0" y="308">0</tspan><tspan x="0" y="352">1</tspan><tspan x="0" y="396">1</tspan><tspan x="0" y="440">0</tspan><tspan x="0" y="484">1</tspan><tspan x="0" y="528">1</tspan><tspan x="0" y="572">1</tspan><tspan x="0" y="616">0</tspan><tspan x="0" y="660">1</tspan><tspan x="0" y="704">0</tspan><tspan x="0" y="748">1</tspan><tspan x="0" y="792">0</tspan><tspan x="0" y="836">1</tspan><tspan x="0" y="880">0</tspan><tspan x="0" y="924">1</tspan></text>
<text id="s3" fill="url(#trail)"><tspan x="0" y="0">0</tspan><tspan x="0" y="44">0</tspan><tspan x="0" y="88">1</tspan><tspan x="0" y="132">0</tspan><tspan x="0" y="176">1</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">1</tspan><tspan x="0" y="308">0</tspan><tspan x="0" y="352">1</tspan><tspan x="0" y="396">1</tspan><tspan x="0" y="440">0</tspan><tspan x="0" y="484">0</tspan><tspan x="0" y="528">1</tspan><tspan x="0" y="572">0</tspan><tspan x="0" y="616">1</tspan><tspan x="0" y="660">0</tspan><tspan x="0" y="704">1</tspan><tspan x="0" y="748">1</tspan><tspan x="0" y="792">0</tspan><tspan x="0" y="836">1</tspan><tspan x="0" y="880">0</tspan><tspan x="0" y="924">0</tspan></text>
<text id="s4" fill="url(#trail)"><tspan x="0" y="0">1</tspan><tspan x="0" y="44">1</tspan><tspan x="0" y="88">0</tspan><tspan x="0" y="132">0</tspan><tspan x="0" y="176">0</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">1</tspan><tspan x="0" y="308">0</tspan><tspan x="0" y="352">0</tspan><tspan x="0" y="396">1</tspan><tspan x="0" y="440">1</tspan><tspan x="0" y="484">0</tspan><tspan x="0" y="528">1</tspan><tspan x="0" y="572">0</tspan><tspan x="0" y="616">0</tspan><tspan x="0" y="660">0</tspan><tspan x="0" y="704">1</tspan><tspan x="0" y="748">1</tspan><tspan x="0" y="792">0</tspan><tspan x="0" y="836">0</tspan><tspan x="0" y="880">0</tspan><tspan x="0" y="924">0</tspan></text>
<text id="s5" fill="url(#trail)"><tspan x="0" y="0">0</tspan><tspan x="0" y="44">0</tspan><tspan x="0" y="88">0</tspan><tspan x="0" y="132">0</tspan><tspan x="0" y="176">0</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">0</tspan><tspan x="0" y="308">1</tspan><tspan x="0" y="352">1</tspan><tspan x="0" y="396">0</tspan><tspan x="0" y="440">0</tspan><tspan x="0" y="484">1</tspan><tspan x="0" y="528">0</tspan><tspan x="0" y="572">0</tspan><tspan x="0" y="616">0</tspan><tspan x="0" y="660">0</tspan><tspan x="0" y="704">1</tspan><tspan x="0" y="748">0</tspan><tspan x="0" y="792">0</tspan><tspan x="0" y="836">0</tspan><tspan x="0" y="880">0</tspan><tspan x="0" y="924">1</tspan></text>
<text id="s6" fill="url(#trail)"><tspan x="0" y="0">0</tspan><tspan x="0" y="44">0</tspan><tspan x="0" y="88">0</tspan><tspan x="0" y="132">0</tspan><tspan x="0" y="176">0</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">1</tspan><tspan x="0" y="308">1</tspan><tspan x="0" y="352">1</tspan><tspan x="0" y="396">0</tspan><tspan x="0" y="440">1</tspan><tspan x="0" y="484">1</tspan><tspan x="0" y="528">0</tspan><tspan x="0" y="572">0</tspan><tspan x="0" y="616">0</tspan><tspan x="0" y="660">1</tspan><tspan x="0" y="704">0</tspan><tspan x="0" y="748">1</tspan><tspan x="0" y="792">0</tspan><tspan x="0" y="836">0</tspan><tspan x="0" y="880">0</tspan><tspan x="0" y="924">0</tspan></text>
<text id="s7" fill="url(#trail)"><tspan x="0" y="0">1</tspan><tspan x="0" y="44">1</tspan><tspan x="0" y="88">1</tspan><tspan x="0" y="132">1</tspan><tspan x="0" y="176">1</tspan><tspan x="0" y="220">0</tspan><tspan x="0" y="264">1</tspan><tspan x="0" y="308">1</tspan><tspan x="0" y="352">1</tspan><tspan x="0" y="396">1</tspan><tspan x="0" y="440">1</tspan><tspan x="0" y="484">1</tspan><tspan x="0" y="528">0</tspan><tspan x="0" y="572">0</tspan><tspan x="0" y="616">1</tspan><tspan x="0" y="660">0</tspan><tspan x="0" y="704">0</tspan><tspan x="0" y="748">1</tspan><tspan x="0" y="792">0</tspan><tspan x="0" y="836">0</tspan><tspan x="0" y="880">1</tspan><tspan x="0" y="924">1</tspan></text>
<linearGradient id="fadeleft" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#020804"/>
<stop offset="0.25" stop-color="#020804" stop-opacity="0"/>
</linearGradient>
</defs>
<style>
text{font-family:monospace;font-size:30px;font-weight:700}
.col{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}
@keyframes fall{from{transform:translate(0px,-1150px)}to{transform:translate(0px,1450px)}}
.c0{animation-duration:61s;animation-delay:-24s}
.c1{animation-duration:60s;animation-delay:-14s}
.c2{animation-duration:47s;animation-delay:-41s}
.c3{animation-duration:36s;animation-delay:-18s}
.c4{animation-duration:65s;animation-delay:-52s}
.c5{animation-duration:40s;animation-delay:-13s}
.c6{animation-duration:45s;animation-delay:-17s}
.c7{animation-duration:34s;animation-delay:-9s}
.c8{animation-duration:59s;animation-delay:-23s}
.c9{animation-duration:49s;animation-delay:-9s}
.c10{animation-duration:52s;animation-delay:-33s}
.c11{animation-duration:47s;animation-delay:-13s}
.c12{animation-duration:66s;animation-delay:-17s}
.c13{animation-duration:48s;animation-delay:-4s}
.c14{animation-duration:53s;animation-delay:-47s}
.c15{animation-duration:53s;animation-delay:-21s}
.c16{animation-duration:49s;animation-delay:-45s}
.c17{animation-duration:68s;animation-delay:-16s}
.c18{animation-duration:61s;animation-delay:-17s}
.c19{animation-duration:42s;animation-delay:-34s}
.c20{animation-duration:56s;animation-delay:-23s}
.c21{animation-duration:54s;animation-delay:-13s}
.c22{animation-duration:42s;animation-delay:-29s}
.c23{animation-duration:54s;animation-delay:-25s}
.c24{animation-duration:56s;animation-delay:-52s}
.c25{animation-duration:47s;animation-delay:-41s}
.c26{animation-duration:45s;animation-delay:-34s}
.c27{animation-duration:47s;animation-delay:-4s}
.c28{animation-duration:50s;animation-delay:-26s}
.c29{animation-duration:55s;animation-delay:-24s}
.c30{animation-duration:47s;animation-delay:-34s}
.c31{animation-duration:55s;animation-delay:-43s}
.c32{animation-duration:52s;animation-delay:-31s}
.c33{animation-duration:41s;animation-delay:-28s}
.c34{animation-duration:65s;animation-delay:-30s}
.c35{animation-duration:47s;animation-delay:-1s}
.c36{animation-duration:37s;animation-delay:-2s}
.c37{animation-duration:53s;animation-delay:-22s}
.c38{animation-duration:49s;animation-delay:-26s}
.c39{animation-duration:34s;animation-delay:-22s}
</style>
<rect width="1600" height="1000" fill="#020804"/>
<g class="col c0" opacity="0.86"><use href="#s0" x="15" y="318"/></g>
<g class="col c1" opacity="0.52"><use href="#s1" x="52" y="-275"/></g>
<g class="col c2" opacity="0.56"><use href="#s2" x="90" y="-357"/></g>
<g class="col c3" opacity="0.64"><use href="#s3" x="135" y="-161"/></g>
<g class="col c4" opacity="0.57"><use href="#s4" x="179" y="418"/></g>
<g class="col c5" opacity="0.46"><use href="#s5" x="215" y="352"/></g>
<g class="col c6" opacity="0.67"><use href="#s6" x="255" y="46"/></g>
<g class="col c7" opacity="0.32"><use href="#s7" x="288" y="320"/></g>
<g class="col c8" opacity="0.65"><use href="#s0" x="331" y="224"/></g>
<g class="col c9" opacity="0.30"><use href="#s1" x="375" y="344"/></g>
<g class="col c10" opacity="0.40"><use href="#s2" x="415" y="-97"/></g>
<g class="col c11" opacity="0.30"><use href="#s3" x="454" y="-96"/></g>
<g class="col c12" opacity="0.50"><use href="#s4" x="497" y="172"/></g>
<g class="col c13" opacity="0.79"><use href="#s5" x="532" y="128"/></g>
<g class="col c14" opacity="0.54"><use href="#s6" x="571" y="82"/></g>
<g class="col c15" opacity="0.56"><use href="#s7" x="610" y="-328"/></g>
<g class="col c16" opacity="0.63"><use href="#s0" x="657" y="-115"/></g>
<g class="col c17" opacity="0.37"><use href="#s1" x="697" y="270"/></g>
<g class="col c18" opacity="0.70"><use href="#s2" x="735" y="-359"/></g>
<g class="col c19" opacity="0.34"><use href="#s3" x="770" y="-262"/></g>
<g class="col c20" opacity="0.88"><use href="#s4" x="811" y="329"/></g>
<g class="col c21" opacity="0.89"><use href="#s5" x="850" y="-132"/></g>
<g class="col c22" opacity="0.39"><use href="#s6" x="892" y="420"/></g>
<g class="col c23" opacity="0.44"><use href="#s7" x="935" y="-165"/></g>
<g class="col c24" opacity="0.82"><use href="#s0" x="973" y="385"/></g>
<g class="col c25" opacity="0.75"><use href="#s1" x="1011" y="-205"/></g>
<g class="col c26" opacity="0.35"><use href="#s2" x="1057" y="344"/></g>
<g class="col c27" opacity="0.80"><use href="#s3" x="1090" y="-10"/></g>
<g class="col c28" opacity="0.87"><use href="#s4" x="1131" y="-232"/></g>
<g class="col c29" opacity="0.36"><use href="#s5" x="1174" y="438"/></g>
<g class="col c30" opacity="0.67"><use href="#s6" x="1215" y="-214"/></g>
<g class="col c31" opacity="0.75"><use href="#s7" x="1251" y="-361"/></g>
<g class="col c32" opacity="0.90"><use href="#s0" x="1290" y="424"/></g>
<g class="col c33" opacity="0.48"><use href="#s1" x="1340" y="22"/></g>
<g class="col c34" opacity="0.56"><use href="#s2" x="1370" y="-77"/></g>
<g class="col c35" opacity="0.82"><use href="#s3" x="1408" y="60"/></g>
<g class="col c36" opacity="0.88"><use href="#s4" x="1458" y="-239"/></g>
<g class="col c37" opacity="0.45"><use href="#s5" x="1494" y="-168"/></g>
<g class="col c38" opacity="0.35"><use href="#s6" x="1531" y="-68"/></g>
<g class="col c39" opacity="0.83"><use href="#s7" x="1569" y="190"/></g>
<!-- portrait, pinned right: left out of the public repo -->
<rect width="1600" height="1000" fill="url(#vignette)"/>
</svg>`
