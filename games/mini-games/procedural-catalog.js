/**
 * CASHUP Mini-Games procedural variant index.
 * These are generated design configurations, NOT complete playable mini-games.
 * The mini-game launch target remains separately tracked in games/mini-games/catalog.json.
 */
const FAMILIES=[
{id:"tap-reaction",mechanics:["single-target","multi-target","false-target"],input:"tap"},
{id:"memory-sequence",mechanics:["sequence-recall","color-recall","sound-recall"],input:"tap"},
{id:"quick-math",mechanics:["addition","subtraction","multiplication"],input:"tap"},
{id:"word-sprint",mechanics:["anagram","missing-letter","word-match"],input:"keyboard"},
{id:"spot-difference",mechanics:["visual-difference","object-count","pattern-change"],input:"tap"},
{id:"tile-match",mechanics:["pair-match","triple-match","chain-match"],input:"tap"},
{id:"mini-maze",mechanics:["time-maze","key-maze","moving-walls"],input:"swipe"},
{id:"precision-drop",mechanics:["timed-drop","moving-target","stacking"],input:"tap"},
{id:"color-sort",mechanics:["tube-sort","grid-sort","sequence-sort"],input:"tap"},
{id:"shape-fit",mechanics:["rotate-fit","shadow-fit","tangram"],input:"drag"},
{id:"tiny-racer",mechanics:["lane-dodge","checkpoint","time-trial"],input:"swipe"},
{id:"micro-golf",mechanics:["putt-angle","obstacle-shot","wind-shot"],input:"drag"},
{id:"bubble-pop",mechanics:["color-chain","angle-shot","combo-clear"],input:"drag"},
{id:"micro-fishing",mechanics:["bite-timing","reel-meter","species-match"],input:"tap"},
{id:"quick-quiz",mechanics:["true-false","four-choice","rapid-fire"],input:"tap"},
{id:"dice-challenge",mechanics:["target-total","risk-roll","sequence-roll"],input:"tap"},
{id:"card-snap",mechanics:["higher-card","pair-find","suit-match"],input:"tap"},
{id:"domino-flash",mechanics:["chain-place","sum-match","block-run"],input:"tap"},
{id:"mini-arcade",mechanics:["breakout","paddle-catch","one-button-jump"],input:"tap"},
{id:"rhythm-tap",mechanics:["beat-hit","hold-release","pattern-beat"],input:"tap"},
{id:"animal-care",mechanics:["feed-match","groom-sequence","habitat-pick"],input:"tap"},
{id:"farm-minute",mechanics:["harvest-order","plant-match","delivery-sort"],input:"tap"},
{id:"parking-puzzle",mechanics:["slot-fit","traffic-slide","reverse-park"],input:"swipe"},
{id:"rescue-reflex",mechanics:["route-pick","object-catch","safe-choice"],input:"tap"},
{id:"daily-doodle",mechanics:["trace-shape","symmetry-draw","connect-dots"],input:"drag"}
];
const THEMES=["garden","space","underwater","city","castle","forest","desert","island","snow","carnival","museum","farm","harbor","mountain","neon","ancient","future","jungle","arctic","festival"];
const DIFFICULTIES=["easy","normal","hard","expert"];
const TOTAL_MINI_VARIANTS=6_500_000;
function hash32(v){let h=2166136261;for(let i=0;i<v.length;i++){h^=v.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function pick(a,seed,salt){return a[hash32(seed+":"+salt)%a.length];}
function miniGameAt(index){
 if(!Number.isSafeInteger(index)||index<0||index>=TOTAL_MINI_VARIANTS)throw new RangeError("Mini-game index must be between 0 and 6,499,999.");
 const id="CUM-"+String(index+1).padStart(7,"0"),family=FAMILIES[index%FAMILIES.length],seed=id+":"+family.id;
 return{id,title:"Mini "+pick(THEMES,seed,"theme")+" "+family.id+" "+(index+1),familyId:family.id,mechanic:pick(family.mechanics,seed,"mechanic"),theme:pick(THEMES,seed,"scene"),difficulty:pick(DIFFICULTIES,seed,"difficulty"),input:family.input,status:"generated-design-variant",playable:false,countedAsComplete:false,releaseGates:["unique-gameplay-loop","original-assets","accessibility","localization","device-qa","release-approval"]};
}
function getMiniGamePage({offset=0,limit=50}={}){if(!Number.isSafeInteger(offset)||offset<0||offset>=TOTAL_MINI_VARIANTS)throw new RangeError("offset must be in [0, 6,499,999].");if(!Number.isSafeInteger(limit)||limit<1||limit>500)throw new RangeError("limit must be in [1, 500].");const items=[];for(let i=offset;i<Math.min(TOTAL_MINI_VARIANTS,offset+limit);i++)items.push(miniGameAt(i));return{total:TOTAL_MINI_VARIANTS,offset,limit:items.length,items};}
module.exports={FAMILIES,miniGameAt,getMiniGamePage,TOTAL_MINI_VARIANTS};
