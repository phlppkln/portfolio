<template>
<figure class="feedback-figure">
<svg
viewBox="0 0 860 440"
xmlns="http://www.w3.org/2000/svg"
class="feedback-svg"
role="img"
aria-label="Assignment feedback flow"
>
<defs>
<marker id="fba" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
<polygon points="0 0, 8 3, 0 6" fill="#333"/>
</marker>
</defs>

<!-- ACTION PERFORMED -->
<rect x="300" y="12" width="260" height="46" rx="8" fill="#f0b429" stroke="#333" stroke-width="1.5"/>
<text x="430" y="41" text-anchor="middle" font-size="12" font-weight="bold" font-family="sans-serif" fill="#333" letter-spacing="1">ACTION PERFORMED</text>

<!-- Vertical stem -->
<line x1="430" y1="58" x2="430" y2="100" stroke="#333" stroke-width="1.5"/>

<!-- Horizontal branch line -->
<line x1="160" y1="100" x2="680" y2="100" stroke="#333" stroke-width="1.5"/>

<!-- Branch labels -->
<text x="295" y="96" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#333" letter-spacing="0.5">CORRECT STEP</text>
<text x="565" y="96" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#333" letter-spacing="0.5">WRONG ATTEMPT</text>

<!-- Left arrow down -->
<line x1="160" y1="100" x2="160" y2="158" stroke="#333" stroke-width="1.5" marker-end="url(#fba)"/>

<!-- Right arrow down -->
<line x1="680" y1="100" x2="680" y2="158" stroke="#333" stroke-width="1.5" marker-end="url(#fba)"/>

<!-- CORRECT STEP box -->
<rect x="35" y="158" width="250" height="58" rx="8" fill="#eeeeee" stroke="#555" stroke-width="1.5"/>
<text text-anchor="middle" font-size="11" font-family="sans-serif" fill="#555">
<tspan x="160" y="183">No help, maybe confirm</tspan>
<tspan x="160" dy="17">correctness and encourage</tspan>
</text>

<!-- NUMBER OF WRONG ATTEMPTS? box -->
<rect x="525" y="158" width="300" height="56" rx="8" fill="#f0b429" stroke="#333" stroke-width="1.5"/>
<text text-anchor="middle" font-size="12" font-weight="bold" font-family="sans-serif" fill="#333">
<tspan x="675" y="182">NUMBER OF</tspan>
<tspan x="675" dy="17">WRONG ATTEMPTS?</tspan>
</text>

<!-- Fan lines -->
<line x1="675" y1="214" x2="107" y2="300" stroke="#333" stroke-width="1.5" marker-end="url(#fba)"/>
<line x1="675" y1="214" x2="322" y2="300" stroke="#333" stroke-width="1.5" marker-end="url(#fba)"/>
<line x1="675" y1="214" x2="537" y2="300" stroke="#333" stroke-width="1.5" marker-end="url(#fba)"/>
<line x1="675" y1="214" x2="752" y2="300" stroke="#333" stroke-width="1.5" marker-end="url(#fba)"/>

<!-- Fan number labels -->
<text x="391" y="264" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#333" stroke="white" stroke-width="4" paint-order="stroke">1</text>
<text x="498" y="257" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#333" stroke="white" stroke-width="4" paint-order="stroke">2</text>
<text x="606" y="257" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#333" stroke="white" stroke-width="4" paint-order="stroke">3</text>
<text x="713" y="260" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#333" stroke="white" stroke-width="4" paint-order="stroke">4</text>

<!-- LEAF BOX 1 -->
<rect x="10" y="300" width="194" height="130" rx="8" fill="white" stroke="#555" stroke-width="1.5"/>
<text text-anchor="middle" font-size="10.5" font-family="sans-serif" fill="#333">
<tspan x="107" y="324">State that the step is</tspan>
<tspan x="107" dy="15">not well suited to achieve</tspan>
<tspan x="107" dy="15">the solution, encourage</tspan>
<tspan x="107" dy="15">to reconsider and try</tspan>
<tspan x="107" dy="15">something different</tspan>
</text>

<!-- LEAF BOX 2 -->
<rect x="218" y="300" width="194" height="130" rx="8" fill="white" stroke="#555" stroke-width="1.5"/>
<text text-anchor="middle" font-size="10.5" font-family="sans-serif" fill="#333">
<tspan x="315" y="324">Explain the rule or</tspan>
<tspan x="315" dy="15">precondition again and</tspan>
<tspan x="315" dy="15">ask the user which step</tspan>
<tspan x="315" dy="15">would be more</tspan>
<tspan x="315" dy="15">appropriate</tspan>
</text>

<!-- LEAF BOX 3 -->
<rect x="426" y="300" width="194" height="130" rx="8" fill="white" stroke="#555" stroke-width="1.5"/>
<text text-anchor="middle" font-size="10.5" font-family="sans-serif" fill="#333">
<tspan x="523" y="324">Explain the rule/</tspan>
<tspan x="523" dy="15">precondition again and</tspan>
<tspan x="523" dy="15">give a hint toward</tspan>
<tspan x="523" dy="15">the solution</tspan>
</text>

<!-- LEAF BOX 4 -->
<rect x="634" y="300" width="194" height="130" rx="8" fill="white" stroke="#555" stroke-width="1.5"/>
<text text-anchor="middle" font-size="10.5" font-family="sans-serif" fill="#333">
<tspan x="731" y="324">Tell the correct step</tspan>
<tspan x="731" dy="15">and explain why</tspan>
<tspan x="731" dy="15">the action was wrong</tspan>
</text>
</svg>
<figcaption>Feedback system for assignments in experiments.</figcaption>
</figure>
</template>

<style scoped lang="scss">
.feedback-figure {
margin: 1.5rem 0 0.5rem;
}

.feedback-figure figcaption {
padding: 0.4rem 0.25rem 0;
font-size: 0.82rem;
color: $text-secondary;
font-style: italic;
}

.feedback-svg {
width: 100%;
height: auto;
display: block;
border: 1px solid $border;
border-radius: 0.5rem;
background: $surface;
}
</style>
