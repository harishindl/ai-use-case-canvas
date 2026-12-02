/* AI Use Case Canvas – scoring.js · MIT License · © 2026 Harish Thotli */
// Scoring model and EU AI Act tiers
const TIERS={minimal:'Minimal risk',limited:'Limited risk (transparency duties)',high:'High risk',prohibited:'Prohibited practice'};
const COL={minimal:'#0a8f86',limited:'#0a8f86',high:'#c2410c',prohibited:'#b91c1c'};
function score(u){const w=state.weights,sum=w.V+w.F+w.D+w.R||1;const raw=(w.V*u.V+w.F*u.F+w.D*u.D+w.R*(6-u.R))/sum;let s=Math.round((raw-1)/4*100);if(u.tier==='prohibited')s=0;return s;}
function next(u){if(u.tier==='prohibited')return'Stop – not permitted';const s=score(u);if(u.tier==='high')return'Legal & conformity check first';if(s>=70&&u.F>=4)return'Quick win – pilot now';if(s>=70)return'Strategic – plan & fund';if(s>=50)return u.D<3?'Fix data first':'Validate with business';return'Park for later';}
