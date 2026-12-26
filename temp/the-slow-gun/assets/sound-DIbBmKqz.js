(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={A:`.###.#...##...#######...##...#`,B:`####.#...#####.#...##...#####.`,C:`.#####....#....#....#.....####`,D:`####.#...##...##...##...#####.`,E:`######....####.#....#....#####`,F:`######....####.#....#....#....`,G:`.#####....#..###...##...#.####`,H:`#...##...#######...##...##...#`,I:`###...#....#....#....#...###..`,J:`..###...#....#....#.#..#..##..`,L:`#....#....#....#....#....#####`,M:`#...###.###.#.##...##...##...#`,N:`#...###..##.#.##..###...##...#`,O:`.###.#...##...##...##...#.###.`,P:`####.#...##...#####.#....#....`,R:`####.#...##...#####.#..#.#...#`,S:`.#####.....###.....##...#.###.`,T:`#####..#....#....#....#....#..`,U:`#...##...##...##...##...#.###.`,V:`#...##...##...#.#.#..#.#...#..`,W:`#...##...##...##.#.###.###...#`,X:`#...#.#.#...#....#...#.#.#...#`,Y:`#...#.#.#...#....#....#....#..`,0:`.###.#..###.#.###..##...#.###.`,4:`...#...##..#.#.#####...#....#.`,"-":`...............###............`,Q:`.###.#...##...##.#.##..#..##.#`,Z:`#####...#...#...#...#....#####`,1:`..#...##....#....#....#...###.`,2:`.###.#...#...#...#...#...#####`,3:`####.....#.###.....#....#####.`,5:`######....####.....#....#####.`,6:`.###.#....####.#...##...#.###.`,7:`#####....#...#...#...#....#...`,8:`.###.#...#.###.#...##...#.###.`,9:`.###.#...#.####....#....#.###.`,"%":`##..###.#...#...#...#.##...##.`,".":`.........................#....`,",":`....................#....#....`,":":`.....#..............#.........`,"+":`.......#...###...#............`,"/":`....#...#...#...#...#.........`,K:`#...##..#.###..#.#..#..#.#...#`,"(":`.#...#....#....#....#.....#...`,")":`#.....#....#....#....#...#....`,";":`.....#..............#....#....`,'"':`#.#..#.#......................`,"&":`.#...#.#...#...#.#.##..#..##.#`,"?":`.###.#...#...#...#.........#..`,"'":`#....#........................`,"!":`#....#....#....#.........#....`," ":`..............................`},t=new Set(Object.keys(e));function n(e,t,n){if(t<0||n<0||n>=6)return!1;let r=0;for(let o of e){if(t<r+i(o))return t-r<5&&a(o)[n*5+(t-r)]===`#`;r+=i(o)}return!1}function r(e){return[...e].reduce((e,t)=>e+i(t),-1)}function i(e){return`!'.,:;`.includes(e)?2:`()`.includes(e)?3:e===`"`||e===`I`||e===` `?4:6}function a(t){let n=e[t];if(!n)throw Error(`No glyph for "${t}"`);return n}var o=5,s=9,c=5;function l(e,t=1/0){let i=e.map(e=>e.toUpperCase()),a=i.map((e,n)=>e.slice(0,Math.max(0,t-i.slice(0,n).join(``).length))),l=Math.max(...i.map(r))+10,u=i.length*s-3+10,d=u+c,f={u:Math.floor(l/2),v:d-1},p=(e,t)=>{if(t>=u-1)return t<d-1&&e<=f.u&&e>f.u-(d-1-t);let n=Math.min(e,l-1-e),r=Math.min(t,u-1-t);return n>=1&&r>=1&&n+r>=4},m=new Uint8Array(l*d);for(let e=0;e<d;e++)for(let t=0;t<l;t++){let c=!p(t,e)&&(p(t-1,e)||p(t+1,e)||p(t,e-1)||p(t,e+1)),u=Math.floor((e-o)/s),d=i[u],f=d!==void 0&&n(a[u],t-Math.floor((l-r(d))/2),e-o-u*s);m[e*l+t]=c||f?2:+!!p(t,e)}return{width:l,height:d,px:m,tip:f}}function u({width:e,height:t,px:n},r){let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=new ImageData(e,t);return n.forEach((e,t)=>{let n=r[e]??null;n!==null&&a.data.set([n>>16,n>>8&255,n&255,255],t*4)}),i.getContext(`2d`).putImageData(a,0,0),i}function d(e,t){return Math.max(1,Math.floor(Math.min(e/384,t/216)))}var f={sx:176,sy:68};function p(e,t,n,r=f){return{sx:r.sx+(e-t)*16,sy:r.sy+(e+t)*8-n*8}}var m={S:{name:`sofa`,tall:!1,loose:!0},T:{name:`table`,tall:!1,loose:!1},R:{name:`records`,tall:!1,loose:!1},Q:{name:`decks`,tall:!1,loose:!1},W:{name:`wardrobe`,tall:!0,loose:!0},B:{name:`bed`,tall:!1,loose:!1},C:{name:`chest`,tall:!1,loose:!0},K:{name:`worktop`,tall:!1,loose:!1},F:{name:`fridge`,tall:!0,loose:!0},X:{name:`boxes`,tall:!1,loose:!0},Y:{name:`crates`,tall:!0,loose:!0},G:{name:`bookshelf`,tall:!0,loose:!1},U:{name:`bath`,tall:!1,loose:!1},E:{name:`fireplace`,tall:!0,loose:!1},V:{name:`telly`,tall:!1,loose:!1},Z:{name:`Big Screen`,tall:!1,loose:!1,loud:!0},N:{name:`drawer`,tall:!1,loose:!1,shuts:!0},I:{name:`ironing board`,tall:!1,loose:!0},H:{name:`hall stand`,tall:!1,loose:!0},M:{name:`cabinet`,tall:!0,loose:!1},L:{name:`racks`,tall:!0,loose:!1},A:{name:`coat stand`,tall:!0,loose:!1},O:{name:`lamp`,tall:!0,loose:!1},J:{name:`traffic cone`,tall:!1,loose:!1},u:{name:`basin`,tall:!1,loose:!1},o:{name:`lavatory`,tall:!1,loose:!1}},h={g:[`I`,`shotgun`],p:[`N`,`pistol`],b:[`H`,`bat`],m:[`M`,`medkit`],v:[`W`,`vest`],a:[`A`,`jacket`]},g={c:`cage`,r:`rebecca`,j:`john`,s:`sharon`,1:`breacher1`,2:`breacher2`,3:`rifle1`,4:`rifle2`,5:`drone`},_=60/82.5,v=1.3;function y(e,t,n,r){let i=new Float32Array(Math.round(e*t));return r((t,r,a)=>{let o=Math.round(t*e),s=Math.floor(r*e);for(let t=0;t<s;t++){let r=o+t;(r<i.length||n)&&(i[r%i.length]+=a(t/e))}}),i.map(e=>.9*Math.tanh(e))}var b=2*Math.PI;function x(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0)/2**31}var S=(e,t,n,r)=>Math.max(0,Math.min(1,e/n,(t-e)/r)),ee=(e,t)=>e*2**(t/12),te=(e,t,n)=>{let r=0;for(let i=1;i<=n;i++)r+=Math.sin(b*t*i*e)/i;return r*.6},C=e=>Math.sin(b*(48*e+5*(1-Math.exp(-e*32))))*Math.exp(-e*11)*Math.min(1,e*900),w=(e,...t)=>n=>y(n,e*t.length+.1,!1,n=>t.forEach((t,r)=>n(r*e,e+.1,n=>.3*(Math.sin(b*t*n)+.2*Math.sin(b*t*3*n))*Math.exp(-n*34)*S(n,e+.1,.002,.02)))),T=w(.03,1318.5),E=w(.06,987.8,1318.5),ne=w(.06,1318.5,987.8),re=w(.08,164.8,155.6),D={x:.5,y:132/216},ie=2.4;function ae(e,t){let n=Math.floor(Math.min(384*e/t.width,216*e/t.height));return[Math.max(1,Math.min(e,n)),Math.ceil(e*ie)]}var oe=(e,t)=>({width:Math.ceil(384*e/t),height:Math.ceil(216*e/t)});function se(e,t,n,r={width:384,height:216}){let i=(e,t)=>t<0?Math.floor(t/2):Math.min(t,Math.max(0,e));return{x:i(Math.round(e.sx-r.width*D.x)+n.x,t.width-r.width),y:i(Math.round(e.sy-r.height*D.y)+n.y,t.height-r.height)}}function ce(e,t,{width:n,height:r}){let i=(e,t,n)=>Math.min(t+n,Math.max(t-n,e));return{sx:i(e.sx,t.sx,n*.36),sy:i(e.sy,t.sy,r*.24)}}function le(e=1.1){let t,n={sx:0,sy:0},r=0;return(i,a)=>{t??=n=i;let o=Math.min(1,Math.max(0,(a-r)/e)),s=o*o*(3-2*o),c={sx:t.sx+(n.sx-t.sx)*s,sy:t.sy+(n.sy-t.sy)*s};return(i.sx!==n.sx||i.sy!==n.sy)&&(t=c,n=i,r=a),c}}function ue(e=.22){let t=0,n=0,r=0,i=0;return(a,o,s)=>{a!==i&&(i=a,t=n=o),o!==n&&(t=n,n=o,r=s);let c=Math.min(1,Math.max(0,(s-r)/e));return{from:t,to:n,share:t===n?1:c*c*(3-2*c)}}}var de={up:{x:0,y:-1},right:{x:1,y:0},down:{x:0,y:1},left:{x:-1,y:0}},fe=2.2,pe=({x:e,y:t})=>({right:e>t,away:e+t<0});function me(e){let t=e,n={right:!1,away:!1},r=0,i=null;return{put(e){[t,i]=[e,null]},step(e,a,o){let s=e=>{i=null,a&&(n=pe(a),o({x:Math.floor(t.x),y:Math.floor(t.y)},a)&&(i={way:a,began:e}))};for(i||(r=0,s(e));i&&(e-i.began)*2.2>=1;)t={x:t.x+i.way.x,y:t.y+i.way.y},r++,s(i.began+1/fe);if(!i)return{...t,...n};let c=Math.floor((e-i.began)*fe*16)/16;return{x:t.x+i.way.x*c,y:t.y+i.way.y*c,...n,gone:r+c}}}}var O=525578,he={S:0xb4684c,s:0xe8a478,l:0xffd4a8},k={k:O,...he,h:1051676,H:1972788,i:4868212,z:3420220,e:787982,W:{eye:0xffffff},m:7094328,w:0xb8d8f8,R:2904220,r:5277912,q:0x98c4f0,g:0xc02840,G:8395824,t:2762808,n:{glow:0xc0c8d0},j:2896976,b:2760744,B:5918824,T:7647487},A={11:e=>e.replace(/[eW]/g,`l`)},ge=`
......kk.kkk.kk.......
....kkHHkHHikHHkk.....
..kkHHiiHHHiHHHHhkk...
.kHHiiHHHiiHHHHHhhk...
..kHiHHHiHHHHHHhhhhk..
.kHHHHHiHHHHHHHhhhhk..
.kHkHHHHHkHHHHhhhhk...
..klkHHllkkHHlhzzzk...
..kllllllhhlhhlszzk...
..khhhhllllllllsszk...
..kkkkkllkkkkkklssk...
..kleWWllleeWWllslk...
..kSSSllllSSSSlsslk...
..kllslllllllllssSk...
..kslSlllllwwwlssSk...
...kmmmllllllssSk.....
...ksllllllssSSk......
....kkslllsSSkk.......
......kkkSSSk.........
....kkrgkSSkgrkk......
...kqrrrgttgrrrRk.....
..kqrrrrgttgrrrrRRk...
..kqrkrrgntgrrkrRRk...
..kqrkrrrggrrrkrRRk...
..kqrkggggggggkrRRk...
..kggkrrrkgkgrkggGk...
...kkrrrkjkgrrrkkk....
...kqrrrkjjkrrrRRk....
...kqrrkjjjjkrrRRk....
...kqrrkjjkjkrrRRk....
...kkrkkjjkjkkrRkk....
....kkkkjjkkjkkkk.....
.....kkkkkkkkkkkk.....
.....kbBbbkkbBbbk.....
....ktbbbbkkbbbbbk....
....kkkkkkkkkkkkkk....
`,[_e,j,et,tt]=M(k,ge,A,{11:e=>e.replace(`eWW`,`WWe`).replace(`eeWW`,`WWee`)},{9:()=>`..kkkkkllkkkkllsszk...`,10:()=>`..kWWWllllWWWWllssk...`,11:()=>`..kWeWllllWeWWllslk...`,15:()=>`...kleellllllssSk.....`,16:()=>`...kleellllssSSk......`}),nt={22:e=>`kkkkrrrr`+e.slice(8),23:e=>`WBtslrrr`+e.slice(8),24:e=>`kkkkkk`+e.slice(6),25:e=>`.....k`+e.slice(6)},rt={19:e=>`kkkkkk`+e.slice(6),20:e=>`WBtslrrr`+e.slice(8),21:e=>`kkkkkrrr`+e.slice(8),22:e=>`.....k`+e.slice(6),23:e=>`.....k`+e.slice(6),24:e=>`.....k`+e.slice(6),25:e=>`.....k`+e.slice(6)},[,it,at]=M(k,ge,nt,{...nt,...A}),ot={18:e=>`kkkkkkkk`+e.slice(8),19:e=>`kttttttk`+e.slice(8),20:e=>`ktwwwwtk`+e.slice(8),21:e=>`ktwwwwtk`+e.slice(8),22:e=>`kttslttk`+e.slice(8),23:e=>`kkkslrrr`+e.slice(8),24:e=>`..kkkk`+e.slice(6),25:e=>`.....k`+e.slice(6)},[,st,ct]=M(k,ge,ot,{...ot,...A}),[,lt]=M(k,ge,ca({18:[0,`.kkkk.kkkSSSkkkkk.....`],19:[0,`kslllkrgkSSkgkllsk....`],20:[0,`kslssqrrgttgrksslsk...`],21:[0,`.kSSkqrrgttgrrkSSkRk..`],22:[0,`.kqrrqrrgntgrrqrrrRk..`],23:[0,`..kqrrrrrggrrrrrrRRk..`],24:[0,`...kqrrggggggrrrRRk...`],25:[0,`....kkrrrkgkgrrRkkk...`]})),ut=`
......kk.kkk.kk.......
....kkHHkHHikHHkk.....
..kkHHiiHHHiHHHHhkk...
.kHHiiHHHiiHHHHHhhk...
..kHiHHHiHHHHHHhhhhk..
.kHHHHHiHHHHHHHhhhhk..
.kHHHHHHHHiHHHHhhhk...
..kHHHHHHHHHHHHhhhk...
..klzzzHHHHiHHHhhhk...
..klzzzzHHHHHHHhhhk...
..kllzSlHHHHHHHhhhk...
..klllsSzHHHHHHhhhk...
..klllllzzHHHHhhhk....
..kslllszzzHHhhhhk....
...kslllszzzhhhhk.....
...kkslllszzhhhkk.....
.....kkslssskkk.......
......kkSsssSk........
......kkkSSSkk........
....kkggggggggkk......
...kqrrrrrrrrrrRk.....
..kqrrrrrrrrrrrrRRk...
..kqrkrrrrrrrrkrRRk...
..kqrkrrrrrrrrkrRRk...
..kqrkggggggggkrRRk...
..kggkrrrrrrrrkggGk...
...kkrrrrrrrrrrkkk....
...kqrrrrRRrrrrRRk....
...kqrrrrRRrrrrRRk....
...kqrrrrkkrrrrRRk....
...kkrrrrkkrrrrRkk....
....kkkkjjkkjkkkk.....
.....kkkkkkkkkkkk.....
.....kbBbbkkbBbbk.....
....ktbbbbkkbbbbbk....
....kkkkkkkkkkkkkk....
`,[dt,ft]=M(k,ut,rt),pt=N(k,`
..kjjBk
..kkkkk
.kbBbbk
ktbbbbk
kkkkkkk
`),mt=(e,t)=>function(e){return ia(e,(e,t)=>[e+Math.round(Math.max(0,5*(1-t/28))),t<29?t-1:t])}(N(k,e.split(`
`).filter(e=>e.trim()).map((e,n)=>t[n]??`........`+e).join(`
`))),ht=mt(ge,{10:`..........kkkllllllkkkllssk...`,11:`..........kSlkkllkkSllllslk...`,12:`..........kSSSllllSSSlllslk...`,14:`..........kseeeelllwwwlssSk...`,15:`...........kTTTTellllssSk.....`,16:`...........kmmmmlllsSSSk......`,18:`....kkkkk.....kkkSSSk.........`,19:`...kslgrrkkkkrgkSSkgrkk.......`,20:`...kkkkrrrrqrrrgttgrrrRk......`,21:`....kkkkkkkkkkkkkkkrrrrRk.....`,22:`...ksllggqqqqqrrrrrrrrRRRk....`,23:`...kkslggrrrrrrrrRRRRRRRRk....`,24:`....kkkkkkRRRRRRRRkkkkkkk.....`,25:`..........kkkkkkkkgrrrRRk.....`,26:`...........kqggggggggggRRk....`}),gt=mt(ut,{18:`...kkkkk......kkkSSSkk........`,19:`..kslgrrkkkkkkggggggggkk......`,20:`..kkkkrrrrrrrrrrrrrrrrrRk.....`,21:`......kkkkrrrrrrrrrrrrrrRk....`,22:`..........kkrrrrrrrrrrrrRRk...`,23:`............krrrrrrrrrrrRRk...`,24:`............kggggggggggGGk....`,25:`............krrrrrrrrrrrk.....`,26:`...........kqrrrrrrrrrrRk.....`}),_t={k:O,...he,O:9186336,o:0xd05c28,i:0xf89448,W:{eye:0xffffff},c:{glow:0xb8d0e4},C:7376036,b:3287616,B:4735064,D:7629956,d:5000278,e:0xa0a0aa,E:2500140,G:{glow:0xffffff},m:0xa03038,p:0xf09078,j:3702940,J:2380904,n:{glow:0xb0b0b8},y:{glow:0xffffff},P:{glow:9496712}},en=`
.....kkkkkkkk.......
...kkooiiioookk.....
..kooiiiiooooook....
.kooiiioooooooook...
.koiioooooooooooOk..
kooooooooooooooooOk.
koolloollllooooooOk.
kolllllllllllooooOk.
kollllllllllllsooOk.
kkkkkkllkkkkkkkooOk.
kkWcckkkkWccckssoOk.
kkcCckllkcCcckssoOk.
kokkkkllkkkkklssoOk.
kopplllllppllssooOk.
.kollmmllllllsooOk..
.kookslllllsskooOk..
..kkkksssssSkkkkk...
...kBBknknkkBBk.....
..kBbbbDBbbbbbBk....
.kBbbbbbbbbbbbbBk...
.kBbkkkkkkkkkkkbbk..
.kBkddddddddddekbk..
.kkkdGGGdnededekBk..
.kslkdGGddedenekbk..
.kllkkdddddddddekk..
..kkEkkkkkkkkkkkk...
...kEEEEEEEEEEk.....
...kkkkkkkkkkkk.....
....kjjjJkjjJk......
....kjsJkkjjJk......
....kjjJk.kjJk......
...kkbbbk.kbbkk.....
..kbDbbbkkbDbbbk....
..kkkkkkkkkkkkkk....
`,tn=ca({4:[17,`k`],5:[17,`k`],6:[17,`k`],7:[17,`k`],8:[14,`kkkk`],9:[14,`kPPk`],10:[14,`kPek`],11:[14,`klsk`],12:[14,`kPek`],13:[14,`klssk`],14:[14,`kPkssk`],15:[14,`kkkssk`],16:[15,`kssk`],17:[14,`kBbbk`],18:[15,`BBbk`],19:[16,`Bbk`]}),nn={22:e=>e.replace(`nedede`,`enened`),23:e=>e.replace(`dedene`,`nededn`)},[,rn,an,on]=M(_t,en,tn,{...tn,14:e=>tn[14](e.replace(`lmml`,`lkkl`)),15:e=>tn[15](e.replace(`kslll`,`ksmll`))},{...tn,...nn}),[sn,cn,ln]=M(_t,en,nn,{10:e=>e.replace(/[cC]/g,`W`),11:e=>e.replace(`cCc`,`cWW`)}),[un,dn,fn]=M({..._t,c:9480376,C:1583160,W:{eye:0xffffff}},en,{10:e=>e.replace(`Wcck`,`WCck`).replace(`Wccck`,`WCcck`),11:e=>e.replaceAll(`C`,`c`)},ca({17:[0,`.kkkkkkkkkkkkkkkk...`],18:[0,`.kkddddddddddekBk...`],19:[0,`kskdCCCdnededekslk..`],20:[0,`kllkdCCddedenekllk..`],21:[0,`.kkkddddddddddekkk..`],22:[0,`..kBkkkkkkkkkkkBk...`],23:[0,`...kBbbbbbbbbbBk....`],24:[0,`...kBbbbbbbbbbBk....`]})),pn=(e,t,n)=>ca(Object.fromEntries([`kkkkkkkk`,`kbbbbbbk`,`kb${n.repeat(4)}bk`,`kb${n.repeat(4)}bk`,`kbbslbbk`,`kkkslkkk`,`..kkkk`].map((n,r)=>[e+r,[t,n]]))),[,mn]=M({..._t,c:9480376,C:1583160},en,pn(17,0,`e`)),hn=N(_t,`
.....kkkkkkkk.......
...kkooiiioookk.....
..kooiiiiooooook....
.kooiiioooooooook...
.koiioooooooooooOk..
kooooooooooooooooOk.
kooiioooiioooooooOk.
kooiooooiooooooOoOk.
koiioooiiooooooOoOk.
kkkoooOoooooOooOOOk.
kWkoooOoooooOooOOOk.
kkkooOooooooOoOOOOk.
kloooOooooooOoOOOOk.
kloooOoooooOooOOOOk.
.koooOoooooOooOOOk..
.kooOooOoooOoOOOOk..
..kkOOkOOOkOOOkkk...
...kBBknknkkBBk.....
..kBbbbbbbbbbbbBk...
.kBbbbbbbbbbbbbBk...
.kBbbbbbbbbbbbbbbk..
.kBkbbbbbbbbbbkBbk..
.kBkbbbbbbbbbbkBbk..
.kBkbbbbbbbbbbkBbk..
.kkkkbbbbbbbbbkkkk..
..kkEkkkkkkkkkkkk...
...kEEEEEEEEEEk.....
...kkkkkkkkkkkk.....
....kjjjJkjjJk......
....kjjJkkjjJk......
....kjjJk.kjJk......
...kkbbbk.kbbkk.....
..kbDbbbkkbDbbbk....
..kkkkkkkkkkkkkk....
`),gn=N(_t,`
..kjjJk
.kkbbbk
kbDbbbk
kkkkkkk
`),_n={k:O,S:7890052,s:9741520,l:0xacd0ff,w:{glow:0xf4fcc8},y:0xc8e878,Y:9214016,z:4994072,B:0xa88438,u:3696880,e:1581104,W:{eye:0xffffff},m:3938360,a:5012688,A:1848432,q:{glow:0xe8f0ff},g:0xd8e8e0,G:{glow:5308272},t:1710118,b:2762804,V:{eye:5308272}},er=e=>e.replace(/[eW]/g,`l`),tr=ca({0:[5,`ktttttttk`],1:[3,`ktt`],2:[12,`tttk`],3:[14,`ttk`],4:[15,`ttk`],5:[15,`ttk`],6:[15,`ttk`],7:[15,`ttk`],8:[14,`kttk`],9:[13,`kbbtk`],10:[13,`kbqbtlk`],11:[13,`kbbbtllk`],12:[13,`kbbtlsk`],13:[14,`kkklsk`],14:[17,`klsk`],15:[17,`klsk`],16:[17,`klsk`],17:[16,`klsk`],18:[15,`kllsk`],19:[13,`kllssk`],20:[12,`lllssk`],21:[10,`lllssk`],22:[10,`kkkkk....`],23:[12,`k......`],24:[12,`k......`],25:[12,`k......`],26:[12,`k......`]}),nr=`
.....kkkkkkkkk........
...kkwwwwyywwkk.......
..kwwwwyywwwyyykk.....
.kwwwyywwwwyyyyyYk....
.kwwyywwwyyyyyyyYYk...
kwwyywwyyyyyyyyyYYk...
kwyywyyyyyyyyyYYYzk...
kyywyyylllyyYYzzzzk...
.kkyylllllllYzzzzzk...
.klllllllllllszzzzk...
.kBBBllllBBBBlszzzk...
.kuuuulluuuuulsszzk...
.kkkkkllkkkkkklsszk...
.kleWWllleeWWllsszk...
.kllullllllullssSk....
.kslqslllllsllsSkq....
..kslmmmllssssSkqk....
...kslmlllsssSkkq.....
....kkkssssSkk........
......kklsSk..........
...kkkqakllkkkk.......
..kaaaaqakllllsk......
.kaaqaaaaakkkllsk.....
.kaakaaqaaaAkkllsk....
.ktkkaaaaqaAk.klsk....
.ktkkqaaaaaAkklsk.....
.kGkkaaaqaaAkssk......
.kGkaaqaaaaqAkk.......
.kGkaaaaqaaaAAk.......
.kkkkkaaaaqaaAk.......
....kttkkkaaaAk.......
....kstk.kkkkkk.......
....kttk..ktsk........
...kkkkk.kkkkk........
..kkbbbk.kbbbk........
..ktbbbk.ktbbbk.......
..kkkkkk.kkkkkk.......
`,[rr,ir,ar,or,sr,cr,lr]=M(_n,nr,{13:er},{13:e=>e.replace(`eWW`,`WWe`).replace(`eeWW`,`WWee`)},tr,{...tr,13:e=>tr[13](er(e))},ca({12:[2,`WWWkllkWWWW`],13:[2,`WeWWlllWeWW`],16:[5,`kmk`]}),ca({6:[18,`kkk`],7:[18,`kVk`],8:[17,`kkVkk`],9:[17,`kVVVk`],10:[17,`kllsk`],11:[17,`klssk`],12:[18,`klsk`],13:[18,`klsk`],14:[18,`klsk`],15:[18,`klsk`],16:[17,`kllsk`],17:[16,`kllsk`],18:[15,`kllsk`],19:[13,`kllssk`],20:[12,`lllssk`],21:[10,`lllssk`],22:[10,`kkkkk....`],23:[12,`k......`],24:[12,`k......`],25:[12,`k......`],26:[12,`k......`]})),[,ur]=M(_n,nr,pn(20,0,`g`)),dr=N(_n,`
.....kkkkkkkkk........
...kkwwwwyywwkk.......
..kwwwwyywwwyyykk.....
.kwwwyywwwwyyyyyYk....
.kwwyywwwyyyyyyyYYk...
kwwyywwyyyyyyyyyYYk...
kwyywyyyyyyyyyyyYYk...
kyzzzyyyyyyyyyyyYYk...
.kzzzzyyyyyyyyyYYYk...
.kzzzzzyyyyyyyyYYYk...
.klzzzzyyyyyyyyYYYk...
.kllzSlzyyyyyyYYYYk...
.kullSszzyyyyyYYYk....
.kllsszzzzyyyYYYYk....
.kllsqszzzzyYYYYk.....
..kksqszzzzzYYk.......
....kkszzzzSkk........
......klssSk..........
......kllsSk..........
......kllsSk..........
...kkkkllkaqkkk.......
..ksllllkaqaaaak......
.ksllkkkaaaaaqaak.....
ksllkkAaaaqaakaak.....
kslk.kAaqaaaakktk.....
.kslkkAaaaaaqkktk.....
..ksskAaaqaaakkGk.....
...kkAqaaaaqaakGk.....
...kAAaaaqaaaakGk.....
...kAaaqaaaakkkkk.....
...kAaaakkkttk........
...kkkkkk.ktsk........
....kstk..kttk........
....kkkkk.kkkkk.......
....kbbbk.kbbbkk......
...kbbbtk.kbbbtk......
...kkkkkk.kkkkkk......
`),fr=(e,t,n)=>ia(e,(e,r)=>r>29&&(e<t||e>n)?[-1,0]:[e,r]),pr=fr(rr,13,20),mr=fr(dr,0,0),hr=[N(_n,`
..ktsk
.kkkkk
kkbbbk
ktbbbk
kkkkkk
`),N(_n,`
..ktsk
.kkkkk
.kbbbk
kbbbtk
kkkkkk
`)],gr={k:O,m:7090216,S:8144432,s:0xac6c44,l:0xcc9060,h:0xf0c090,B:1839638,W:{eye:0xffffff},e:1052696,b:3941408,v:2371660,V:3425900,t:0xe8e4d8,T:0xb03040,d:2637916,r:0xb02438,g:1855544,G:1060895,y:0xe0c050,j:2896976,J:1843768},_r=`
........kkkkkkkkk...........
......kkllllllsskk..........
.....klhhhllllllsskk........
....klhhhlllllllsssSk.......
....klhhllllllllsssSk.......
...klhllllllllllssssSk......
...klllllllBBlBBlssSSk......
...klllllllllllllssSkk......
...klBBBBllkkkkkklsslk......
...klleWllleeWWlllSslk......
...klSSSlllSSSSllsSyk.......
...kllllSSlllllllssSk.......
...kllllBBBBBllllssSk.......
...klllBmmmmmBlllsSSk.......
....kllBlssslBllssSk........
....kkllBBBBBllssSSk........
......kksBBsSSSSSk..........
...kkkkkkSSSSSdSSkkkk.......
.kkllllskvSSSSvkttkllkk.....
kllhhllskvvvvvvkTtkllsSk....
klhhlllskVvvvvvkttkllssSk...
klhllddskVVvvvvktTkddlssk...
klllldlskkkkkkkkkkkldlssk...
kslllllllllllsklllllllssk...
ksldldllllhhlsklhlldldsSk...
.ksslddlllldldkldldllssk....
..kkksssssssskkssssskkk.....
....krrgrryrrgrryrrgk.......
....kggGggyggGggyggGk.......
....krrgrryrrgrryrrgk.......
....krrgrryrrgrryrrgk.......
....kyygyyyyygyyyyygk.......
....krrgrryrrgrryrrgk.......
....kggGggyggGggyggGk.......
....kkkkkkkkkkkkkkkkk.......
.....kjjjJkkkjjjJk..........
.....kjjjJkkkjjjJk..........
....kkbbbkk.kkbbbkk.........
...kbbbbbbk.kbbbbbbk........
...kkkkkkkk.kkkkkkkk........
`,[ei,ti,ni]=M(gr,_r,{6:e=>e.replace(`BBlBB`,`lllll`),7:e=>e.slice(0,11)+`BBlBB`+e.slice(16)},{9:e=>e.replace(/[eW]/g,`l`)}),ri=`klllldskkVVvvvvktTkldlssk...
kslldlskkVVvvvvkttklldssk...
ksllllsk.kVvvvvvkkkslllsk...
.kslldskkVvvvvvvvkklldsk....
kllsk..kVvvvvvvvvvk.kllsk...
kllskrrgrryrrgrryrrgkllsk...
kldlkggGggyggGggyggGkdlsk...
klllkrrgrryrrgrryrrgkllsk...
kslskrrgrryrrgrryrrgklssk...
.kkkkyygyyyyygyyyyygkkkk....`.split(`
`),ii={...Object.fromEntries(ri.map((e,t)=>[t+22,()=>e])),6:e=>e.replace(`BBlBB`,`lllll`),7:e=>e.slice(0,11)+`BBlBB`+e.slice(16)},{6:ai,7:oi,...si}=ii,[,ci,li,ui,di,fi,pi]=M(gr,_r,ii,{...ii,9:e=>e.replace(/[eW]/g,`l`)},si,{...ii,9:e=>e.replace(`eW`,`We`).replace(`eeWW`,`WWee`)},{...ii,8:e=>e.replace(`kBBBB`,`klWWl`).replace(`kkkkkk`,`lWWWWl`),9:e=>e.replace(`leW`,`WeW`).replace(`eeWW`,`WeWW`)},{6:ii[6],7:ii[7],...ca({16:[0,`......kkksBBsSSSSSk.........`],17:[0,`...kkkkhlllkSSdSkkkkkk......`],18:[0,`.kklllklslslkSSkhlllklkk....`],19:[0,`kllhhlklslsskvvklslslkllsk..`],20:[0,`klhhllkssssskvvklslsskllssk.`],21:[0,`klhlldkkSSSkvvvkssssskldssk.`],22:[0,`kllllkllssskVvvvkSSSkkldlsk.`],23:[0,`.klllkllsskVvvvvklllsklllk..`],24:[0,`.kllllllskVvvvvvkllssllllk..`],25:[0,`..kllllsskVvvvvvvklllllsk...`],26:[0,`...kkkskkVvvvvvvvkkssskk....`]})}),[,mi]=M(gr,_r,{...ii,...Object.fromEntries(Object.entries(pn(23,0,`t`)).map(([e,t])=>[e,n=>t(ii[Number(e)]?.(n)??n)]))}),hi=N(gr,`
........kkkkkkkkk...........
......kkllllllsskk..........
.....klhhhllllllsskk........
....klhhhlllllllsssSk.......
....klhhllllllllsssSk.......
...klhllllllllllssssSk......
...klllllllllllllssSSk......
...klllllllllllllssSSk......
...kBBlllSSllllllsssSk......
...klllllSlSllllllssSk......
...klllllSsSlllllssSk.......
...klllllySllllllssSk.......
...kBlllllllllllsssSk.......
...kBBlllllllllssSSSk.......
....kBBlllSSSSSSSSSk........
....kkBllsssssssSSkk........
......kklSSSSSSSSSk.........
...kkkkkllssdsssSSkkkk......
.kklllkttkvlsssvvkllllkk....
kllhhlkTtkVvvvvvvvklllsSk...
klhhllkttkVvvvvvvvkllssSk...
klhlldktTkVvvvvvvvkdllssSk..
kllldldkkkVvvvvvvvkldldssk..
kslldllkVVvvvvvvvvkldlssk...
.kslllskVVvvvvvvvvkllssk....
..kkkkkkVvvvvvvvvkkkkkk.....
....kttttttkkkttttttk.......
....kjjjjjttktttjjjjk.......
....krjjjtjjkjjtjjjrk.......
....kgjjjjjjkjjjjjjgk.......
....krjjjjjjkjjjjjjrk.......
....kgjjjjjjkjjjjjjgk.......
....krjjjjjJkjjjjjJrk.......
....kgjjjjjJkjjjjjJgk.......
....kkkkkkkkkkkkkkkkk.......
.....kjjjJkkkjjjJk..........
.....kjjjJkkkjjjJk..........
....kkbbbkk.kkbbbkk.........
...kbbbbbbk.kbbbbbbk........
...kkkkkkkk.kkkkkkkk........
`),gi=N(gr,`
..kjjjJk
.kkbbbkk
kbbbbbbk
kkkkkkkk
`),_i={k:O,H:9214128,h:5002860,d:2633280,V:{eye:0xff5030},v:{eye:10495e3},g:6318200,a:3950172,A:7371924,b:2238520,m:3158586,W:{eye:0xf0f8ff},p:7103568,j:3423312,J:2106934,B:5001312},ea=N(_i,`
......kkkkkkkkk........
....kkHHhhhhhhhkk......
...kHHhhhhhhhhhhhk.....
..kHHhhhhhhhhhhhddk....
..kHhhhhhhhhhhhhddk....
..kHhhhhhhhhhhhdddk....
..khhhhhhhhhhhhdddk....
.kkkkkkkkkkkkkhhddk....
.kVVVVVVVVVVVkkhddk....
.kvVVVVVVVVVvkkhddk....
.kkkkkkkkkkkkkhhddk....
..kddggggggddhhhdk.....
..kdgkgkgkggdhhddk.....
..kddggggggddhhdk......
...kkddddddddddkk......
....kkkkkkkkkkkk.......
...kkaaaaaaaaaakkk.....
..kaaAaaaaaaaabbaak....
.kaAakaaaaaaaakbaabk...
.kaaakAAaaaaabkbaabk...
.kaaakAaaaaaabkbaabk...
kkkkkkkkkkkkkkkkkkbk...
kWmmmmmmmmmmmmmmmkbk...
kkkkmmkkkkmmmkmmmkk....
..kggkAakkkmkkggkk.....
..kkkkaaaakkaabkk......
....kpppppppppbk.......
....kaakaakaakbk.......
....kkkkkkkkkkkk.......
....kjjjjkjjjjk........
....kjjjJkjjjJk........
....kjkkJkjkkJk........
....kjjJkkjjJk.........
...kkbbbk.kbbkk........
..kbBbbbkkbBbbbk.......
..kkkkkkkkkkkkkk.......
`),ta=N(_i,`
......kkkkkkkkk........
....kkHHhhhhhhhkk......
...kHHhhhhhhhhhhhk.....
..kHHhhhhhhhhhhhddk....
..kHhhhhhhhhhhhhddk....
..kHhhhhhhhhhhhdddk....
..kHhhhhhhhhhhhdddk....
..khhhhhhhhhhhhdddk....
.kkkkkkkhhhhhhhdddk....
.kvkhhhkkkkkkkkkddk....
.kkkhhhhhhhhhhhdddk....
..khhhhhhhhhhhdddk.....
..kdhhhhhhhhhddddk.....
..kddhhhhhhhddddk......
...kkddddddddddkk......
....kkkkkkkkkkkk.......
...kkaaaaaaaaaakkk.....
..kaaakkkkkkkkaaaak....
.kaAakAAAAAAAbkaaabk...
.kaaakAaaaaaabkaaabk...
.kaaakAaaaaaabkaaabk...
.kaaakAakkkkabkaaabk...
.kaabkaaaaaaabkaaabk...
.kkbbkaaaaaaabkabbk....
..kggkbbbbbbbbkggkk....
..kkkkkkkkkkkkkkkk.....
....kpppppppppbk.......
....kaakaakaakbk.......
....kkkkkkkkkkkk.......
....kjjjjkjjjjk........
....kjjjJkjjjJk........
....kjjJJkjjJJk........
....kjjJkkjjJk.........
...kkbbbk.kbbkk........
..kbBbbbkkbBbbbk.......
..kkkkkkkkkkkkkk.......
`),na=N(_i,`
..kjjJk
.kkbbbk
kbBbbbk
kkkkkkk
`),ra=({dabs:e,normals:t})=>[...e.map(e=>e===null?0:typeof e==`number`?16777216+e:33554432+(`eye`in e?e.eye:e.glow)),...t.map((t,n)=>{let r=e[n],i=typeof r==`object`&&!!r&&`eye`in r;return t.reduce((e,t)=>(e<<8)+Math.round((t*.5+.5)*255),+!!i)})];function ia(e,t,n=1){let{width:r,height:i,dabs:a,normals:o}=e,s=a.map((e,n)=>{let[a,o]=t(n%r,Math.floor(n/r));return a>=0&&a<r&&o>=0&&o<i?o*r+a:-1});return{width:r,height:i,dabs:s.map(e=>a[e]??null),normals:s.map(e=>{let[t,r,i]=o[e]??[0,0,1];return[t*n,r,i]})}}function aa(e,t){let{width:n}=e,r=e.dabs.slice(t*n,(t+1)*n),i=r.findIndex(e=>e!==null)+r.findLastIndex(e=>e!==null),a=ia(e,(e,t)=>[i-e,t],-1),o=e=>e<t*n;return{...e,dabs:e.dabs.map((e,t)=>o(t)?a.dabs[t]:e),normals:e.normals.map((e,t)=>o(t)?a.normals[t]:e)}}var oa=(e,t)=>ia(e,(e,n)=>[e,n<=t?n-1:n]),sa=({width:e,height:t,dabs:n,normals:r},i)=>({width:e,height:t+i,dabs:[...n,...Array(e*i).fill(null)],normals:[...r,...Array.from({length:e*i},()=>[0,0,1])]});function ca(e){return Object.fromEntries(Object.entries(e).map(([e,[t,n]])=>[e,e=>e.slice(0,t)+n+e.slice(t+n.length)]))}function M(e,t,...n){let r=t.split(`
`).filter(e=>e.trim()),i=n.map(t=>N(e,r.map((e,n)=>t[n]?.(e)??e).join(`
`)));return[N(e,t),...i]}function N(e,t){let n=t.split(`
`).filter(e=>e.trim()),r=Math.max(...n.map(e=>e.length)),i=n.at(-1),a=r-1-i.search(/[^.]/)-i.replace(/\.*$/,``).length+1,o=n.map(e=>`.`.repeat(Math.max(0,a))+e.padEnd(r+Math.max(0,-a),`.`)),s=r+Math.abs(a),c=o.length,l=o.flatMap(t=>[...t].map(n=>{if(n===`.`)return null;let r=e[n];if(r===void 0)throw Error(`No colour for "${n}" in "${t}"`);return r}));return{width:s,height:c,dabs:l,normals:la(l.map(e=>e!==null),s,c)}}function la(e,t,n){let r=(r,i)=>r>=0&&i>=0&&r<t&&i<n&&e[i*t+r],i=(e,t)=>{if(!r(e,t))return 0;let n=6;for(let i=-6;i<=6;i++)for(let a=-6;a<=6;a++)r(e+a,t+i)||(n=Math.min(n,Math.hypot(a,i)));return 6*Math.sqrt(1-(1-n/6)**2)};return e.map((e,n)=>{let r=n%t,a=Math.floor(n/t),o=(i(r-1,a)-i(r+1,a))/2,s=(i(r,a+1)-i(r,a-1))/2+.2,c=Math.hypot(o,s,1);return[o/c,s/c,1/c]})}function ua(e,t,n){let r=e.map((t,n)=>{let r=e[(n+1)%e.length];return{from:t,to:r,length:Math.hypot(r.x-t.x,r.y-t.y)}}),i=Math.floor(t*n*16)/16,a=i%r.reduce((e,t)=>e+t.length,0),o=r[0];for(o of r){if(a<o.length)break;a-=o.length}let{from:s,to:c}=o,l=Math.min(1,a/o.length);return{x:s.x+(c.x-s.x)*l,y:s.y+(c.y-s.y)*l,right:c.x-s.x>c.y-s.y,away:c.x-s.x+c.y-s.y<0,gone:i}}function da(e,t,n){let r=ua(e,Math.max(0,t-.2),n),i=ua(e,t+.2,n),a=i.x-r.x,o=i.y-r.y;if(Math.hypot(a,o)>.1)return{x:a,y:o};let{right:s,away:c}=ua(e,t,n);return s===c?{x:0,y:c?-1:1}:{x:c?-1:1,y:0}}var fa=16,pa=4,ma=2,ha=2;function ga(e,t,n){let[r,i]=[e,t].map((e,t)=>{let r=Array.from({length:fa},(r,i)=>eo(e,n,t===1,i)),i=r[fa/4],a=n.neck===void 0?[i]:[i,aa(i,n.neck)];return r.push(...a,...a.map(e=>oa(e,n.waist))),{left:r,right:r.map(to)}}),a=n.neck===void 0?1:2,o=({right:e,away:t})=>(t?i:r)[e?`right`:`left`];return{figures:[r,i].flatMap(e=>[...e.left,...e.right]),rest:(e,{out:t,glances:n=!1})=>o(e)[fa+(t?a:0)+(n?a-1:0)],pose:(e,t)=>o(t)[(Math.floor(e*fa)+fa/4)%fa]}}function _a(e){let t=e%fa/fa;return t<.5?{ahead:1-4*t,high:0}:{ahead:4*t-3,high:Math.round(ma*Math.sin((t-.5)*2*Math.PI))}}function eo(e,{waist:t,hem:n,legs:r,at:i,arms:a},o,s){let{width:c}=e,l=e.height+ha,u=r[+!!o],d=Array(c*l).fill(null),f=Array.from(d,()=>[0,0,1]),p=(e,t,n,r,i)=>{let a=e.dabs[n*e.width+t];a==null||t<0||t>=e.width||r<0||r>=c||i<0||(d[i*c+r]=a,f[i*c+r]=e.normals[n*e.width+t])},m=[_a(s),_a(s+fa/2)];for(let e of o?[1,0]:[0,1]){let{ahead:n,high:r}=m[e],a=Math.floor(c/2)+i[e],s=-4*n,d=l-1+Math.floor(pa/2*((o?-n:n)-1))-r,f=d-u.height+2;for(let e=t;e<=d;e++){let n=Math.round(e<f?s*(e-t)/(f-t):s);for(let t=0;t<u.width;t++)p(u,t,e<f?0:e-f+1,a+n+t,e)}}let h=Math.abs(m[0].ahead)>.5?1:ha;for(let r=0;r<=n;r++){let i=e.dabs.slice(r*c,(r+1)*c),o=i.findIndex(e=>e!==null),s=i.findLastIndex(e=>e!==null);if(o<0)continue;let l=a&&r>=a.from&&r<=a.to?Math.round(2*m[0].ahead*(r-a.from)/(a.to-a.from)):0,u=r>t?-2*(r-t)/(n-t):0,d=l&&a.left?{to:a.left[1],by:l}:{to:o,by:Math.round(u*m[0].ahead)},f=l&&a.right?{to:a.right[0],by:-l}:{to:s,by:Math.round(u*m[1].ahead)};for(let t=0;t<c;t++){let[n,i]=[d.to+d.by,f.to+f.by];p(e,t<=n?t-d.by:t>=i?t-f.by:Math.round(d.to+(t-n)*(f.to-d.to)/(i-n)),r,t,r+ha-h)}}return{width:c,height:l,dabs:d,normals:f}}var to=e=>ia(e,(t,n)=>[e.width-1-t,n],-1),no=24,ro=-14,io=-3.6,ao=9,oo=4,so=1.4,co=9;function lo(e){let t=no-e*ao;if(e<0||t<ro)return[];let n=[io-so/2,-2.9000000000000004];return[...n.map(e=>({x:e,y:t,z:co,way:[.35,-1,-.12],colour:0xffe6bc,power:7e3,inner:8,outer:75})),...n.map(e=>({x:e,y:t+oo,z:co,way:[.2,1,0],colour:0xff1808,power:1500,inner:20,outer:88}))]}var uo=({power:e,time:t},n)=>e.since===null||t-e.since>=n?!e.on:e.on,P=(e,t,n,r=0)=>((e-r)%t+t)%t<n,fo=1.6,po=.4,mo=5,ho=.3,go=4.3;function _o({waist:e,breath:t,faces:n,face:r,walks:i,push:a,walk:o=()=>0,stops:s=()=>!1,nerve:c,neck:l,wary:u,startled:d,ready:f}){let p=[u,aa(u,l)],m=aa(f,l),h=[...n,...p,d,f,m],g=new Map(h.map(t=>[t,oa(t,e)])),_=[f,g.get(f),m,g.get(m)],v=_.map(to),y=Array.from({length:6},(e,t)=>t?sa(d,t):d),b=e=>{let{time:n,power:{on:a,since:s},burst:l,torch:u,holding:f,heading:m}=e,h=l===void 0?t:t*.6,b=P(n,h*2,h,l===void 0?0:c*7);if(l!==void 0&&!u&&!f){let e=l-c;if(e<0)return p[0];if(e<ho)return y[Math.round(mo*Math.sin(e/ho*Math.PI))];if(e<ho*2)return d;if(!m?.away)return(m?.right?v:_)[(P(n,go*t,.7,c*30)?2:0)+ +!!b]}if(m?.away)return i[o(e)].rest(m,{out:b});let x=a||s===null?-1:n-s-c;return x>=0&&x<fo&&!u&&!f?p[Math.floor(x/po)%2]:b?g.get(r(e)):r(e)};return{figures:[...h,...g.values(),...v,...y,...[...i,...a?[a]:[]].flatMap(e=>e.figures)],pose:b,walk:e=>i[o(e)],push:a,stops:e=>e.burst!==void 0||s(e)}}var es=e=>[e,e],ts={waist:26,hem:31,legs:es(pt),at:[-7,0],arms:{from:20,to:26,left:[2,5],right:[14,18]}},ns=_o({waist:28,breath:1.4,nerve:.05,neck:18,wary:et,startled:tt,ready:lt,faces:[_e,j,et,tt,it,at,st,ct],face(e){let t=P(e.time,3.7,.13,.4);return e.holding?t?ct:st:e.torch?t?at:it:uo(e,.6)&&e.power.since!==null&&e.time-e.power.since<2.6?tt:t?j:(uo(e,.6)?P(e.time,2.2,1):P(e.time,8.3,1.4,3))?et:_e},walks:[ga(_e,dt,ts),ga(it,ft,{...ts,arms:{from:20,to:26,right:[14,18]}})],push:ga(ht,gt,{waist:ts.waist,hem:ts.hem,legs:ts.legs,at:ts.at}),walk:e=>+!!e.torch}),rs=_o({waist:19,breath:1.3,nerve:.12,neck:16,wary:dn,startled:dn,ready:fn,faces:[sn,cn,ln,un,dn,rn,an,on,mn],face(e){let t=e.time;return e.holding?mn:e.dazzled?ln:e.power.on?uo(e,1.6)?sn:P(t,5.3,2)?P(t,.31,.15)?an:rn:P(t,5.3,2.4,2.6)&&P(t,.22,.11)?on:rn:uo(e,.5)&&P(t-(e.power.since??0),7,4.5,.5)?dn:un},walks:[ga(sn,hn,{waist:24,hem:27,legs:es(gn),at:[-7,0]})]}),is=_o({waist:29,breath:1.9,nerve:.18,neck:16,wary:di,startled:fi,ready:pi,faces:[ei,ti,ni,ci,li,ui,mi],face(e){if(e.holding)return mi;let t=P(e.time,5.9,.15,2);return uo(e,.8)?e.dazzled||t?li:ci:e.dazzled||t?li:P(e.time,7.7,1.8,1)?ui:ci},walks:[ga(ti,hi,{waist:27,hem:34,legs:es(gi),at:[-8,1]})],stops:e=>uo(e,.5)}),as=[or,sr].flatMap(e=>[e,oa(e,18)]),os=_o({waist:24,breath:2.6,nerve:.3,neck:18,wary:ar,startled:cr,ready:lr,faces:[rr,ir,ar,...as,ur],face(e){let{time:t,dazzled:n,bar:r=0}=e;return e.holding?ur:uo(e,.3)?P(t,7.3,.35,2)?ir:n||P(t,11.9,3.2,5)?ar:rr:as[(P(t,7.3,.35,2)?2:0)+ +!!P(t,.7272727272727273,.29090909090909095,r)]},walks:[ga(pr,mr,{waist:25,hem:31,legs:hr,at:[-6,1]})]}),ss=(e,{x:t,y:n})=>Math.max(0,e.findIndex(e=>t>e.x0&&t<e.x1&&n>e.y0&&n<e.y1)),cs=({x:e,y:t})=>({x:e+.5,y:t+.5}),ls=.6,us=8,ds=e=>({lo:[0,1,2].map(t=>Math.min(...e.map(e=>e.lo[t]))),hi:[0,1,2].map(t=>Math.max(...e.map(e=>e.hi[t])))}),fs=(e,t)=>{let[n,r,i]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]];return n*r+r*i+i*n};function ps(e){let t=[],n=[],r=a=>{let o=ds(a.map(t=>e[t])),s={...o,next:0,first:0,count:0};t.push(s);let c=i(a,fs(o.lo,o.hi));c?c.forEach(r):(s.first=n.length,s.count=a.length,n.push(...a)),s.next=t.length},i=(t,n)=>{let r=t.length>us?1/0:t.length,i=null;for(let o of[0,1,2]){let s=[...t].sort((t,n)=>e[t].lo[o]+e[t].hi[o]-e[n].lo[o]-e[n].hi[o]),c=a(s),l=a([...s].reverse()).reverse();for(let e=1;e<s.length;e++){let t=2*ls+(c[e-1]*e+l[e]*(s.length-e))/n;t<r&&(r=t,i=[s.slice(0,e),s.slice(e)])}}return i},a=t=>{let n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];return t.map(t=>{for(let i of[0,1,2])n[i]=Math.min(n[i],e[t].lo[i]),r[i]=Math.max(r[i],e[t].hi[i]);return fs(n,r)})};return r(e.map((e,t)=>t)),{branches:t,order:n}}var F=1/Math.sqrt(6),I=[`lamp`,`telly`,`pink`,`cyan`,`fairy`,`sky`,`deck`,`kitchen`,`passing`],ms=I.filter(e=>e!==`passing`),hs={box:0,round:1,ellipsoid:2,capsule:3,shell:4,cone:5,blind:6,card:7},gs=256,_s=512,ec=1024,tc={grid:0,carpet:1,wood:2,wall:3},L=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},nc=class{behind;prims=[];mats=[];lights=[];figure=!1;cards=[];within=null;constructor(e=!1){this.behind=e}through(e,t){this.within=e,t(),this.within=null}mat(e){return this.mats.push(typeof e==`number`?{colour:e}:e)-1}box(e,t,n,r,i,a,o,s=0,c=`all`){let l=[e,n,i*F],u=[t,r,a*F],d=l.map((e,t)=>(e+u[t])/2),f=l.map((e,t)=>(u[t]-e)/2),p=Math.min(s,...f.map(e=>e*.98));this.add(s?hs.round:hs.box,o,[...d,p],[...f,0],l,u,c)}ball(e,t,n,r,i,a,o){let s=[e,t,n*F];this.add(hs.ellipsoid,o,[...s,0],[r,i,a,0],[s[0]-r,s[1]-i,s[2]-a],[s[0]+r,s[1]+i,s[2]+a])}rod(e,t,n,r){let i=[e[0],e[1],e[2]*F],a=[t[0],t[1],t[2]*F];this.add(hs.capsule,r,[...i,n],[...a,0],i.map((e,t)=>Math.min(e,a[t])-n),i.map((e,t)=>Math.max(e,a[t])+n))}cone(e,t,n,r,i,a,o,s=!1){let c=Math.max(i,a)+.02;this.add(s?hs.shell:hs.cone,o,[e,t,(n+r)/2*F,(r-n)/2*F],[i,a,0,0],[e-c,t-c,n*F-.01],[e+c,t+c,r*F+.01])}blind(e,t,n,r,i,a,o,s){this.add(hs.blind,s,[e,t,o*F,0],[0,0,0,0],[e,n,i*F],[t,r,a*F])}card(e,t,n){let r=n.width/32+.3,i=n.height/8;this.add(hs.card|ec,{colour:0xffffff,glow:{layer:`kitchen`,power:.5}},[e,t,0,0],[n.width,n.height,0,0],[e-r,t-r,0],[e+r,t+r,i*F]),this.cards.push({mat:this.mats.length-1,figure:n})}add(e,t,n,r,i,a,o=`all`){this.within&&this.behind&&(o=`partition`),this.prims.push({within:this.within,kind:e|{all:0,cutaway:gs,partition:2304}[o]|(this.figure?_s|(e&ec?0:gs):0),mat:this.mat(t),a:n,b:r,lo:i,hi:a})}pack(){let{branches:e,order:t}=ps(this.prims),n=new ArrayBuffer(this.prims.length*64);t.forEach((e,t)=>{let r=this.prims[e],i=new Float32Array(n,t*64,16),a=new Uint32Array(n,t*64,16);i.set(r.lo,0),a[3]=r.kind,i.set(r.hi,4),a[7]=r.mat,i.set(r.a,8),i.set(r.b,12),i[15]=e});let r={};t.forEach((e,t)=>{let{within:n}=this.prims[e];n&&(r[n]??=[]).push(t)});let i=new ArrayBuffer(e.length*32);e.forEach((e,t)=>{let n=new Float32Array(i,t*32,8),r=new Uint32Array(i,t*32,8);n.set(e.lo,0),r[3]=e.next,n.set(e.hi,4),r[7]=e.first*256+e.count});let a=[],o=new ArrayBuffer(this.mats.length*64);this.mats.forEach((e,t)=>{let n=new Float32Array(o,t*64,16),r=new Uint32Array(o,t*64,16);if(n.set([...ac(e.colour),e.gloss??0],0),n.set([e.rough??.5,e.glow?.power??0],4),r[6]=e.glow?I.indexOf(e.glow.layer):0,r[11]=tc[e.grain??`grid`],!e.decal)return;let i=e.decal;r[7]={x:1,y:2,top:3}[i.on],r.set([a.length,i.width,i.height],8),n.set(i.at,12);for(let e=0;e<i.height;e++)for(let t=0;t<i.width;t++){let n=i.paint(t,e);a.push(n===null?0:typeof n==`number`?16777216+n:33554432+n.glow)}});for(let{mat:e,figure:t}of this.cards)new Uint32Array(o,e*64,16).set([a.length,t.width,t.height],8),a.push(...ra(t));let s=[...new Set(this.lights.map((e,t)=>e.set??`#${t}`))].map(e=>this.lights.filter((t,n)=>(t.set??`#${n}`)===e)),c=s.flat(),l=new ArrayBuffer(c.length*80),u=0;for(let e of s){let t=u;for(let n of e){let r=new Float32Array(l,u*80,20),i=new Uint32Array(l,u*80,20);r.set(ic(n.at),0),i[3]={ball:0,panel:1,shade:2}[n.kind],r.set(ic(n.u??[0,0,0]),4),r[7]=n.radius??0,r.set(ic(n.v??[0,0,0]),8),r[11]=(n.height??0)*F,r.set(ac(n.colour).map(e=>e*n.power),12),i[15]=I.indexOf(n.layer),i[16]=t,i[17]=e.length,i[18]=n.casts===!0?0xffffffff:(n.casts??[]).reduce((e,t)=>e|1<<t,0),i[19]=+!!n.unseen,u++}}let d=this.lights.flatMap(rc);return d.forEach((e,t)=>d.slice(t+1).forEach(t=>{if(e.layer===t.layer&&(e.rooms===!0||t.rooms===!0||e.rooms.some(e=>t.rooms.includes(e))))throw Error(`Two main "${e.layer}" lamps in one room`)})),{prims:n,branches:i,materials:o,texels:new Uint32Array(a.length?a:[0]),lights:l,primCount:this.prims.length,lightCount:c.length,casters:d,through:r}}};function rc({layer:e,at:t,u:n=[0,0,0],v:r=[0,0,0],radius:i=0,casts:a,colour:o,power:s}){if(!a||e===`passing`)return[];let[c,l,u]=[ic(t),ic(n),ic(r)];return[{rooms:a,layer:e,u:l,v:u,colour:ac(o).map(e=>e*s),middle:c.map((e,t)=>e+(l[t]+u[t])/2),size:i||Math.max(Math.hypot(...l),Math.hypot(...u))/2}]}var ic=e=>[e[0],e[1],e[2]*F];function ac(e){return[e>>16,e>>8&255,e&255].map(e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4})}var R={colour:789e3,gloss:.02,rough:.3},oc=0xe4ecff,sc=[0,5592405,0xaaaaaa,0xffffff];function cc(e,t,n,r,i,a,o,s,c){e.box(t,n,r,i,a,o,R,.03);let l=Math.round((n-t)*16)-2,u=Math.round((o-a)*8)-3,d=t+1/16,f=o-1/8;e.box(d,d+l/16,i-.05,i+.01,f-u/8,f,{colour:328966,gloss:.04,rough:.05,glow:{layer:s,power:c},decal:{on:`y`,at:[d,f],width:l,height:u,paint:(e,t)=>({glow:sc[lc(e,t,l,u)]})}})}function lc(e,t,n,r){if(n<16)return e<1||t<1||e>n-2||t>r-2?1:t===1?0:t%2||e===1||e>n-3-t*3%5?3:0;let i=n-4;if(e>=i)return e===i||t%4==3?0:e-i===2&&t%4==1?3:2;let a=(n,r,i,a)=>e<n||e>i||t<r||t>a?null:t<=r+1?t===r&&(e===n+1||e===i-1)?2:0:e===i||t===a?0:(t-r)%2&&e>n&&e<i-1-t*5%4?1:3;return a(1,1,Math.floor(n*.55),r-4)??a(Math.floor(n*.4),Math.floor(r*.4),i-2,r-2)??1}function uc(e,t){e.figure=!0;for(let{x:n,y:r,figure:i}of t)e.card(n,r,i);for(let{x:n,y:r,body:i}of t)i(e,n,r)}var dc=({girth:e,hair:t,skin:n,top:r,legs:i})=>(a,o,s)=>{for(let e of[-.12,.12])a.rod([o+e,s-e,.3],[o+e,s-e,1.1],.09,i);a.cone(o,s,1,2.45,e*.85,e,r),a.ball(o,s,3.2,.31,.31,.32,n),a.ball(o-.08,s-.08,3.45,.32,.32,.3,t)},fc={layer:`deck`,dx:.25,dy:.45,z:1.7,colour:oc,power:3.5},pc=.65,mc=2.2;function hc(e,t){let n=Math.hypot(t.x,t.y),r=t.x/n,i=t.y/n;return{x:e.x+r*pc,y:e.y+i*pc,z:mc,way:[r,i,-.16],colour:0xfff0d0,power:420,inner:9,outer:27}}var gc=e=>({layer:`passing`,x:e.x+.55,y:e.y+.55,z:3.2,colour:0xffe8c8,power:5});function _c({x:e,y:t,way:n,outer:r},i){let a=i.x-e,o=i.y-t,s=Math.hypot(a,o);return s<8&&(a*n[0]+o*n[1])/s>Math.cos(r*Math.PI/180)}var el={cage:{who:ns,body:function(e,t,n){let r=0xd8ccb0,i=0xa83040,a=2630704,o=0xe0a078,s=2104360;for(let r of[-.13,.13])e.ball(t+.06,n+r,.15,.15,.09,.08,6307884),e.rod([t,n+r,.3],[t,n+r,1],.07,s);e.cone(t,n,.55,2.4,.3,.2,r),e.cone(t,n,1.45,1.65,.262,.25,i),e.box(t+.12,t+.285,n-.035,n+.035,.6,1.5,i),e.ball(t+.08,n,2.1,.18,.12,.2,s),e.rod([t,n+.24,2.2],[t+.05,n+.33,1.3],.085,r),e.ball(t+.06,n+.34,1.12,.06,.06,.07,o),e.rod([t,n-.24,2.2],[t+.26,n-.26,1.6],.085,r),e.ball(t+.33,n-.24,1.65,.07,.07,.07,o),e.cone(t+.42,n-.2,1.45,2,.065,.075,0xf0e8d8),e.ball(t+.02,n,3.2,.32,.31,.32,o),e.ball(t-.17,n-.1,3.5,.34,.36,.34,a),e.ball(t-.02,n+.12,3.92,.26,.2,.12,a),e.ball(t+.06,n-.14,3.9000000000000004,.22,.18,.12,a)}},rebecca:{who:rs,body:function(e,t,n){let r=0xb84a20,i=0xf0b890,a=2367534;for(let r of[-.12,.12])e.ball(t+r,n+.05,.2,.1,.16,.1,1578012),e.rod([t+r,n,.4],[t+r,n,1.1],.085,2907248);e.box(t-.24,t+.24,n-.16,n+.16,1.1,2.45,a,.12),e.rod([t-.27,n,2.2],[t-.24,n+.26,1.6],.08,a),e.rod([t+.27,n,2.2],[t+.24,n+.26,1.6],.08,a);let{dx:o,dy:s,z:c,...l}=fc;e.lights.push({kind:`ball`,at:[t+o,n+s,c],radius:.06,...l}),e.box(t-.34,t+.34,n+.2,n+.55,1.5,1.78,{...R,glow:{layer:`deck`,power:2.5},decal:{on:`top`,at:[t-.34,n+.2],width:11,height:6,paint:(e,t)=>t<3&&e>0&&e<5?{glow:t===1?oc:8421512}:e>5&&t%2==1&&e%2?7631996:null}});for(let r of[-.3,.3])e.ball(t+r,n+.42,1.55,.06,.08,.07,i);e.ball(t,n+.02,3.2,.31,.32,.32,i),e.ball(t-.08,n-.17,3.4800000000000004,.37,.34,.34,r),e.ball(t+.26,n-.12,3,.12,.2,.3,r),e.ball(t-.29,n-.04,3,.1,.22,.3,r),e.ball(t,n+.02,3.9400000000000004,.3,.24,.1,r)}},john:{who:is,body:dc({girth:.32,hair:0xb07850,skin:0xb07850,top:3158076,legs:9186348})},sharon:{who:os,body:dc({girth:.2,hair:0xe8dcb0,skin:0xe8b898,top:0xa8acb8,legs:2104360})}},tl=1.4,nl={time:0,power:{on:!0,since:null},torch:!1,dazzled:!1},rl={on:!1,since:null},{dx:il,dy:al,...ol}=fc;function sl(e){let t=[{...el[e.lead??`cage`],beat:e.beat,...e.cage},...e.rebecca?[{...el.rebecca,glow:{...ol,x:il,y:al},...e.rebecca}]:[],...e.others??[]].map(({beat:e,x:t,y:n,...r})=>({...r,at:cs({x:t,y:n}),beat:e?.map(cs)})),n,r=0;return{figures:t.flatMap(({who:e})=>e.figures),still:()=>t.map(({who:e,body:t,at:n,glow:r})=>({figure:e.pose(nl),body:t,glow:r,...n})),act(i,a,o){let s=Math.max(0,i-r);r=i,n??=t.map(()=>i);let c=t.map(({at:e,beat:t},r)=>r===0&&o?o:a.walk&&t?ua(t,n[r],tl):e),[l]=t,[u]=c,d=a.torch?hc(u,o?cl(o):a.walk?da(l.beat,n[0],tl):{x:0,y:1}):void 0;return{people:t.map(({who:t,body:r,glow:l,beat:f},p)=>{let{x:m,y:h}=c[p],g=p===0,_=!g&&!!d&&ss(e.rooms,u)===ss(e.rooms,{x:m,y:h})&&_c(d,{x:m,y:h}),v={time:i,power:e.mains.length?a.mains:rl,torch:g&&a.torch,dazzled:_,holding:g&&!!o?.holding,bar:a.bar,heading:g&&o?.braced?o:void 0};if(g&&o)return{figure:o.gone===void 0?t.pose(v):(o.pushing&&t.push||t.walk(v)).pose(o.gone,o),body:r,glow:l,x:m,y:h};if(!a.walk||!f||t.stops(v))return{figure:t.pose(v),body:r,glow:l,x:m,y:h};let{gone:y,...b}=ua(f,n[p],tl);return n[p]+=s,{figure:t.walk(v).pose(y,b),body:r,glow:l,x:m,y:h}}),beam:d}}}}var cl=({right:e,away:t})=>e===t?{x:0,y:t?-1:1}:{x:t?-1:1,y:0},ll=e=>e.flatMap(({glow:e,x:t,y:n})=>e?[{...e,x:t+e.x,y:n+e.y}]:[]),ul=16,dl=1.2,fl=1.5,pl=.3;function ml(e,{x:t,y:n,wall:r},i){return Array.from({length:e},(e,a)=>{let o=i/ul+hl(a,0,0),s=Math.floor(o),c=o-s,l=(e,t,n)=>t+(n-t)*hl(a,s,e),u=.12*Math.sin(i*l(1,.3,.7)+6.28*l(2,0,1)),d=.8999999999999999,f=Math.sin(i*l(3,.8,2.2)+6.28*l(4,0,1));return{x:l(5,d,t-d)+l(6,-1.2,dl)*(c-.5)+u,y:l(7,d,n-d)+l(8,-1.2,dl)*(c-.5)-u,z:l(9,1.8,r-pl)-fl*c,glint:Math.min(1,8*c,8*(1-c))*(.2+.8*Math.max(0,f)**6)}})}function hl(e,t,n){let r=Math.imul(e+1,0x9e3779b1)^Math.imul(t+1,0x85ebca77)^Math.imul(n+1,0xc2b2ae3d);return r=Math.imul(r^r>>>15,739982445),(((r=Math.imul(r^r>>>12,695872825))^r>>>15)>>>0)/2**32}var gl=.2,_l={from:.3,to:4.5};function eu({x:e,y:t},{prims:n}){let r=new Float32Array(n),i=[];for(let e=0;e<r.length;e+=16){let[t,n,a]=r.subarray(e),[o,s,c]=r.subarray(e+4);c>_l.from*F&&a<_l.to*F&&i.push({x0:t,y0:n,x1:o,y1:s})}return(n,r)=>{let a={x:n.x+r.x,y:n.y+r.y};if(a.x<0||a.y<0||a.x>=e||a.y>=t)return!1;let o={x:Math.min(n.x,a.x)+.5-gl,y:Math.min(n.y,a.y)+.5-gl},s={x:Math.max(n.x,a.x)+.5+gl,y:Math.max(n.y,a.y)+.5+gl};return!i.some(e=>e.x0<s.x&&e.x1>o.x&&e.y0<s.y&&e.y1>o.y)}}var tu={safe:6070015,hurts:0xe89840,deadly:0xf03848,chosen:0xffd973,wrong:0xff4050,smoke:0xb0b8b0},nu=[`baked`,`traced`],ru=[`off`,`black`,`coloured`],iu=[.15,.5,1.5],au={lamp:!0,outside:!0,outlines:`coloured`,tidy:!1,grain:!0,cool:!0},ou=()=>({...au,figures:!0,mains:{on:!0,since:null},torch:!1,dust:!0,speech:!0,walk:!1,way:null,looks:0,car:null,bar:0,trails:iu[1],turn:0,pan:{x:0,y:0},zoom:0,scale:1}),su=`// Goes in front of every other shader. LAYERS, LAMPS and the like are declared by gpu.ts.

const STEP = 0.40824829;
const TOWARDS_SCENE = vec3f(-0.61237244, -0.61237244, -0.5);
// How far in front of the floor the camera's rays start.
const CAMERA = 24.0;
// How much of the light passing through a tile's width of air is scattered.
const HAZE = 0.02;

// What the camera sees at each pixel. Depth is for the outlines; past the window's
// glass it's counted from the glass, so it's less than anything in the room.
struct Surface { prim: u32, depth: f32, face: u32, paint: u32, grain: f32, place: u32, normal: u32 }
const INDOORS = 0u;
const PERSON = 1u;
const OUTDOORS = 2u;
const BACKDROP = 3u;
// Furniture that can move.
const PIECE = 4u;

// Which room a spot on the floor is in.
fn roomOf(at: vec2f) -> u32 {
  for (var i = 0u; i < ROOMS; i++) {
    let r = AREAS[i];
    if (at.x > r.x - 0.01 && at.x < r.y + 0.01 && at.y > r.z - 0.01 && at.y < r.w + 0.01) { return i; }
  }
  return 0u;
}

// Where a ray enters a box, and where it leaves.
fn slab(lo: vec3f, hi: vec3f, ro: vec3f, inv: vec3f) -> vec2f {
  let a = (lo - ro) * inv; let b = (hi - ro) * inv;
  let near = min(a, b); let far = max(a, b);
  return vec2f(max(near.x, max(near.y, near.z)), min(far.x, min(far.y, far.z)));
}

fn unpack(t: u32) -> vec3f {
  let s = vec3f(f32((t >> 16u) & 255u), f32((t >> 8u) & 255u), f32(t & 255u)) / 255.0;
  return pow(s, vec3f(2.2));
}

// Nine smooth patterns over all directions (spherical harmonics). Weighted and added,
// they're a good match for how much light a matt surface gets, whichever way it faces.
fn patterns(d: vec3f) -> array<f32, 9> {
  return array<f32, 9>(0.282095,
    0.488603 * d.y, 0.488603 * d.z, 0.488603 * d.x,
    1.092548 * d.x * d.y, 1.092548 * d.y * d.z, 0.315392 * (3.0 * d.z * d.z - 1.0), 1.092548 * d.x * d.z,
    0.546274 * (d.x * d.x - d.y * d.y));
}
`,cu={width:384,height:216},lu=.19,uu=({size:e,rooms:t,picture:n,glass:r,bay:i,hall:a,road:o})=>`const LAYERS = ${I.length}u;
const LAMPS = ${ms.length}u;
const SKY = ${I.indexOf(`sky`)}u;
const TELLY = ${I.indexOf(`telly`)}u;
const KITCHEN = ${I.indexOf(`kitchen`)}u;
const CARD_FORWARD = ${lu};
// A probe's colours, per lamp: nine patterns, and the haze in front.
const PROBE_COLOURS = 10u;
const PROBE_HAZE = 9u;
// The room: its floor, how high its walls are, and its bay: how deep, from and to along the wall.
const FLOOR = vec2f(${e.x}, ${e.y});
const WALL = ${e.wall*F};
const BAY = vec3f(${i?[i.depth,i.y0,i.y1].join():`0.25, 0.0, 0.0`});
const HALL = vec3f(${a.x0}, ${a.x1}, ${a.y0});
// The rooms: from and to along each wall. Edges are given some slack, and go to whichever comes first.
const ROOMS = ${t.length}u;
const AREAS = array<vec4f, ROOMS>(${t.map(e=>`vec4f(${[e.x0,e.x1,e.y0,e.y1].join()})`).join()});
// The picture of the whole place, in pixels.
const WIDE = ${n.width}u;
const HIGH = ${n.height}u;
const ROAD = f32(${o});
// The wet glass: where it is, then from and to along the wall, then up it.
const GLASS = f32(${r.x});
const RAIN = f32(${r.rain});
const WINDOW = vec4f(${[r.y0,r.y1,r.z0*F,r.z1*F].join()});
const PINK = ${I.indexOf(`pink`)}u;
const PASSING = ${I.indexOf(`passing`)}u;
${su}`;async function du(){let e=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!e)throw Error(`this browser has no WebGPU, which this take needs`);let t=await e.requestDevice();return t.addEventListener(`uncapturederror`,e=>{document.documentElement.dataset.error=e.error.message,console.error(e.error.message)}),t}function fu(e,t){let n=e.createBuffer({size:t.byteLength||256,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(n,0,t),n}var pu=(e,t)=>e.createBuffer({size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),mu=(e,t)=>e.createBuffer({size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),hu=({width:e,height:t}=cu)=>e*t*I.length*16,gu=({width:e,height:t}=cu)=>e*t*28,_u=(e,t,n)=>e.createBindGroup({layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:{buffer:e}}))}),ed=`// Moving lights with true shadows: one ray from each pixel to each light, through the
// real blind and past the real furniture. It's a sliver of what the baker does.

// MOST_BEAMS and MOST_PEOPLE are declared by lighting.ts.
struct Beam { at: vec3f, outer: f32, way: vec3f, inner: f32, colour: vec3f, haze: f32 }
struct Beams {
  origin: vec2f, scroll: vec2f,
  count: u32, people: u32, screen: vec2u,
  beams: array<Beam, MOST_BEAMS>,
  standing: array<vec4f, MOST_PEOPLE>,
}

@group(0) @binding(0) var<uniform> all: Beams;
@group(0) @binding(1) var<storage, read> prims: array<Prim>;
@group(0) @binding(2) var<storage, read> branches: array<Branch>;
@group(0) @binding(3) var<storage, read> surfaces: array<Surface>;
@group(0) @binding(4) var<storage, read_write> light: array<vec4f>;

// Places along a beam's haze where each pixel asks whether anything's in the light's way.
const SPOTS = 4u;
// Nobody looks into the lens itself: any nearer than this, in tiles, and it gets no brighter.
const LENS = 0.16;
// Thinner than the haze the lamps shine through, or headlights would white the room out.
const SHAFTS = 0.4 * HAZE;

// How much of a beam gets to a spot past everything in its way, on a line \`to\` it that's \`d\` long.
fn past(b: Beam, at: vec3f, to: vec3f, d: f32, who: u32) -> f32 {
  let cone = smoothstep(b.outer, b.inner, dot(-to, b.way));
  if (cone <= 0.0 || blocked(at, to, d)) { return 0.0; }
  var clear_ = 1.0;
  for (var p = 0u; p < all.people; p++) {
    if (p != who) { clear_ = min(clear_, 1.0 - shade(at, b.at, 0.05, all.standing[p].xy)); }
  }
  return cone * cone * clear_ * throughPane(at, to, d);
}

// Where a line from \`o\` (from the light) along \`d\` is inside the cone, going forwards: from x to y, or nothing if y is less.
fn within(b: Beam, o: vec3f, d: vec3f) -> vec2f {
  let c = b.outer * b.outer;
  let dw = dot(d, b.way); let ow = dot(o, b.way);
  let A = dw * dw - c; let B = ow * dw - c * dot(o, d); let C = ow * ow - c * dot(o, o);
  let under = B * B - A * C;
  let far = 1e4;
  if (abs(A) < 1e-6) { return vec2f(0.0, far); }
  if (under <= 0.0) { return select(vec2f(1.0, 0.0), vec2f(0.0, far), A > 0.0); }
  let root = sqrt(under);
  let near = min((-B - root) / A, (-B + root) / A); let last = max((-B - root) / A, (-B + root) / A);
  // The cone goes both ways from the light, and only one of them is lit.
  if (A < 0.0) { return select(vec2f(1.0, 0.0), vec2f(near, last), ow + dw * (near + last) * 0.5 > 0.0); }
  return select(vec2f(-far, near), vec2f(last, far), dw > 0.0);
}

// Light scattered towards us by the air in front of a spot, from as far as \`air\`. It's dimmer the further it's gone, so the places to ask are
// spread evenly by angle, as the light sees it. That leaves nothing to chance, and so nothing to speckle, even right beside the light.
fn hazed(b: Beam, at: vec3f, air: f32) -> vec3f {
  let d = -TOWARDS_SCENE; let o = at - b.at;
  let lit_ = within(b, o, d);
  let from_ = max(lit_.x, 0.0); let upto = min(lit_.y, air);
  if (upto <= from_) { return vec3f(0.0); }
  let nearest = -dot(o, d);
  let miss = max(length(o + d * nearest), LENS);
  let first = atan((from_ - nearest) / miss); let last = atan((upto - nearest) / miss);
  var sum = 0.0;
  for (var s = 0u; s < SPOTS; s++) {
    let spot = at + d * (nearest + miss * tan(mix(first, last, (f32(s) + 0.5) / f32(SPOTS))));
    let away = b.at - spot; let far = length(away);
    sum += past(b, spot, away / far, far, 0xffffffffu);
  }
  return b.colour * sum / f32(SPOTS) * (last - first) / miss / (4.0 * PI);
}

@compute @workgroup_size(8, 8)
fn shine(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= all.screen)) { return; }
  let i = id.y * all.screen.x + id.x;
  let seen = surfaces[i];
  if (seen.place == BACKDROP || seen.prim == 0xffffffffu) { return; }
  let across = (f32(id.x) + 0.5 - all.origin.x) / 16.0;
  let down = (f32(id.y) + 0.5 - all.origin.y) / 8.0;
  let ground = vec3f(down + across, down - across, 0.0) * 0.5;
  var at = ground + TOWARDS_SCENE * (seen.depth - CAMERA);
  // Past the glass, depth starts from the glass.
  if (seen.depth < NEAREST) { at = ground + TOWARDS_SCENE * ((GLASS - ground.x) / TOWARDS_SCENE.x + seen.depth); }
  // The cut ends of the walls are only there for us to see, so nothing outside lights them.
  else if (seen.place == INDOORS && (at.y > FLOOR.y - 0.01 || at.x > FLOOR.x - 0.01 || at.z > WALL - 0.01)) { return; }
  let n = unpack4x8snorm(seen.normal).xyz;
  let who = select(0xffffffffu, seen.prim - PEOPLE, seen.place == PERSON);

  let span = slab(vec3f(0.0), vec3f(FLOOR, WALL), at, 1.0 / TOWARDS_SCENE);
  let air = max(0.0, -span.x);
  var sum = vec3f(0.0);
  for (var b = 0u; b < all.count; b++) {
    let beam = all.beams[b];
    let away = beam.at - at; let d = length(away);
    let facing = dot(n, away / d);
    if (facing > 0.0) { let from_ = at + n * 3e-3; let to = normalize(beam.at - from_); sum += unpack4x8unorm(seen.paint).rgb * beam.colour * past(beam, from_, to, d, who) * facing / (4.0 * PI * PI * max(d * d, 0.05)); }
    if (air > 0.0) { sum += hazed(beam, at, air) * beam.haze * SHAFTS; }
  }
  light[i * LAYERS + PASSING] += vec4f(sum, 0.0);
}
`,td=`// Puts people into a baked room: their pictures, lit by the lamps and by the light baked at
// their tile, and the shadows they'd throw. Nothing is traced.

// PEOPLE, HEIGHTS, SIGHT_STEPS and MOST_GLOWS are declared by lighting.ts.
struct Person { at: vec2f, corner: vec2i, size: vec2i, texels: u32,
  light: array<vec4f, HEIGHTS * LAMPS * PROBE_COLOURS>,
  // How much each room's main lamps count for, as they're between two in a doorway.
  shares: array<f32, ROOMS> }
// A small light that comes and goes, or that somebody carries. It lights what's near it, and throws no shadows.
struct Glow { at: vec3f, layer: u32, colour: vec3f, pad: u32 }
// A main lamp. One of no size isn't there. \`u\` and \`v\` are the edges of a panel, or nothing for a ball.
struct Lamp { middle: vec3f, size: f32, u: vec3f, pad: f32, v: vec3f, pad2: f32, colour: vec3f, pad3: f32 }
// A piece of furniture's picture: where it is in the whole picture, and where its surfaces start.
struct Piece { corner: vec2i, size: vec2i, surfaces: u32,
  // Whether it's in front of something that mustn't be hidden, and so is seen through.
  clear_: u32, pad2: u32, pad3: u32 }
// A box that furniture blocks light with, and which room it's in. It's only in the way of that room's lamps.
struct Block { lo: vec3f, piece: u32, hi: vec3f, room: u32 }
struct Room {
  origin: vec2f, across: u32, count: u32,
  heights: vec4f,
  scroll: vec2f, glowCount: u32,
  // How many of the people throw shadows. They come first.
  tall: u32,
  lamps: array<Lamp, LAMPS * ROOMS>,
  glows: array<Glow, MOST_GLOWS>,
  // Light bounced round the room from whatever is passing, against the pink neon's: both come in by the window.
  bounce: vec3f,
  // Which lamps have no power, a bit for each.
  off: u32,
  // The view, in pixels.
  screen: vec2u,
  pieceCount: u32, blockCount: u32,
  pieces: array<Piece, MOST_PIECES>,
  blocks: array<Block, MOST_BLOCKS>,
  // What's behind things that are fixed. It has light of its own, at the same numbers as its surfaces.
  behind: array<Piece, MOST_BEHIND>,
}

@group(0) @binding(0) var<uniform> room: Room;
@group(0) @binding(1) var<storage, read> baked: array<u32>;
@group(0) @binding(2) var<storage, read> firsthand: array<u32>;
@group(0) @binding(3) var<storage, read> bakedSurfaces: array<Surface>;
@group(0) @binding(4) var<storage, read> texels: array<u32>;
@group(0) @binding(5) var<storage, read> people: array<Person>;
@group(0) @binding(6) var<storage, read_write> light: array<vec4f>;
@group(0) @binding(7) var<storage, read_write> surfaces: array<Surface>;

// What each main lamp can see, four lamps to a texture.
@group(0) @binding(8) var sightA: texture_3d<f32>;
@group(0) @binding(9) var sightB: texture_3d<f32>;
@group(0) @binding(10) var between: sampler;
// By row, column, height, lamp and pattern, three numbers to a colour.
@group(0) @binding(11) var<storage, read> probes: array<f32>;

// Whether a lamp has no power, so that there's no need to work out what it would light.
fn off(l: u32) -> bool { return ((room.off >> l) & 1u) != 0u; }

fn unpackLight(bits: u32) -> vec3f {
  return vec3f(vec3u(bits, bits >> 9u, bits >> 18u) & vec3u(511u)) * exp2(f32(bits >> 27u) - 24.0);
}

// How much of a main lamp the furniture hides from a spot: out of nine points on the lamp.
fn boxed(at: vec3f, lamp: Lamp, r: u32) -> f32 {
  let panel = dot(lamp.u, lamp.u) > 0.0;
  // A ball is seen as a disc, facing us.
  let to = normalize(lamp.middle - at);
  let side = normalize(cross(to, vec3f(0.0, 0.0, 1.0)) + vec3f(1e-4, 0.0, 0.0));
  let u = select(side * lamp.size * 1.6, lamp.u, panel); let v = select(cross(side, to) * lamp.size * 1.6, lamp.v, panel);
  var most = 0.0;
  for (var b = 0u; b < room.blockCount; b++) {
    let block = room.blocks[b];
    if (block.room != r) { continue; }
    // Anything on its own surface is lit or not by which way it faces.
    if (all(at > block.lo - 0.03) && all(at < block.hi + 0.03)) { continue; }
    var hits = 0.0;
    for (var i = 0; i < 9; i++) {
      let way = lamp.middle + u * (f32(i % 3) - 1.0) / 3.0 + v * (f32(i / 3) - 1.0) / 3.0 - at;
      let span = slab(block.lo, block.hi, at, 1.0 / (way + vec3f(1e-6)));
      hits += select(0.0, 1.0, span.x < span.y && span.y > 0.0 && span.x < 1.0);
    }
    most = max(most, hits / 9.0);
  }
  return most;
}

// The dimness close to furniture, which is in the way of light from all sides.
fn crowded(at: vec3f) -> f32 {
  var most = 0.0;
  for (var b = 0u; b < room.blockCount; b++) {
    let block = room.blocks[b];
    if (all(at > block.lo - 0.03) && all(at < block.hi + 0.03)) { continue; }
    most = max(most, 0.6 * (1.0 - smoothstep(0.0, 0.7, length(max(max(block.lo - at, at - block.hi), vec3f(0.0))))));
  }
  return most;
}

// The dimness round someone's feet, where they're in the way of light from all sides.
fn huddle(at: vec3f, person: vec2f) -> f32 {
  let nearest = vec3f(person, clamp(at.z, 0.0, CROWN));
  return 0.55 * (1.0 - smoothstep(0.1, 0.6, length(at - nearest)));
}

// Light straight from a main lamp to a surface, if nothing's in the way.
fn shining(lamp: Lamp, at: vec3f, n: vec3f) -> vec3f {
  let across = cross(lamp.u, lamp.v);
  let area = length(across);
  if (area == 0.0) {
    let away = lamp.middle - at; let d2 = dot(away, away);
    return lamp.colour * max(0.0, dot(n, away) / sqrt(d2)) / (4.0 * PI * PI * max(d2, 0.05));
  }
  // A panel is near enough to four points.
  var sum = 0.0;
  for (var i = 0; i < 4; i++) {
    let away = lamp.middle + lamp.u * (f32(i & 1) * 0.5 - 0.25) + lamp.v * (f32(i >> 1u) * 0.5 - 0.25) - at;
    let d2 = dot(away, away); let to = away / sqrt(d2);
    sum += max(0.0, dot(n, to)) * max(0.0, dot(-to, across / area)) / max(d2, 0.05);
  }
  return lamp.colour * sum * area / (4.0 * PI);
}

// \`n\` is zero where we don't know which way the surface faces.
fn glowing(g: Glow, at: vec3f, n: vec3f) -> vec3f {
  let away = g.at - at;
  let d2 = dot(away, away);
  let facing = select(0.4, max(0.0, dot(n, away) / sqrt(d2)), dot(n, n) > 0.5);
  return g.colour * facing / (4.0 * PI * PI * max(d2, 0.05));
}

// Light on a piece of furniture. People get theirs from the tile they're on; this is wide enough that each spot looks for its own.
fn furnish(i: u32, seen: Surface, at: vec3f) {
  let n = normalize(unpack4x8snorm(seen.normal).xyz);
  let paint = unpack4x8unorm(seen.paint).rgb;
  let along = patterns(n);
  let r = roomOf(at.xy);
  var soft: array<vec3f, LAMPS>; var haze: array<vec3f, LAMPS>;
  // Between which two heights, and which four tiles? Those in another room don't count.
  let height = at.z / STEP;
  var low = 0u;
  while (low + 2u < HEIGHTS && height > room.heights[low + 1u]) { low++; }
  let up = clamp((height - room.heights[low]) / (room.heights[low + 1u] - room.heights[low]), 0.0, 1.0);
  let spot = clamp(at.xy + n.xy * 0.3 - 0.5, vec2f(0.0), FLOOR - 1.0);
  var total = 1e-4;
  for (var t = 0u; t < 4u; t++) {
    let tile = min(vec2u(spot) + vec2u(t & 1u, t >> 1u), vec2u(FLOOR) - 1u);
    let w = 1.0 - abs(spot - vec2f(tile));
    if (roomOf(vec2f(tile) + 0.5) != r || any(w <= vec2f(0.0))) { continue; }
    total += w.x * w.y;
    for (var h = 0u; h < 2u; h++) {
      let part = w.x * w.y * select(1.0 - up, up, h == 1u);
      for (var l = 0u; l < LAMPS; l++) {
        let from_ = (((tile.y * room.across + tile.x) * HEIGHTS + low + h) * LAMPS + l) * PROBE_COLOURS;
        for (var k = 0u; k < 9u; k++) { soft[l] += probeColour(from_ + k) * along[k] * part; }
        haze[l] += probeColour(from_ + PROBE_HAZE) * part;
      }
    }
  }
  var close = crowded(at);
  // Little gets in near the floor.
  if (n.z < 0.5) { close = max(close, 0.5 * (1.0 - smoothstep(0.0, 0.5, at.z))); }
  for (var p = 0u; p < room.tall; p++) { close = max(close, huddle(at, people[p].at)); }
  let edge = 0.5 * FLOOR / vec2f(textureDimensions(sightA).xy);
  let where_ = vec3f(clamp(at.xy, AREAS[r].xz + edge, AREAS[r].yw - edge), at.z) / vec3f(FLOOR, SIGHT_STEPS * STEP);
  let sights = array<vec4f, 2>(textureSampleLevel(sightA, between, where_, 0.0) * 2.0, textureSampleLevel(sightB, between, where_, 0.0) * 2.0);
  for (var l = 0u; l < LAMPS; l++) {
    if (off(l)) { continue; }
    let c = max(soft[l] / total, vec3f(0.0)) * (1.0 - close);
    if (l == PINK) { light[i * LAYERS + PASSING] = vec4f(dot(c, vec3f(0.3, 0.5, 0.2)) * paint * room.bounce, 0.0); }
    let lamp = room.lamps[r * LAMPS + l];
    var straight = vec3f(0.0);
    if (lamp.size > 0.0) {
      var hidden = boxed(at + n * 0.04, lamp, r);
      for (var p = 0u; p < room.tall; p++) { if (people[p].shares[r] > 0.0) { hidden = max(hidden, shade(at, lamp.middle, lamp.size, people[p].at)); } }
      straight = shining(lamp, at, n) * sights[l / 4u][l % 4u] * (1.0 - hidden);
    }
    light[i * LAYERS + l] = vec4f((c + straight) * paint + haze[l] / total, 0.0);
  }
  for (var g = 0u; g < room.glowCount; g++) { light[i * LAYERS + room.glows[g].layer] += vec4f(paint * glowing(room.glows[g], at, n), 0.0); }
}

fn probeColour(i: u32) -> vec3f { return vec3f(probes[i * 3u], probes[i * 3u + 1u], probes[i * 3u + 2u]); }

@compute @workgroup_size(8, 8)
fn compose(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= room.screen)) { return; }
  let i = id.y * room.screen.x + id.x;
  if (!parted(id.xy)) { draw(id.xy, i, false); return; }
  // What's in front, and then what's behind it, with a little of the first left over the top.
  draw(id.xy, i, true);
  let front = surfaces[i];
  var over: array<vec3f, LAYERS>;
  for (var l = 0u; l < LAYERS; l++) { over[l] = light[i * LAYERS + l].rgb; }
  draw(id.xy, i, false);
  // Where they're the same, there was nothing in the way.
  if (front.prim == surfaces[i].prim) { return; }
  for (var l = 0u; l < LAYERS; l++) { light[i * LAYERS + l] = vec4f(mix(light[i * LAYERS + l].rgb, over[l], VEIL), 0.0); }
  let whole = vec2i(id.xy) + vec2i(room.scroll);
  if (front.place != PIECE && front.place != PERSON && skirted(whole)) { light[i * LAYERS + PASSING] += vec4f(EDGE, 0.0); }
  if (front.place == PIECE && edged((front.prim - PIECES) / 256u, whole, front.face)) { light[i * LAYERS + PASSING] += vec4f(EDGE, 0.0); }
}

// Whether a piece's picture ends here, or turns a corner.
fn edged(k: u32, whole: vec2i, face: u32) -> bool {
  let at = whole - room.pieces[k].corner; let size = room.pieces[k].size;
  for (var w = 0; w < 4; w++) {
    let q = at + array<vec2i, 4>(vec2i(1, 0), vec2i(-1, 0), vec2i(0, 1), vec2i(0, -1))[w];
    if (any(q < vec2i(0)) || any(q >= size)) { return true; }
    let next = bakedSurfaces[room.pieces[k].surfaces + u32(q.y * size.x + q.x)];
    if (next.prim == 0xffffffffu || (w % 2 == 0 && face != 0u && next.face != 0u && next.face != face)) { return true; }
  }
  return false;
}

// How much of something can still be seen, once it's seen through.
const VEIL = 0.3;
// Its edges are drawn in, or it'd seem to have gone.
const EDGE = vec3f(0.045, 0.07, 0.11);

const NOWHERE = 0xffffffffu;
// Where to look for what's behind something fixed, if it's in front here.
fn behindAt(k: u32, whole: vec2i) -> u32 {
  let q = whole - room.behind[k].corner; let size = room.behind[k].size;
  if (any(q < vec2i(0)) || any(q >= size)) { return NOWHERE; }
  let at = room.behind[k].surfaces + u32(q.y * size.x + q.x);
  return select(at, NOWHERE, bakedSurfaces[at].place == NOWHERE);
}

// Whether the outline of something fixed that's being seen through goes through here.
fn skirted(whole: vec2i) -> bool {
  for (var k = 0u; k < MOST_BEHIND; k++) {
    if (room.behind[k].clear_ == 0u || behindAt(k, whole) == NOWHERE) { continue; }
    for (var w = 0; w < 4; w++) {
      let way = vec2i(select(0, 1 - (w & 2), (w & 1) == 0), select(0, 1 - (w & 2), (w & 1) == 1));
      if (behindAt(k, whole + way) == NOWHERE) { return true; }
    }
  }
  return false;
}

// Whether anything here might be seen through.
fn parted(p: vec2u) -> bool {
  let whole = vec2i(p) + vec2i(room.scroll);
  for (var k = 0u; k < room.pieceCount; k++) {
    let q = whole - room.pieces[k].corner;
    if (room.pieces[k].clear_ != 0u && all(q >= vec2i(0)) && all(q < room.pieces[k].size)) { return true; }
  }
  for (var k = 0u; k < MOST_BEHIND; k++) { if (room.behind[k].clear_ != 0u && behindAt(k, whole) != NOWHERE) { return true; } }
  return false;
}

// Works out one pixel. With \`solid\`, nothing's seen through.
fn draw(id: vec2u, i: u32, solid: bool) {
  // The same pixel of the whole picture.
  let whole = vec2i(id) + vec2i(room.scroll);
  var from_ = u32(whole.y) * WIDE + u32(whole.x);
  var seen = Surface(0xffffffffu, 0.0, 0u, 0u, -1.0, BACKDROP, 0u);
  if (all(whole >= vec2i(0)) && all(whole < vec2i(i32(WIDE), i32(HIGH)))) { seen = bakedSurfaces[from_]; }
  for (var k = 0u; k < MOST_BEHIND; k++) {
    if (solid || room.behind[k].clear_ == 0u) { continue; }
    let at = behindAt(k, whole);
    if (at != NOWHERE) { seen = bakedSurfaces[at]; from_ = at; }
  }
  var piece = -1;
  for (var k = 0u; k < room.pieceCount; k++) {
    if (!solid && room.pieces[k].clear_ != 0u) { continue; }
    let q = whole - room.pieces[k].corner;
    if (any(q < vec2i(0)) || any(q >= room.pieces[k].size)) { continue; }
    var s = bakedSurfaces[room.pieces[k].surfaces + u32(q.y * room.pieces[k].size.x + q.x)];
    // Sliding along the floor leaves its depth as it was.
    if (s.prim == 0xffffffffu || (seen.depth > NEAREST && seen.depth < s.depth)) { continue; }
    s.prim += PIECES + k * 256u;
    s.place = PIECE;
    seen = s;
    piece = i32(k);
  }
  surfaces[i] = seen;
  for (var l = 0u; l < LAYERS; l++) { light[i * LAYERS + l] = vec4f(0.0); }
  if (seen.place == BACKDROP) { return; }

  let across = (f32(id.x) + 0.5 - room.origin.x) / 16.0;
  let down = (f32(id.y) + 0.5 - room.origin.y) / 8.0;
  let ground = vec2f(down + across, down - across) * 0.5;
  let inRoom = seen.depth > NEAREST && (seen.place == INDOORS || seen.place == PIECE);

  // Whoever is nearest, if they're in front of the room at all.
  var nearest = select(1e9, seen.depth, seen.depth > NEAREST);
  var who = -1; var texel = 0u;
  for (var p = 0u; p < room.count; p++) {
    let q = vec2i(id) - people[p].corner;
    if (any(q < vec2i(0)) || any(q >= people[p].size)) { continue; }
    let t = texels[people[p].texels + u32(q.y * people[p].size.x + q.x)];
    let depth = CAMERA + dot(people[p].at + CARD_FORWARD - ground, vec2f(1.0)) / (TOWARDS_SCENE.x + TOWARDS_SCENE.y);
    if (t != 0u && depth < nearest) { nearest = depth; who = i32(p); texel = t; }
  }

  if (who >= 0) {
    let q = vec2i(id) - people[who].corner;
    let size = people[who].size;
    let bent = unpack4x8unorm(texels[people[who].texels + u32((q.y + size.y) * size.x + q.x)]).zyx * 2.0 - 1.0;
    let normal = normalize(vec3f(0.70710678, -0.70710678, 0.0) * bent.x + vec3f(0.0, 0.0, bent.y) + vec3f(0.70710678, 0.70710678, 0.0) * bent.z);
    let paint = unpack(texel);
    let height = (f32(size.y - q.y) - 0.5) / 8.0;
    // Between which two of the baked heights?
    var low = 0u;
    while (low + 2u < HEIGHTS && height > room.heights[low + 1u]) { low++; }
    let share = clamp((height - room.heights[low]) / (room.heights[low + 1u] - room.heights[low]), 0.0, 1.0);
    let along = patterns(normal);
    let at = vec3f(people[who].at + CARD_FORWARD + (f32(q.x) + 0.5 - f32(size.x) * 0.5) / 32.0 * vec2f(1.0, -1.0), height * STEP);
    var straight: array<vec3f, LAMPS>;
    for (var r = 0u; r < ROOMS; r++) {
      let part = people[who].shares[r];
      if (part <= 0.0) { continue; }
      // Seen from inside this room, as what's stored over the line is what the next room's lamps can see.
      let edge = 0.5 * FLOOR / vec2f(textureDimensions(sightA).xy);
      let where_ = vec3f(clamp(at.xy, AREAS[r].xz + edge, AREAS[r].yw - edge), at.z) / vec3f(FLOOR, SIGHT_STEPS * STEP);
      // Out of twice the lamp, as the plate has it.
      let sights = array<vec4f, 2>(textureSampleLevel(sightA, between, where_, 0.0) * 2.0, textureSampleLevel(sightB, between, where_, 0.0) * 2.0);
      for (var l = 0u; l < LAMPS; l++) {
        let lamp = room.lamps[r * LAMPS + l];
        if (lamp.size <= 0.0 || off(l)) { continue; }
        var hidden = 0.0;
        for (var p = 0u; p < room.tall; p++) { if (i32(p) != who && people[p].shares[r] > 0.0) { hidden = max(hidden, shade(at, lamp.middle, lamp.size, people[p].at)); } }
        hidden = max(hidden, boxed(at, lamp, r));
        straight[l] += shining(lamp, at, normal) * sights[l / 4u][l % 4u] * (1.0 - hidden) * part;
      }
    }
    for (var l = 0u; l < LAMPS; l++) {
      var c = vec3f(0.0);
      let below = (low * LAMPS + l) * PROBE_COLOURS; let above = below + LAMPS * PROBE_COLOURS;
      for (var k = 0u; k < 9u; k++) { c += mix(people[who].light[below + k].rgb, people[who].light[above + k].rgb, share) * along[k]; }
      c = max(c, vec3f(0.0));
      if (l == PINK) { light[i * LAYERS + PASSING] = vec4f(dot(c, vec3f(0.3, 0.5, 0.2)) * paint * room.bounce, 0.0); }
      c += straight[l];
      let haze = mix(people[who].light[below + PROBE_HAZE].rgb, people[who].light[above + PROBE_HAZE].rgb, share);
      light[i * LAYERS + l] = vec4f(c * paint + haze, 0.0);
    }
    for (var g = 0u; g < room.glowCount; g++) {
      light[i * LAYERS + room.glows[g].layer] += vec4f(paint * glowing(room.glows[g], at, normal), 0.0);
    }
    // What shines by itself on a person goes out with the power, but eyes keep a glint.
    if ((texel >> 24u) == 2u) {
      let eye = (texels[people[who].texels + u32((q.y + size.y) * size.x + q.x)] >> 24u) == 1u;
      let glint = select(0.0, 0.17, eye);
      light[i * LAYERS + PASSING] += vec4f(paint * glint, 0.0);
      light[i * LAYERS + KITCHEN] += vec4f(paint * (0.5 - glint), 0.0);
    }
    surfaces[i] = Surface(PEOPLE + u32(who), nearest, 0u, pack4x8unorm(vec4f(paint, 1.0)), -1.0, PERSON, pack4x8snorm(vec4f(normal, 0.0)));
    return;
  }

  let at = vec3f(ground, 0.0) + TOWARDS_SCENE * (seen.depth - CAMERA);
  if (piece >= 0) { furnish(i, seen, at); return; }
  var close = 0.0;
  if (inRoom) {
    close = crowded(at);
    for (var p = 0u; p < room.tall; p++) { close = max(close, huddle(at, people[p].at)); } }
  let own = roomOf(at.xy) * LAMPS;
  for (var l = 0u; l < LAMPS; l++) {
    if (off(l)) { continue; }
    let straight = unpack4x8unorm(firsthand[from_ * (LAMPS / 4u) + l / 4u])[l % 4u];
    var hidden = 0.0;
    if (inRoom && room.lamps[own + l].size > 0.0) {
      for (var p = 0u; p < room.tall; p++) { if (people[p].shares[own / LAMPS] > 0.0) { hidden = max(hidden, shade(at, room.lamps[own + l].middle, room.lamps[own + l].size, people[p].at)); } }
      if (straight > 0.0) { hidden = max(hidden, boxed(at, room.lamps[own + l], own / LAMPS)); }
    }
    if (l == PINK && inRoom) {
      let soft = dot(unpackLight(baked[from_ * LAMPS + l]), vec3f(0.3, 0.5, 0.2)) * (1.0 - straight);
      light[i * LAYERS + PASSING] = vec4f(soft * room.bounce, 0.0);
    }
    let left = straight * (1.0 - hidden) + (1.0 - straight) * (1.0 - close);
    light[i * LAYERS + l] = vec4f(unpackLight(baked[from_ * LAMPS + l]) * left, 0.0);
  }
  if (inRoom) { for (var g = 0u; g < room.glowCount; g++) {
    light[i * LAYERS + room.glows[g].layer] += vec4f(unpack4x8unorm(seen.paint).rgb * glowing(room.glows[g], at, vec3f(0.0)), 0.0);
  } }
}
`,nd=`// Follows compose.wgsl, and shares its room. Each mote is one pixel, lit by whatever main lamps can see it.

// In tiles, with how much of the light it's catching.
@group(0) @binding(12) var<storage, read> motes: array<vec4f>;

// Against a white wall in the same place.
const GLITTER = 3.0;
// Any brighter and it would spill glare on what's around it, which would shimmer.
const BRIGHTEST = 1.0;

@compute @workgroup_size(64)
fn drift(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&motes)) { return; }
  let mote = motes[id.x]; let at = mote.xyz;
  let p = vec2i(floor(room.origin + vec2f((at.x - at.y) * 16.0, (at.x + at.y - at.z / STEP) * 8.0)));
  if (any(p < vec2i(0)) || any(p >= vec2i(room.screen))) { return; }
  let i = u32(p.y) * room.screen.x + u32(p.x);
  let seen = surfaces[i];
  // Whatever's past the glass is behind it, however near its depth says it is.
  if (seen.place == BACKDROP || (seen.depth > NEAREST && seen.depth < CAMERA + at.z / TOWARDS_SCENE.z)) { return; }
  let r = roomOf(at.xy);
  let edge = 0.5 * FLOOR / vec2f(textureDimensions(sightA).xy);
  let where_ = vec3f(clamp(at.xy, AREAS[r].xz + edge, AREAS[r].yw - edge), at.z) / vec3f(FLOOR, SIGHT_STEPS * STEP);
  let sights = array<vec4f, 2>(textureSampleLevel(sightA, between, where_, 0.0) * 2.0, textureSampleLevel(sightB, between, where_, 0.0) * 2.0);
  for (var l = 0u; l < LAMPS; l++) {
    let lamp = room.lamps[r * LAMPS + l];
    if (lamp.size <= 0.0) { continue; }
    let c = shining(lamp, at, normalize(lamp.middle - at)) * sights[l / 4u][l % 4u] * GLITTER;
    light[i * LAYERS + l] += vec4f(c * mote.w * BRIGHTEST / (BRIGHTEST + max(c.r, max(c.g, c.b))), 0.0);
  }
}
`,rd=`// What the passes that put light on people, and shadows behind them, share.

// Past the glass, depth is counted from the glass.
const NEAREST = 10.0;
// A person, as far as shadows go, is an upright capsule.
const PI = 3.14159265;
const ANKLE = 0.22;
const CROWN = 1.35;
const GIRTH = 0.24;

// How much of a lamp someone hides from a spot, with an edge as soft as the lamp is big.
fn shade(from_: vec3f, lamp: vec3f, size: f32, person: vec2f) -> f32 {
  // The nearest the line to the lamp comes to the line up the body.
  let ray = lamp - from_;
  let foot = vec3f(person, ANKLE);
  let up = CROWN - ANKLE;
  let gap = from_ - foot;
  let rr = dot(ray, ray); let flat_ = dot(ray.xy, ray.xy);
  var t = clamp(-dot(gap.xy, ray.xy) / max(flat_, 1e-5), 0.0, 1.0);
  let h = clamp(gap.z + ray.z * t, 0.0, up);
  t = clamp(dot(vec3f(0.0, 0.0, h) - gap, ray) / rr, 0.0, 1.0);
  let miss = length(gap + ray * t - vec3f(0.0, 0.0, clamp(gap.z + ray.z * t, 0.0, up)));
  let soft = size * t + 0.03;
  return 1.0 - smoothstep(GIRTH - soft, GIRTH + soft, miss);
}
`;function id(e,t,n,r){let i=Math.min(e-1,Math.max(0,n-.5)),a=Math.min(t-1,Math.max(0,r-.5)),o=Math.floor(i),s=Math.floor(a),c=Math.min(e-1,o+1),l=Math.min(t-1,s+1);return[{x:o,y:s,share:(1-i+o)*(1-a+s)},{x:c,y:s,share:(i-o)*(1-a+s)},{x:o,y:l,share:(1-i+o)*(a-s)},{x:c,y:l,share:(i-o)*(a-s)}]}function ad({probes:e},t,n){let{across:r,down:i,light:a}=e,o=a.length/(r*i),s=new Float32Array(o);for(let e of id(r,i,t,n))for(let t=0;t<o;t++)s[t]+=a[(e.y*r+e.x)*o+t]*e.share;return s}function od(e,t,n,r,i){let a=e.map(()=>0);for(let o of id(t,n,r,i))a[ss(e,cs(o))]+=o.share;return a}function sd(e){let t=e.indexOf(10)+1,{grid:n,room:r,sizes:i,sprites:a,behind:o=[],...s}=JSON.parse(new TextDecoder().decode(e.subarray(0,t))),[c,l,u,d,f,...p]=i.map(n=>e.slice(t,t+=n));return{...s,firsthand:l,surfaces:u,light:new Uint32Array(c.buffer),sprites:a.map((e,t)=>({...e,surfaces:p[t]})),behind:o.map((e,t)=>{let[n,r,i]=p.slice(a.length+t*3);return{...e,light:new Uint32Array(n.buffer),firsthand:r,surfaces:i}}),sight:{...r,seen:f},probes:{...n,light:new Float32Array(d.buffer)}}}var cd=`// The solid room: where rays meet it, and what stops light. Whoever includes this binds
// \`prims\` and \`branches\`.

const FAR = 1e9;
const FIGURE = 512u;
const CARD = 1024u;
struct Prim { lo: vec3f, kind: u32, hi: vec3f, mat: u32, a: vec4f, b: vec4f }
// A box in the tree (tree.ts): where to go on a miss, and the shapes in it, as the first * 256 + how many.
struct Branch { lo: vec3f, next: u32, hi: vec3f, shapes: u32 }
// Set while lighting someone's picture, which mustn't stand in their own body's shadow.
var<private> onCard: bool;

// ---- Shapes ----

fn distanceTo(p: Prim, at: vec3f) -> f32 {
  switch p.kind & 255u {
    case 1u: {
      let q = abs(at - p.a.xyz) - p.b.xyz + p.a.w;
      return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - p.a.w;
    }
    case 3u: {
      let pa = at - p.a.xyz; let ba = p.b.xyz - p.a.xyz;
      return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)) - p.a.w;
    }
    default: {
      let q = at - p.a.xyz;
      let slope = (p.b.y - p.b.x) / (2.0 * p.a.w);
      let side = (length(q.xy) - mix(p.b.x, p.b.y, clamp(q.z / (2.0 * p.a.w) + 0.5, 0.0, 1.0))) / sqrt(1.0 + slope * slope);
      let ends = abs(q.z) - p.a.w;
      if ((p.kind & 255u) == 4u) { return max(abs(side) - 0.012, ends); }
      return max(side, ends);
    }
  }
}

// Distance along the ray to a shape, or FAR.
fn meet(p: Prim, ro: vec3f, rd: vec3f, inv: vec3f, limit: f32) -> f32 {
  let s = slab(p.lo, p.hi, ro, inv);
  if (s.x > s.y || s.y < 1e-4 || s.x > limit) { return FAR; }
  let kind = p.kind & 255u;
  if (kind == 0u) { return select(s.x, FAR, s.x < 1e-4); }
  if (kind == 2u) {
    let o = (ro - p.a.xyz) / p.b.xyz; let d = rd / p.b.xyz;
    let a = dot(d, d); let b = dot(o, d); let h = b * b - a * (dot(o, o) - 1.0);
    if (h < 0.0) { return FAR; }
    let t = (-b - sqrt(h)) / a;
    return select(FAR, t, t > 1e-4);
  }
  if (kind == 6u) {
    // A slat is met wherever the ray crosses a multiple of the pitch inside the blind.
    let t0 = max(s.x, 0.0);
    let z0 = (ro.z + rd.z * t0) / p.a.z; let z1 = (ro.z + rd.z * s.y) / p.a.z;
    if (floor(z0) == floor(z1)) { return FAR; }
    let edge = select(ceil(z0), floor(z0), z1 < z0) * p.a.z;
    let t = (edge - ro.z) / rd.z;
    return select(FAR, t, t > 1e-3);
  }
  var t = max(s.x, 1e-3);
  for (var i = 0; i < 28; i++) {
    let d = distanceTo(p, ro + rd * t);
    if (d < 6e-4) { return t; }
    t += d;
    if (t > s.y || t > limit) { return FAR; }
  }
  return select(FAR, t, distanceTo(p, ro + rd * t) < 4e-3);
}

fn passes(branch: Branch, ro: vec3f, inv: vec3f, limit: f32) -> bool {
  let s = slab(branch.lo, branch.hi, ro, inv);
  return s.x > s.y || s.y < 0.0 || s.x > limit;
}

fn blocked(ro: vec3f, rd: vec3f, limit: f32) -> bool {
  let inv = 1.0 / rd;
  var at = 0u;
  while (at < arrayLength(&branches)) {
    let branch = branches[at];
    if (passes(branch, ro, inv, limit)) { at = branch.next; continue; }
    at++;
    let first = branch.shapes >> 8u;
    for (var i = first; i < first + (branch.shapes & 255u); i++) {
      if ((prims[i].kind & select(CARD, CARD | FIGURE, onCard)) != 0u) { continue; }
      if (meet(prims[i], ro, rd, inv, limit) < limit) { return true; }
    }
  }
  return false;
}

// ---- Rain on the glass ----

fn hash(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453); }

// Height of the water on the pane: beads, and the runs they leave.
fn water(p: vec2f) -> f32 {
  let g = p * vec2f(7.0, 6.0);
  let cell = floor(g);
  let c = fract(g) - 0.5 - (vec2f(hash(cell), hash(cell + 7.7)) - 0.5) * 0.5;
  let bead = max(0.0, 1.0 - length(c) / mix(0.18, 0.42, hash(cell + 3.1)));
  let column = floor(p.x * 5.0);
  let wander = sin(p.y * 5.0 + hash(vec2f(column, 1.0)) * 6.0) * 0.18;
  let run = max(0.0, 1.0 - abs(fract(p.x * 5.0) - 0.5 - wander) * 5.0) * step(0.55, hash(vec2f(column, 4.0)));
  return sqrt(bead) * 0.6 + run * 0.7;
}

fn onPane(ro: vec3f, rd: vec3f) -> vec4f {
  let t = (GLASS - ro.x) / rd.x;
  let at = ro + rd * t;
  let w = WINDOW;
  let inside = t > 1e-3 && at.y > w.x && at.y < w.y && at.z > w.z && at.z < w.w;
  return vec4f(at, select(FAR, t, inside));
}

// Light bent by the water gathers in some places and leaves others dim.
fn throughPane(ro: vec3f, rd: vec3f, limit: f32) -> f32 {
  let pane = onPane(ro, rd);
  if (pane.w > limit) { return 1.0; }
  return 0.55 + 1.1 * smoothstep(0.15, 0.75, water(pane.yz));
}

`,ld=(e,{absent:t},n)=>n[e]===void 0?t?null:{x:0,y:0}:n[e],ud=64,dd=40,fd=16,pd=64,md=48,hd=8,gd=7,_d=5,ef=65536,tf=131072,nf=ef;async function rf(e,t,n,r,i){if(n.width!==t.picture.width||n.height!==t.picture.height||n.lamps.join()!==ms.join())throw Error("the baked house is from an older version: run `just bake`");let{size:a}=t,o=n.probes.heights,s=`const PEOPLE = ${ef}u;
const PIECES = ${tf}u;
const MOST_PIECES = ${pd}u;
const MOST_BLOCKS = ${md}u;
const MOST_BEHIND = ${hd}u;
const HEIGHTS = ${o.length}u;
const MOST_GLOWS = ${dd}u;
const MOST_BEAMS = ${fd}u;
const MOST_PEOPLE = ${ud}u;
const SIGHT_STEPS = ${n.sight.steps};
`,c=e.createShaderModule({code:uu(t)+s+rd+td+nd}),l=await e.createComputePipelineAsync({layout:`auto`,compute:{module:c,entryPoint:`compose`}}),u=await e.createComputePipelineAsync({layout:`auto`,compute:{module:c,entryPoint:`drift`}}),d=await e.createComputePipelineAsync({layout:`auto`,compute:{module:e.createShaderModule({code:uu(t)+s+cd+rd+ed})}}),f=[],m=new Map(i.map(e=>{let t=f.length;for(let t of ra(e))f.push(t);return[e,t]})),h=8+o.length*ms.length*10*4,g=(h+Math.ceil(t.rooms.length/4)*4)*4,_=mu(e,ud*g),v=12+t.rooms.length*ms.length*16,y=v+320,b=y+4,x=b+4,S=x+512,ee=S+384,te=(ee+64)*4,C=pu(e,te),w=t=>{let{size:r,seen:i}=n.sight,a=e.createTexture({size:[...r],dimension:`3d`,format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),o=new Uint8Array(i.length/ms.length*4).map((e,n)=>i[(n>>2)*ms.length+t+(n&3)]);return e.queue.writeTexture({texture:a},o,{bytesPerRow:r[0]*4,rowsPerImage:r[1]},[...r]),a.createView()},{behind:T}=n,E=af([n.surfaces,...[...T,...n.sprites].map(e=>e.surfaces)]);if(T.length>hd)throw Error(`There's too much to see through`);let ne=e=>({words:new Uint32Array(e.buffer),floats:new Float32Array(e.buffer)}),re=ne(n.surfaces),D=n.surfaces.length,ie=T.map(({x:e,y:t,width:r,height:i,surfaces:a})=>{let o=D/28,{words:s}=ne(a);return D+=a.length,{x:e,y:t,width:r,height:i,start:o,depth:(i,a)=>s[(a*r+i)*gd+_d]===0xffffffff?null:re.floats[((t+a)*n.width+e+i)*gd+1]}}),ae=n.sprites.map(e=>{let n=D/28,r=t.pieces?.[e.name];if(!r)throw Error(`There's a picture of a ${e.name}, but no such thing here: run \`just bake\``);D+=e.surfaces.length;let{words:i,floats:a}=ne(e.surfaces);return{...e,start:n,piece:r,blocks:r.blocks,depth:(t,n)=>{let r=(n*e.width+t)*gd;return i[r]===0xffffffff?null:a[r+1]}}});if(ae.length>pd||ae.flatMap(e=>e.blocks).length>md)throw Error(`There's too much furniture that can move`);let oe=[C,fu(e,af([n.light,...T.map(e=>e.light)].map(e=>new Uint8Array(e.buffer))).buffer),fu(e,af([n.firsthand,...T.map(e=>e.firsthand)]).buffer),fu(e,E.buffer),fu(e,new Uint32Array(f)),_],se=[w(0),w(4),e.createSampler({magFilter:`linear`,minFilter:`linear`}),{buffer:fu(e,n.probes.light)}],ce=1824,le=pu(e,ce),ue=[],de=``,fe=n=>{let r=JSON.stringify(n);if(ue.length&&r===de)return;let{prims:i,branches:a}=t.build([],n);ue.forEach(e=>e.destroy()),[ue,de]=[[fu(e,i),fu(e,a)],r]},pe=null,me=t=>{let n=mu(e,hu(t)),r=mu(e,gu(t));return{size:t,light:n,surfaces:r,group:e.createBindGroup({layout:l.getBindGroupLayout(0),entries:[...[...oe,n,r].map(e=>({buffer:e})),...se].map((e,t)=>({binding:t,resource:e}))})}},O=me({width:384,height:216});return{get light(){return O.light},get surfaces(){return O.surfaces},resize(e){O.light.destroy(),O.surfaces.destroy(),O=me(e)},compose(i,{people:s,glows:c,beams:f,moved:w,solid:T=w,motes:E=[],off:ne=[],clear:re=[]},D){let oe=[...s.filter(e=>!e.low),...s.filter(e=>e.low)],de=oe.filter(e=>!e.low),me={sx:t.origin.sx-D.x,sy:t.origin.sy-D.y};if(s.length>ud)throw Error(`${s.length} people is more than the ${ud} there's room for`);if(c.length>dd)throw Error(`${c.length} glows is more than the ${dd} there's room for`);if(f.length>fd)throw Error(`${f.length} beams is more than the ${fd} there's room for`);let he=new ArrayBuffer(te),k=new Uint32Array(he),A=new Float32Array(he);A.set([me.sx,me.sy],0),k.set([a.x,s.length],2),A.set(o,4),A.set([D.x,D.y],8),k.set([c.length,de.length],10);for(let e of r.casters)t.rooms.forEach((t,n)=>{(e.rooms===!0||e.rooms.includes(n))&&A.set([...e.middle,e.size,...e.u,0,...e.v,0,...e.colour,0],12+(n*ms.length+ms.indexOf(e.layer))*16)});c.forEach((e,t)=>{let n=v+t*8;A.set([e.x,e.y,e.z*F],n),k[n+3]=I.indexOf(e.layer),A.set(ac(e.colour).map(t=>t*e.power),n+4)}),A.set(pf(f,r,t.glass),y),k[y+3]=ms.reduce((e,t,n)=>t!==`pink`&&ne.includes(t)?e|1<<n:e,0);let ge=ae.flatMap(e=>{let t=ld(e.name,e.piece,w);return t?[{...e,by:t}]:[]}),_e=ge.flatMap((e,t)=>e.blocks.map(n=>({...n,i:t,...e.by})));k.set([O.size.width,O.size.height,ge.length,_e.length],b),ge.forEach(({by:e,...n},r)=>{let{sx:i,sy:a}=p(e.x,e.y,0,{sx:n.x,sy:n.y}),o=Math.round(i),s=Math.round(a),c=re.some(e=>cf({...n,x:o,y:s},e,t.origin));k.set([o,s,n.width,n.height,n.start,+!!c],x+r*8)}),ie.forEach((e,n)=>k.set([e.x,e.y,e.width,e.height,e.start,+!!re.some(n=>cf(e,n,t.origin))],ee+n*8)),_e.forEach((e,n)=>{A.set([e.x+e.x0,e.y+e.y0,e.z0*F,0,e.x+e.x1,e.y+e.y1,e.z1*F],S+n*8),k[S+n*8+3]=e.i,k[S+n*8+7]=ss(t.rooms,{x:e.x+(e.x0+e.x1)/2,y:e.y+(e.y0+e.y1)/2})}),e.queue.writeBuffer(C,0,he),oe.forEach(({figure:r,x:i,y:o,lift:s=0},c)=>{let l=new ArrayBuffer(g),u=new Float32Array(l),d=p(i+lu,o+lu,0,me),f=m.get(r);if(f===void 0)throw Error(`Someone here has no picture`);u.set([i,o],0),new Int32Array(l).set([Math.ceil(d.sx-r.width/2-.5),Math.ceil(d.sy-r.height-.5)-s,r.width,r.height,f],2),ad(n,i,o).forEach((e,t)=>{u[8+Math.floor(t/3)*4+t%3]=e}),u.set(od(t.rooms,a.x,a.y,i,o),h),e.queue.writeBuffer(_,c*g,l)});let j=i.beginComputePass();if(j.setPipeline(l),j.setBindGroup(0,O.group),j.dispatchWorkgroups(Math.ceil(O.size.width/8),Math.ceil(O.size.height/8)),f.length){let t=new Float32Array(ce/4);t.set([me.sx,me.sy,D.x,D.y],0),new Uint32Array(t.buffer).set([f.length,de.length,O.size.width,O.size.height],4),f.forEach((e,n)=>t.set([e.x,e.y,e.z*F,of(e.outer),...sf(e.way),of(e.inner),...ac(e.colour).map(t=>t*e.power),e.haze??1],8+n*12)),de.forEach(({x:e,y:n},r)=>t.set([e,n],200+r*4)),e.queue.writeBuffer(le,0,t),j.setPipeline(d),fe(T),j.setBindGroup(0,_u(e,d,[le,...ue,O.surfaces,O.light])),j.dispatchWorkgroups(Math.ceil(O.size.width/8),Math.ceil(O.size.height/8))}if(E.length){let t=new Float32Array(E.flatMap(({x:e,y:t,z:n,glint:r})=>[e,t,n*F,r]));pe?.size!==t.byteLength&&(pe?.destroy(),pe=mu(e,t.byteLength)),e.queue.writeBuffer(pe,0,t),j.setPipeline(u),j.setBindGroup(0,e.createBindGroup({layout:u.getBindGroupLayout(0),entries:[[0,{buffer:C}],[6,{buffer:O.light}],[7,{buffer:O.surfaces}],[8,se[0]],[9,se[1]],[10,se[2]],[12,{buffer:pe}]].map(([e,t])=>({binding:e,resource:t}))})),j.dispatchWorkgroups(Math.ceil(E.length/64))}j.end()}}}function af(e){let t=new Uint8Array(e.reduce((e,t)=>e+t.length,0)),n=0;for(let r of e)t.set(r,n),n+=r.length;return t}var of=e=>Math.cos(e*Math.PI/180),sf=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]};function cf(e,t,n){let{sx:r,sy:i}=p(t.x+.5,t.y+.5,0,n),a=!t.tall,o=t.x+t.y+1+2*(a?.5:lu),s=Math.round(r)-lf,c=s+2*lf,l=Math.round(i-(t.high+t.tall/2)*8)+(a?4:0),u=l-(a?8:t.tall*4),d=0;for(let t=Math.max(u,e.y);t<Math.min(l,e.y+e.height);t++)for(let r=Math.max(s,e.x);r<Math.min(c,e.x+e.width);r++){let i=e.depth(r-e.x,t-e.y),a=(t+.5-n.sy)/8;i!==null&&i<df-(o-a)*ff&&d++}return d>(c-s)*(l-u)*uf}var lf=7,uf=1/8,df=24,ff=1/1.22474488;function pf(e,t,n){let r=t.casters.find(e=>e.layer===`pink`);if(!r)return[0,0,0];let i=[0,(n.y0+n.y1)/2,(n.z0+n.z1)/2*F],a=e=>{let t=i.map((t,n)=>t-e[n]);return Math.max(0,t[0])/Math.hypot(...t)**3},o=Math.hypot(...r.u)*Math.hypot(...r.v),s=(.3*r.colour[0]+.5*r.colour[1]+.2*r.colour[2])*o*a(r.middle),c=[0,0,0];for(let t of e){let e=[t.x,t.y,t.z*F],n=sf(t.way),r=sf([i[0]-e[0],i[1]-e[1],i[2]-e[2]]),o=r[0]*n[0]+r[1]*n[1]+r[2]*n[2],l=Math.min(1,Math.max(0,(o-of(t.outer))/(of(t.inner)-of(t.outer)))),u=(l*l*(3-2*l))**2;ac(t.colour).forEach((n,r)=>{c[r]+=n*t.power*u*a(e)/(4*Math.PI)/s})}return c}var mf=[[0,.25],[.07,.8],[.16,.1],[.28,.45],[.36,0]],hf=[[0,.5],[.06,0],[.3,.75],[.36,.15],[.52,.6],[.6,1]],gf=2*_,_f=[[-2,.55],[-1.86,1],[-1,.3],[-.84,.85],[-.5,.12],[-.3,.65]];function ep({on:e,since:t,failing:n},r){return e&&n!==void 0&&r>=n-gf?_f.findLast(([e])=>r-n>=e*.7272727272727273)?.[1]??1:!e&&n!==void 0?0:t===null||r<t?+!!e:(e?hf:mf).findLast(([e])=>r-t>=e)[1]}var tp=`// Mixes the layers of light, then reduces the result to the palette.

// TINTS, TAKING, BACKDROPS, GLARE_CELL, DRAINED and STREET are declared by finish.ts; other constants and \`Surface\` by gpu.ts.
struct Mix { exposure: f32, samples: f32, time: f32, colours: f32, outlines: f32, tidy: f32, grain: f32, cool: f32, scroll: vec2f, screen: vec2f, tint: array<vec4f, LAYERS>,
  // Where the floor's back corner is on screen, whether to outline whoever's turn it is, and each tile's tint, in four bits.
  origin: vec2f, outlined: f32, pad: f32, tints: array<vec4u, 16> }

@group(0) @binding(0) var<uniform> mixer: Mix;
@group(0) @binding(1) var<storage, read> light: array<vec4f>;
@group(0) @binding(2) var<storage, read> palette: array<vec4f>;

@group(0) @binding(3) var<storage, read> surfaces: array<Surface>;

@vertex fn cover(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32(i & 1u) * 4.0 - 1.0, f32(i >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

// Being off in hue shows more than being off in brightness.
const SPREAD = vec3f(1.0, 2.2, 2.2);

fn oklab(c: vec3f) -> vec3f {
  let lms = pow(max(vec3f(
    dot(c, vec3f(0.4122214708, 0.5363325363, 0.0514459929)),
    dot(c, vec3f(0.2119034982, 0.6806995451, 0.1073969566)),
    dot(c, vec3f(0.0883024619, 0.2817188376, 0.6299787005))), vec3f(0.0)), vec3f(1.0 / 3.0));
  return vec3f(
    dot(lms, vec3f(0.2104542553, 0.7936177850, -0.0040720468)),
    dot(lms, vec3f(1.9779984951, -2.4285922050, 0.4505937099)),
    dot(lms, vec3f(0.0259040371, 0.7827717662, -0.8086757660)));
}

fn nearest(lab: vec3f) -> u32 {
  var best = 0u; var least = 1e9;
  for (var i = 0u; i < u32(mixer.colours); i++) {
    let e = (palette[i].xyz - lab) * SPREAD;
    let d = dot(e, e);
    if (d < least) { least = d; best = i; }
  }
  return best;
}

// Pixels in a row of the view.
fn wide() -> i32 { return i32(mixer.screen.x); }

fn isFigure(p: vec2i) -> bool {
  if (p.x < 0 || p.y < 0 || p.x >= wide() || p.y >= i32(mixer.screen.y)) { return false; }
  return surfaces[p.y * wide() + p.x].place == PERSON;
}

fn isPiece(p: vec2i) -> bool { return inside(p) && surfaces[p.y * wide() + p.x].place == PIECE; }

// Falling rain moves, so it's drawn over the traced light rather than being part of it.
fn raining(p: vec2u) -> bool {
  let lane = p.x + p.y / 5u;
  let chance = fract(sin(f32(lane) * 12.9898) * 43758.547);
  let fall = f32(p.y) - floor(mixer.time * 12.0) * (7.0 + chance * 5.0) + chance * 61.0;
  return lane % 3u == 0u && fract(fall / 61.0) < 0.05 + chance * 0.1;
}

const BAYER = array<f32, 16>(0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);

// Patterns are fixed to the place and not to the screen, so that they hold still as the view scrolls.
fn placed(p: vec2u) -> vec2u { return bitcast<vec2u>(vec2i(p) + vec2i(mixer.scroll)); }

fn inside(p: vec2i) -> bool { return p.x >= 0 && p.y >= 0 && p.x < wide() && p.y < i32(mixer.screen.y); }

// Every lamp together, at one pixel.
fn lit(p: vec2i) -> vec3f {
  var c = vec3f(0.0);
  let at = u32(p.y * wide() + p.x) * LAYERS;
  for (var i = 0u; i < LAYERS; i++) { c += light[at + i].rgb * mixer.tint[i].rgb; }
  // The telly flickers only where it's the main light. Elsewhere it would tip odd pixels
  // from one colour to the next all over the room, and look like noise.
  let telly = light[at + TELLY].rgb * mixer.tint[TELLY].rgb;
  let grey = vec3f(0.3, 0.5, 0.2);
  let share = dot(telly, grey) / max(dot(c, grey), 1e-6);
  c += telly * (mixer.tint[TELLY].w - 1.0) * smoothstep(0.4, 0.7, share);
  return c * mixer.exposure / mixer.samples;
}

// The line just behind an object's edge: its colour, and how strongly to draw it.
// Heavy round whole objects, lighter where parts of one object meet.
fn ink(p: vec2i) -> vec4f {
  let here = surfaces[p.y * wide() + p.x];
  var strength = 0.0;
  // Furniture that can move is outlined as firmly as people are.
  var round_ = false;
  var front = vec3f(0.0); var fronts = 0.0;
  for (var i = 0; i < 4; i++) {
    let way = array<vec2i, 4>(vec2i(1, 0), vec2i(-1, 0), vec2i(0, 1), vec2i(0, -1))[i];
    let q = p + way;
    if (!inside(q)) { continue; }
    let next = surfaces[q.y * wide() + q.x];
    let nearer = here.depth - next.depth;
    // People come with their own outlines, drawn by hand.
    if (next.prim == here.prim || nearer <= 0.09 || isFigure(q)) { continue; }
    strength = max(strength, select(0.5, 0.9, nearer > 0.2));
    round_ = round_ || (isPiece(q) && !isPiece(p));
    // A pixel further in too, so that the line follows the object and not one bright speck.
    front += lit(q); fronts += 1.0;
    if (inside(q + way) && surfaces[(q.y + way.y) * wide() + q.x + way.x].prim == next.prim) { front += lit(q + way); fronts += 1.0; }
  }
  if (fronts == 0.0) { return vec4f(0.0); }
  if (mixer.outlines < 1.5) { return vec4f(vec3f(0.0), strength); }
  if (round_) { return vec4f(front / fronts * 0.03, 1.0); }
  // The object's own colour, richer and much darker; less dark where light strikes it.
  let own = front / fronts;
  let grey = dot(own, vec3f(0.3, 0.5, 0.2));
  let rich = max(mix(vec3f(grey), own, 1.35), vec3f(0.0));
  let line = rich * mix(0.1, 0.3, smoothstep(0.1, 0.9, grey));
  // Whatever its colour, a line has to be darker than what it's drawn on.
  let most = dot(lit(p), vec3f(0.3, 0.5, 0.2)) * 0.28;
  return vec4f(line * min(1.0, most / max(dot(line, vec3f(0.3, 0.5, 0.2)), 1e-5)), strength);
}

// Which way a surface mostly faces: 3 is up, 2 left and 1 right. Rounded things count as nothing, 0, unless they can move.
fn faceAt(s: Surface) -> u32 {
  if (s.face != 0u || s.place != PIECE) { return s.face; }
  let n = unpack4x8snorm(s.normal).xyz;
  if (n.z > max(n.x, n.y)) { return 3u; }
  return select(1u, 2u, n.y > n.x);
}

// Is this the last pixel of a face before the box turns a corner towards us?
// Tops look down and left faces look right, so each edge is one pixel wide.
fn corner(p: vec2i) -> bool {
  let here = surfaces[p.y * wide() + p.x];
  let face = faceAt(here);
  if (face < 2u) { return false; }
  let q = p + select(vec2i(1, 0), vec2i(0, 1), face == 3u);
  if (!inside(q)) { return false; }
  let next = surfaces[q.y * wide() + q.x];
  return next.prim == here.prim && faceAt(next) != 0u && faceAt(next) < face;
}

const DRAWN = 128u;
const LIMELIGHT = 2.0;
// Furniture that can move gets some of the same, to stand out from what can't.
const SPOTLIGHT = 1.7;
const AMPLE = 1.0;
const GLARING = 1.7;
// Furniture can take more, so that it keeps its highlights.
const GLEAMING = 2.3;
const CONTRAST = 1.45;
const HALO = 0.2;
const DRAIN = vec2f(0.6, 0.35);
const MIDDLE = 0.13;

// Plain steps of grey, lighter towards the bottom. They follow the room's own colours in the palette.
fn backdrop(p: vec2u) -> u32 {
  let level = (0.04 + 0.62 * f32(p.y) / mixer.screen.y) * f32(BACKDROPS);
  let step_ = floor(level);
  let threshold = (BAYER[(p.y & 3u) * 4u + (p.x & 3u)] + 0.5) / 16.0;
  let next = select(0u, 1u, (level - step_ - 0.4) / 0.6 > threshold);
  return u32(mixer.colours) + min(u32(step_) + next, BACKDROPS - 1u);
}

// How much of the light on a pixel is from the street.
fn streetlit(p: vec2i) -> f32 {
  let at = u32(p.y * wide() + p.x) * LAYERS;
  var street = 0.0; var all = 1e-6;
  for (var i = 0u; i < LAYERS; i++) {
    let level = dot(light[at + i].rgb * mixer.tint[i].rgb, vec3f(0.3, 0.5, 0.2));
    all += level;
    if (((STREET >> i) & 1u) == 1u) { street += level; }
  }
  return street / all;
}

// Pushes light away from a middling level: brighter gets brighter, darker darker, in the
// same hue. Shadows only go so far, because someone may have to walk through them.
fn stretch(c: vec3f, contrast: f32) -> vec3f {
  let level = dot(c, vec3f(0.3, 0.5, 0.2));
  return c * clamp(pow(level / MIDDLE, contrast - 1.0), 0.5, 3.0);
}

// Drains and cools the picture. Orange and yellow are what make a room cosy, so they
// lose most, and sour towards khaki; reds, and the pinks, blues and greens of neon and
// screens, keep their bite. Dull colours in shadow lean blue. People take less of it,
// to keep their skin.
fn grade(lab: vec3f, share: f32) -> vec3f {
  let honey = smoothstep(0.0, 0.05, lab.z - 0.55 * lab.y) * smoothstep(-0.03, 0.01, lab.y);
  let drained = lab.yz * (1.0 - mix(vec2f(0.12), DRAIN, honey) * share * mixer.cool);
  let dim = 1.0 - smoothstep(0.42, 0.72, lab.x);
  let dull = 1.0 - smoothstep(0.07, 0.14, length(drained));
  let amount = mix(0.25, 1.0, dull) * dim * share * mixer.cool;
  // Near black there's less room for a tint.
  return vec3f(lab.x, drained * (1.0 - 0.3 * amount) + vec2f(-0.012, -0.04) * amount * smoothstep(0.0, 0.25, lab.x));
}

// How much of the first cell is off screen, since cells are fixed to the place too.
fn cellsOff() -> vec2i { return (vec2i(mixer.scroll) % GLARE_CELL + GLARE_CELL) % GLARE_CELL; }

// First pass, small: whatever is too bright for the screen, gathered into cells.
@fragment fn gather(@builtin(position) where_: vec4f) -> @location(0) vec4f {
  var sum = vec3f(0.0);
  for (var y = 0; y < GLARE_CELL; y++) { for (var x = 0; x < GLARE_CELL; x++) {
    let q = vec2i(where_.xy) * GLARE_CELL + vec2i(x, y) - cellsOff();
    if (!inside(q)) { continue; }
    let c = lit(q);
    let peak = max(c.r, max(c.g, c.b));
    sum += c * clamp(peak - 1.0, 0.0, 3.0) / max(peak, 1e-5);
  } }
  return vec4f(sum / f32(GLARE_CELL * GLARE_CELL), 1.0);
}

@group(0) @binding(5) var glare: texture_2d<f32>;

// The glare spilling over one pixel from everything bright nearby.
fn halo(p: vec2u) -> vec3f {
  let at = (vec2f(p) + vec2f(cellsOff()) + 0.5) / f32(GLARE_CELL);
  let size = vec2i(textureDimensions(glare));
  var sum = vec3f(0.0);
  for (var y = -5; y <= 5; y++) { for (var x = -5; x <= 5; x++) {
    let q = vec2i(at) + vec2i(x, y);
    if (any(q < vec2i(0)) || any(q >= size)) { continue; }
    let off = vec2f(q) + 0.5 - at;
    sum += textureLoad(glare, q, 0).rgb * exp(-dot(off, off) / 8.0);
  } }
  return sum / (8.0 * 3.14159);
}

// Limits how strongly a person can be lit, to \`most\` times what's ample. Past a point more light only bleaches them,
// until hair is the colour of skin, and we have to be able to tell people apart.
fn flattering(c: vec3f, paint: vec3f, most: f32) -> vec3f {
  let grey = vec3f(0.3, 0.5, 0.2);
  let level = dot(c, grey) / max(dot(paint, grey), 0.01);
  if (level <= AMPLE) { return c; }
  return c * (AMPLE + (most - AMPLE) * (1.0 - exp((AMPLE - level) / (most - AMPLE)))) / level;
}

// Second pass: a palette number for every pixel. DRAWN marks lines and rain, which aren't to be tidied.
@fragment fn choose(@builtin(position) where_: vec4f) -> @location(0) u32 {
  let p = vec2u(where_.xy);
  let at = vec2i(p);
  if (surfaces[p.y * u32(wide()) + p.x].place == BACKDROP) { return backdrop(p) | DRAWN; }
  var c = lit(at);
  var drawn = 0u;
  // People are always a little better lit than the room, as on a stage.
  let paint = unpack4x8unorm(surfaces[p.y * u32(wide()) + p.x].paint).rgb;
  if (isFigure(at)) { c = flattering(c * LIMELIGHT, paint, GLARING); }
  if (isPiece(at)) { c = flattering(c * SPOTLIGHT, paint, GLEAMING); }
  let outdoors = surfaces[p.y * u32(wide()) + p.x].place == OUTDOORS;
  var inked = 0.0;
  if (mixer.outlines > 0.5 && !outdoors) {
    if (corner(at)) { c = c * 2.0 + dot(c, vec3f(0.33)) * vec3f(1.6, 1.4, 1.0) + vec3f(0.012, 0.008, 0.01); drawn = DRAWN; }
    let line = ink(at);
    if (line.w > 0.0) { c = mix(c, line.rgb, line.w); drawn = DRAWN; inked = line.w; }
  }
  if (outdoors && raining(placed(p))) { c = c * 1.7 + vec3f(0.018, 0.03, 0.055); drawn = DRAWN; }
  // Glare stays off the lines, or it would fog them out.
  c = stretch(c, 1.0 + (CONTRAST - 1.0) * select(1.0, 0.4, isFigure(at)) * (1.0 - DRAINED)) + halo(p) * HALO * (1.0 - inked);
  // Bright light pales instead of clipping one channel at a time. In the room only the
  // brightest goes far, so that colours keep their strength, and warm light goes to cream.
  // Skin pales sooner, or it would turn orange.
  let peak = max(c.r, max(c.g, c.b));
  let mapped = 1.0 - exp(-peak);
  let gentle = isFigure(at);
  // Not so hair and clothes in strong colours, or they'd bleach to the colour of skin.
  let vivid = 1.0 - smoothstep(0.06, 0.2, min(paint.r, min(paint.g, paint.b)) / max(max(paint.r, max(paint.g, paint.b)), 1e-3));
  let paling = mapped * mapped * select(0.24, select(0.35, 0.35 - 0.3 * vivid, isFigure(at)), gentle) + select(0.45 * smoothstep(3.5, 12.0, peak), 0.0, gentle);
  let pale = select(vec3f(1.0), vec3f(1.0, 0.9, 0.68), !gentle && c.g > c.b);
  c = mix(c * (mapped / max(peak, 1e-5)), mapped * pale, paling);

  // Two palette colours stand in for the one we want.
  // The nearest, and whichever partner best makes up the difference; a fixed
  // pattern picks between them, so nothing crawls.
  var want = oklab(c);
  want = grade(want, select(1.0, 0.45, isFigure(at) || isPiece(at)) * (1.0 - DRAINED) * (1.0 - streetlit(at)));
  want = vec3f(want.x, want.yz * (1.0 - DRAINED * select(1.0, 0.3, isFigure(at))));
  let a = nearest(want);
  let miss = (want - palette[a].xyz) * SPREAD;
  // A material with a grain breaks along it, over a slightly wider band so that it
  // shows, and only into colours close by: blotches of a far one look like damage.
  let grain = surfaces[p.y * u32(wide()) + p.x].grain;
  let grained = mixer.grain > 0.5 && grain >= 0.0;
  var pick = a; var share = 0.0; var least = dot(miss, miss);
  for (var i = 0u; i < u32(mixer.colours); i++) {
    if (i == a) { continue; }
    let gap = (palette[i].xyz - palette[a].xyz) * SPREAD;
    let t = clamp(dot(miss, gap) / dot(gap, gap), 0.0, 0.5);
    let off = miss - gap * t;
    // Partners far apart make speckle, so distance counts against them.
    let cost = dot(off, off) + select(0.05, 0.16, grained) * dot(gap, gap);
    if (cost < least) { least = cost; pick = i; share = t; }
  }

  let spot = placed(p) & vec2u(3u);
  var threshold = (BAYER[spot.y * 4u + spot.x] + 0.5) / 16.0;
  var narrow = 2.5;
  if (grained) { threshold = grain; narrow = 1.9; }
  // Clean steps of tone, as if drawn by hand.
  if (isFigure(at) || isPiece(at)) { share = 0.0; }
  // A narrowed dither keeps steps visible, as pools rather than gradients.
  if (clamp((share - 0.5) * narrow + 0.5, 0.0, 1.0) <= threshold) { pick = a; }
  return pick | drawn;
}

@group(0) @binding(4) var chosen: texture_2d<u32>;

// Does a neighbour show the same paint on the same thing?
fn kin(p: vec2i, q: vec2i) -> bool {
  if (!inside(q)) { return false; }
  let a = surfaces[p.y * wide() + p.x]; let b = surfaces[q.y * wide() + q.x];
  return a.prim == b.prim && a.paint == b.paint;
}

// Tinted tiles, and an outline round whoever's turn it is, drawn over the finished picture. It's no part of the room: nothing there lights it, and it lights nothing.
fn signed(p: vec2i, under: vec3f) -> vec3f {
  let seen = surfaces[p.y * wide() + p.x];
  if (mixer.outlined > 0.5 && seen.prim != TAKING) {
    for (var i = 0; i < 4; i++) {
      let q = p + array<vec2i, 4>(vec2i(1, 0), vec2i(-1, 0), vec2i(0, 1), vec2i(0, -1))[i];
      if (inside(q) && surfaces[q.y * wide() + q.x].prim == TAKING) { return vec3f(1.0, 0.85, 0.45); }
    }
  }
  // Where they're pointing shows through whatever's on it or in front of it, but not people.
  let floor_ = seen.place == INDOORS && seen.face == 3u && abs(seen.depth - CAMERA) <= 0.08;
  if (seen.place == PERSON) { return under; }
  let off = (vec2f(p) + 0.5 - mixer.origin) / vec2f(16.0, 8.0);
  let at = vec2f(off.y + off.x, off.y - off.x) / 2.0;
  if (any(at < vec2f(0.0)) || any(at >= FLOOR)) { return under; }
  let index = u32(at.y) * u32(FLOOR.x) + u32(at.x);
  let tint = (mixer.tints[index / 32u][(index / 8u) % 4u] >> ((index % 8u) * 4u)) & 15u;
  let f = abs(fract(at) - 0.5); let edge = max(f.x, f.y);
  if (tint == 0u || edge > 0.46) { return under; }
  if (!floor_) { return select(under, mix(under, TINTS[tint], 0.7), (tint == CHOSEN || tint == WRONG) && edge > 0.40); }
  return mix(under, TINTS[tint], select(0.35, 1.0, edge > 0.40));
}

// Third pass: a pixel alone among its own kind joins whichever colour surrounds
// it most. Checkerboards touch at the corners, so they stay; sparser dither goes.
@fragment fn tidy(@builtin(position) where_: vec4f) -> @location(0) vec4f {
  let p = vec2i(where_.xy);
  let mark = textureLoad(chosen, p, 0).r;
  var pick = mark & 127u;
  if (mixer.tidy > 0.5 && mark < DRAWN) {
    var around: array<u32, 4>;
    var count = 0u; var touching = 0u;
    for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
      let q = p + vec2i(x, y);
      if ((x == 0 && y == 0) || !kin(p, q)) { continue; }
      let other = textureLoad(chosen, q, 0).r;
      if (other >= DRAWN) { continue; }
      let beside = x == 0 || y == 0;
      if (other == pick) { touching += select(1u, 2u, beside); }
      if (beside) { around[count] = other; count += 1u; }
    } }
    // Grain is already in clusters, so only the truly alone are tidied there.
    let few = select(2u, 1u, mixer.grain > 0.5 && surfaces[p.y * wide() + p.x].grain >= 0.0);
    if (touching < few && count > 1u) {
      var most = 0u;
      for (var i = 0u; i < count; i++) {
        var votes = 0u;
        for (var j = 0u; j < count; j++) { votes += select(0u, 1u, around[i] == around[j]); }
        if (votes > most) { most = votes; pick = around[i]; }
      }
    }
  }
  let packed = u32(palette[pick].w);
  return vec4f(signed(p, vec3f(f32(packed >> 16u), f32((packed >> 8u) & 255u), f32(packed & 255u)) / 255.0), 1.0);
}
`,np=1.5,rp=`05040b 0d0b18 171426 241f38 352d4c 4a4164 1c0f14 321a1c 4c2822 6a3a2a 8c5232 b0703e d09450 ecbc6c fbdc98 fff2cc 4a1a1c 7c2a20 b04a24 dc742e f49a48 3a0c22 6a1430 a02440 d4485c 2a0c34 501454 86207c c0389c ec6cc4 ffb4e4 0a1a30 0e3050 145078 2078a4 40a8cc 88dcec 1c4844 2c6c62 50988a 24381c 4a6a2c 88b04c a4705c d09c80 f4ccaa 685c70 9c90a0 d8d0d0 141a28 202a3e 303c54 48566e 687890 94a4b8 16121c 261f2c 3a2f3c 54444e 705c62 8c747a 2a2822 48443a 6c6654 948c72 c0b898 e4dfc4 26272a 5a5c60 a8aaae f4f6f8`.split(` `).map(e=>parseInt(e,16)),ip=`18191c 34363a 46484c 6e7074 84868a 989a9e bcbec2 d2d4d6 3a342e 544b43 6e6359 887b6f a29486 bcae9f d4c8ba 2e2322 40302d 5a443c 745a4e 8e7062 a88878 c0a290 3c4844 56645f 71807a 8e9c95 46434e 5f5c68 7a7783 9693a0`.split(` `).map(e=>parseInt(e,16)),ap=[657933,1118485,1644831,2302762,3026487],op=4,sp=Object.keys(tu),cp=64;async function lp(e,t,n,r,i,a={width:384,height:216}){let o=n.getContext(`webgpu`),s=navigator.gpu.getPreferredCanvasFormat();o.configure({device:e,format:s});let c=`const TINTS = array<vec3f, ${sp.length+1}>(vec3f(0.0), ${sp.map(e=>`vec3f(${[16,8,0].map(t=>((tu[e]>>t&255)/255).toFixed(3)).join(`, `)})`).join(`, `)});
const TAKING = ${nf}u;
const CHOSEN = ${sp.indexOf(`chosen`)+1}u;
const WRONG = ${sp.indexOf(`wrong`)+1}u;
const BACKDROPS = ${ap.length}u;
const GLARE_CELL = ${op};
const DRAINED = ${(t.drained??0).toFixed(3)};
const STREET = ${(t.street??[]).reduce((e,t)=>e|1<<I.indexOf(t),0)}u;
`,l=t.drained?[...rp,...ip]:rp,u=e.createShaderModule({code:uu(t)+c+tp}),d=(t,n)=>e.createRenderPipelineAsync({layout:`auto`,vertex:{module:u},fragment:{module:u,entryPoint:t,targets:[{format:n}]}}),[f,p,m]=await Promise.all([d(`gather`,`rgba16float`),d(`choose`,`r8uint`),d(`tidy`,s)]);if(t.size.x*t.size.y>512)throw Error(`There are too many tiles here to mark`);let h=pu(e,48+I.length*16+16+256),g=fu(e,new Float32Array([...l,...ap].flatMap(e=>[...dp(ac(e)),e]))),_=(t,n,r)=>e.createTexture({size:[t,n],format:r,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),v=(t,n)=>e.createBindGroup({layout:t.getBindGroupLayout(0),entries:Object.entries(n).map(([e,t])=>({binding:Number(e),resource:t}))}),y=({width:e,height:t},r,i)=>{n.width=e,n.height=t;let a=[_(Math.ceil(e/op)+1,Math.ceil(t/op)+1,`rgba16float`),_(e,t,`r8uint`)],[o,s]=[a[0].createView(),a[1].createView()],c={0:{buffer:h},2:{buffer:g},3:{buffer:i}};return{width:e,height:t,glare:o,chosen:s,textures:a,glareGroup:v(f,{0:{buffer:h},1:{buffer:r}}),chooseGroup:v(p,{...c,1:{buffer:r},5:o}),tidyGroup:v(m,{...c,4:s})}},b=y(a,r,i);return{resize(e,t,n){b.textures.forEach(e=>e.destroy()),b=y(e,t,n)},draw(n,r,i,a,s={x:0,y:0},c){e.queue.writeBuffer(h,0,new Float32Array([np,r,i,l.length,ru.indexOf(a.outlines),+!!a.tidy,+!!a.grain,+!!a.cool,s.x,s.y,b.width,b.height,...up(i,a,t),t.origin.sx-s.x,t.origin.sy-s.y,+!!c?.outlined,0]));let u=new Uint32Array(cp);for(let e of c?.tiles??[]){let n=e.y*t.size.x+e.x,r=(n&7)*4;u[n>>3]=u[n>>3]&~(15<<r)|sp.indexOf(e.tint)+1<<r}e.queue.writeBuffer(h,48+I.length*16+16,u);let d=(e,t,r)=>{let i=n.beginRenderPass({colorAttachments:[{view:e,loadOp:`clear`,storeOp:`store`}]});i.setPipeline(t),i.setBindGroup(0,r),i.draw(3),i.end()};d(b.glare,f,b.glareGroup),d(b.chosen,p,b.chooseGroup),d(o.getCurrentTexture().createView(),m,b.tidyGroup)}}}function up(e,t,n){let r=Math.floor(e*9),i=.88+.12*Math.sin(r*2.1)*Math.sin(r*.73),a=t.outside?[1,1,1]:[0,0,0],o={lamp:t.lamp?[1,1,1]:[0,0,0],telly:[.8,.9,1],pink:a,cyan:a,fairy:[1,1,1],sky:a,deck:[1,1,1],kitchen:[1,1,1],passing:[1,1,1]},s=ep(t.mains,e);return I.flatMap(e=>[...o[e].map(t=>n.mains.includes(e)?t*s:t),e===`telly`?i:1])}function dp([e,t,n]){let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*r+.793617785*i-.0040720468*a,1.9779984951*r-2.428592205*i+.4505937099*a,.0259040371*r+.7827717662*i-.808675766*a]}var fp=`// One sample of light per low-resolution pixel, added to a running total.
//
// The first ray always goes through the pixel's centre, so edges are as crisp
// as drawn pixels. Every light is kept in its own layer: \`resolve.wgsl\` can then
// dim, flicker, recolour or switch one off without tracing anything again.
// Constants and \`Surface\` that aren't declared here come from tracer.ts, gpu.ts, common.wgsl and shapes.wgsl.

const PI = 3.14159265;
const NOTHING = 0xffffffffu;
// Light so dim that a lamp isn't always worth a shadow ray.
const FAINT = 0.05;
const CUTAWAY = 256u;
const PARTITION = 2048u;
// Rotation test. From the camera's axes to the room's, and back.
fn turned(v: vec3f) -> vec3f { return vec3f(frame.axis.xy * v.x + vec2f(-frame.axis.xy.y, frame.axis.xy.x) * v.y, v.z); }
fn unturned(v: vec3f) -> vec3f { return vec3f(dot(v.xy, frame.axis.xy), dot(v.xy, vec2f(-frame.axis.xy.y, frame.axis.xy.x)), v.z); }

struct Material { colour: vec3f, gloss: f32, rough: f32, power: f32, layer: u32, on: u32, decal: vec4u, at: vec4f }
struct Light { at: vec3f, kind: u32, u: vec3f, radius: f32, v: vec3f, height: f32, colour: vec3f, layer: u32, first: u32, count: u32, casts: u32, clear_: u32 }
struct Frame {
  lightCount: u32, sample: u32, pad: vec2u,
  origin: vec2f,
  // The part of the picture to trace starts here.
  corner: vec2f,
  axis: vec4f,
}

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> prims: array<Prim>;
@group(0) @binding(2) var<storage, read> materials: array<Material>;
@group(0) @binding(3) var<storage, read> texels: array<u32>;
@group(0) @binding(4) var<storage, read> lights: array<Light>;
@group(0) @binding(5) var<storage, read> branches: array<Branch>;
@group(0) @binding(6) var<storage, read_write> light: array<vec4f>;
@group(0) @binding(7) var<storage, read_write> surfaces: array<Surface>;

var<private> pixel: vec2i;
var<private> slot: u32;
var<private> draws: u32;
// Which sample this is; it picks the point in every random sequence.
var<private> turnTaken: u32;
// Set while gathering light that comes straight from a lamp to what the camera sees.
var<private> straight: bool;
// Set while filling a probe, along with the way the light is coming from.
var<private> probing: bool;
// Set while filling the part of a probe kept for the haze in front of it.
var<private> hazy: bool;
var<private> arriving: vec3f;

fn mixBits(v: u32) -> u32 {
  var x = v * 747796405u + 2891336453u;
  x = ((x >> ((x >> 28u) + 4u)) ^ x) * 277803737u;
  return (x >> 22u) ^ x;
}

// Owen scrambling (Burley 2020): shuffles a sequence without spoiling how evenly it fills space.
// Takes its bits back to front, as all the callers have them that way round already.
fn scramble(backwards: u32, key: u32) -> u32 {
  var x = backwards + key;
  x ^= x * 0x6c50b47cu; x ^= x * 0xb82f1e52u; x ^= x * 0xc7afe638u; x ^= x * 0x8d22f6e6u;
  return reverseBits(x);
}

// The next pair of a pixel's Sobol points. Settles far sooner than plain noise,
// and the same pixel and sample always give the same light.
fn random() -> vec2f {
  draws += 1u;
  let key = mixBits(u32(pixel.x) + mixBits(u32(pixel.y) + mixBits(draws)));
  let index = scramble(reverseBits(turnTaken), key);
  // Sobol's second dimension, all 32 bits at once: its matrix is Pascal's triangle, odd or even.
  var y = index;
  y ^= (y & 0xaaaaaaaau) >> 1u; y ^= (y & 0xccccccccu) >> 2u; y ^= (y & 0xf0f0f0f0u) >> 4u;
  y ^= (y & 0xff00ff00u) >> 8u; y ^= y >> 16u;
  let p = vec2u(scramble(index, mixBits(key)), scramble(y, mixBits(key + 1u)));
  return vec2f(p >> vec2u(8u)) / 16777216.0;
}

fn add(layer: u32, value: vec3f) {
  let some = min(value, vec3f(12.0));
  if (probing) {
    if (hazy) { light[slot + layer * PROBE_COLOURS + PROBE_HAZE] += vec4f(some, 0.0); return; }
    let along = patterns(arriving);
    for (var k = 0u; k < 9u; k++) { light[slot + layer * PROBE_COLOURS + k] += vec4f(some * along[k], 0.0); }
    return;
  }
  // The spare channel keeps count of what came straight from the lamp.
  light[slot + layer] += vec4f(some, select(0.0, some.r + some.g + some.b, straight));
}

// Half a step nearer than the body, so that the feet stand in the middle of the tile.
fn cardAt(p: Prim) -> vec3f { return p.a.xyz + turned(vec3f(CARD_FORWARD, CARD_FORWARD, 0.0)); }

// A card's pixels line up with the screen's. Page 0 is its colours, page 1 its normals.
fn cardTexel(p: Prim, at: vec3f, page: u32) -> u32 {
  let d = unturned(at - cardAt(p));
  let u = i32(floor((d.x - d.y) * 16.0 + p.b.x * 0.5));
  let v = i32(floor(p.b.y - d.z / STEP * 8.0));
  let size = vec2i(p.b.xy);
  if (u < 0 || v < 0 || u >= size.x || v >= size.y) { return 0u; }
  return texels[materials[p.mat].decal.x + u32((v + i32(page) * size.y) * size.x + u)];
}

fn normalOf(p: Prim, at: vec3f, rd: vec3f) -> vec3f {
  let kind = p.kind & 255u;
  if (kind == 0u) {
    let c = (p.lo + p.hi) * 0.5;
    let q = abs(at - c) - (p.hi - p.lo) * 0.5;
    let m = max(q.x, max(q.y, q.z));
    return select(vec3f(0.0), sign(at - c), q >= vec3f(m)) ;
  }
  if (kind == 2u) { return normalize((at - p.a.xyz) / (p.b.xyz * p.b.xyz)); }
  if (kind == 6u) { return vec3f(0.0, 0.0, -sign(rd.z)); }
  if (kind == 7u) {
    let n = unpack4x8unorm(cardTexel(p, at, 1u)).zyx * 2.0 - 1.0;
    return normalize(turned(vec3f(0.70710678, -0.70710678, 0.0) * n.x + vec3f(0.0, 0.0, n.y) + vec3f(0.70710678, 0.70710678, 0.0) * n.z));
  }
  let e = vec2f(1.0, -1.0) * 1e-3;
  return normalize(e.xyy * distanceTo(p, at + e.xyy) + e.yyx * distanceTo(p, at + e.yyx)
    + e.yxy * distanceTo(p, at + e.yxy) + e.xxx * distanceTo(p, at + e.xxx));
}

// Which face of a hard-edged box this is: 1 right, 2 left, 3 top. Soft and round things have none.
fn faceOf(p: Prim, normal: vec3f) -> u32 {
  let n = unturned(normal);
  let kind = p.kind & 255u;
  if (kind > 1u || (kind == 1u && p.a.w > 0.07)) { return 0u; }
  if (n.z > max(n.x, n.y)) { return 3u; }
  return select(2u, 1u, n.x > n.y);
}

fn blotch(p: vec2f) -> f32 {
  let i = floor(p); let f = smoothstep(vec2f(0.0), vec2f(1.0), fract(p));
  return mix(mix(hash(i), hash(i + vec2f(1.0, 0.0)), f.x), mix(hash(i + vec2f(0.0, 1.0)), hash(i + vec2f(1.0, 1.0)), f.x), f.y);
}

// Where this spot stands in its material's grain, from 0 (first to change tone) to
// 1 (last). It's fixed to the object, a texel to a pixel, so it can't swim. Below 0
// means no grain of its own.
fn grainAt(p: Prim, kind: u32, at: vec3f, n: vec3f) -> f32 {
  if (kind == 0u) { return -1.0; }
  var uv = vec2f(at.x * 16.0, at.z / STEP * 8.0);
  if (n.z > 0.7) {
    uv = at.xy * 16.0;
    let size = p.hi - p.lo;
    if (kind == 2u && size.y > size.x) { uv = uv.yx; }
  } else if (abs(n.x) > abs(n.y)) { uv.x = at.y * 16.0; }
  if (kind == 1u) {
    // Carpet: short tufts, lying either way.
    let cell = floor(uv / 4.0);
    let t = floor(select(uv / vec2f(1.0, 3.0), uv / vec2f(3.0, 1.0), hash(cell) > 0.5));
    return hash(t + 31.0);
  }
  if (kind == 2u) {
    // Wood: long streaks, each a pixel deep, starting at different places.
    let row = floor(uv.y);
    return 0.45 * hash(vec2f(row, 5.0)) + 0.55 * hash(vec2f(floor(uv.x / 9.0 + hash(vec2f(row, 9.0)) * 7.0), row));
  }
  // Wall: old stains, with drips below them.
  let stain = 0.6 * blotch(uv / vec2f(7.0, 6.0)) + 0.4 * blotch(uv / vec2f(1.8, 9.0) + 40.0);
  return clamp((stain - 0.5) * 1.8 + 0.5, 0.02, 0.98);
}

fn meetCard(p: Prim, ro: vec3f, rd: vec3f) -> f32 {
  let out = turned(vec3f(0.70710678, 0.70710678, 0.0));
  let t = dot(cardAt(p) - ro, out) / dot(rd, out);
  return select(FAR, t, t > 1e-3 && cardTexel(p, ro + rd * t, 0u) != 0u);
}

struct Hit { t: f32, prim: u32 }

// What hangs on a wall that's cut away goes with it.
fn onNearWall(p: Prim) -> bool {
  let out = turned(vec3f(1.0, 1.0, 0.0)).xy;
  return (out.x < 0.0 && p.hi.x < 0.25) || (out.y < 0.0 && p.hi.y < 0.2);
}

fn closest(ro: vec3f, rd: vec3f, camera: bool) -> Hit {
  let inv = 1.0 / rd;
  var hit = Hit(FAR, 0u);
  var at = 0u;
  while (at < arrayLength(&branches)) {
    let branch = branches[at];
    if (passes(branch, ro, inv, hit.t)) { at = branch.next; continue; }
    at++;
    let first = branch.shapes >> 8u;
    for (var i = first; i < first + (branch.shapes & 255u); i++) {
      if (camera && (prims[i].kind & PARTITION) != 0u) { continue; }
      if ((prims[i].kind & select(select(CARD, CARD | FIGURE, onCard), CUTAWAY, camera)) != 0u) {
        // Near walls are skipped by starting inside them, so that far ones can show.
        if (!camera || (prims[i].kind & FIGURE) != 0u || prims[i].lo.z > 5.5 * STEP) { continue; }
      }
      if (camera && onNearWall(prims[i])) { continue; }
      var t = FAR;
      if ((prims[i].kind & CARD) != 0u) { t = meetCard(prims[i], ro, rd); } else { t = meet(prims[i], ro, rd, inv, hit.t); }
      if (t < hit.t || (t == hit.t && t < FAR && prims[i].b.w < prims[hit.prim].b.w)) { hit = Hit(t, i); }
    }
  }
  return hit;
}

// ---- Light arriving at a point, straight from each lamp ----

// \`n\` is zero for haze, which has no surface to face the light.
fn gather(at: vec3f, n: vec3f, weight: vec3f, arrivingStraight: bool) {
  var i = 0u;
  let solid = dot(n, n) > 0.5;
  let here = 1u << roomOf(at.xy);
  while (i < frame.lightCount) {
    let r = random();
    let head = lights[i];
    let l = lights[head.first + min(head.count - 1u, u32(r.x * f32(head.count)))];
    i = head.first + head.count;
    let q = random();
    // Main lamps are left out of probes: people are lit by those directly.
    if (arrivingStraight && (l.casts & here) != 0u) { continue; }
    // Nor does the haze round a lamp that isn't drawn: it would glow in mid-air.
    if (l.clear_ != 0u && !solid && !arrivingStraight) { continue; }
    var target_ = l.at;
    var facing = 1.0;
    var strength = l.colour * f32(head.count);
    var area = 1.0;
    if (l.kind == 0u) {
      let z = q.x * 2.0 - 1.0; let a = q.y * 2.0 * PI;
      target_ += l.radius * vec3f(sqrt(1.0 - z * z) * vec2f(cos(a), sin(a)), z);
      area = 1.0 / (4.0 * PI);
    } else if (l.kind == 1u) {
      target_ += l.u * q.x + l.v * q.y;
    } else {
      let a = q.x * 2.0 * PI;
      target_ += vec3f(l.radius * vec2f(cos(a), sin(a)), (q.y - 0.5) * l.height);
    }
    let away = target_ - at;
    let d2 = dot(away, away);
    let d = sqrt(d2);
    let to = away / d;
    if (l.kind == 1u) {
      let c = cross(l.u, l.v);
      area = length(c);
      facing = max(0.0, dot(-to, c / area));
    } else if (l.kind == 2u) {
      facing = max(0.0, dot(-to, normalize(vec3f(target_.xy - l.at.xy, 0.25 * l.radius))));
      area = 2.0 * PI * l.radius * l.height;
    }
    var received = 1.0 / (4.0 * PI);
    if (solid) { received = max(0.0, dot(n, to)) / PI; }
    let amount = received * facing * area / max(d2, 0.05);
    if (amount <= 0.0) { continue; }
    // A lamp too faint here to be worth a ray each time is tried now and then, and counts for more.
    let share = weight * strength * amount;
    let worth = select(min(1.0, max(share.r, max(share.g, share.b)) / FAINT), 1.0, probing);
    if (r.y >= worth) { continue; }
    let from_ = at + n * 1e-3;
    if (arrivingStraight) { arriving = to; }
    if (blocked(from_, to, d - 0.015)) { continue; }
    add(l.layer, share / worth * throughPane(from_, to, d));
  }
}

// ---- What a surface is painted with ----

struct Paint { colour: vec3f, glows: bool }

fn paintAt(m: Material, at: vec3f, n: vec3f) -> Paint {
  let plain = Paint(m.colour, m.power > 0.0 && m.on == 0u);
  var uv = vec2f(-1.0);
  switch m.on {
    case 1u: { if (n.x > 0.9) { uv = vec2f((m.at.x - at.y) * 16.0, (m.at.y - at.z / STEP) * 8.0); } }
    case 2u: { if (n.y > 0.9) { uv = vec2f((at.x - m.at.x) * 16.0, (m.at.y - at.z / STEP) * 8.0); } }
    case 3u: { if (n.z > 0.7) { uv = (at.xy - m.at.xy) * 16.0; } }
    default: {}
  }
  let p = vec2i(floor(uv));
  if (p.x < 0 || p.y < 0 || p.x >= i32(m.decal.y) || p.y >= i32(m.decal.z)) { return plain; }
  let t = texels[m.decal.x + u32(p.y) * m.decal.y + u32(p.x)];
  if (t == 0u) { return plain; }
  return Paint(unpack(t), (t >> 24u) == 2u);
}

// ---- One path ----

fn hemisphere(n: vec3f) -> vec3f {
  let r = random();
  let z = r.x * 2.0 - 1.0; let a = r.y * 2.0 * PI;
  return normalize(n * 1.001 + vec3f(sqrt(1.0 - z * z) * vec2f(cos(a), sin(a)), z));
}

@compute @workgroup_size(8, 8)
fn trace(@builtin(global_invocation_id) within: vec3u) {
  let id = within.xy + vec2u(frame.corner);
  if (id.x >= WIDE || id.y >= HIGH) { return; }
  pixel = vec2i(id);
  slot = (id.y * WIDE + id.x) * LAYERS;
  draws = 0u;
  turnTaken = frame.sample;

  // The room turns about its middle, which stays put on the screen.
  let middle = FLOOR * 0.5;
  let across = (f32(id.x) + 0.5 - frame.origin.x) / 16.0 - (middle.x - middle.y);
  let down = (f32(id.y) + 0.5 - frame.origin.y) / 8.0 - (middle.x + middle.y);
  var rd = TOWARDS_SCENE / length(TOWARDS_SCENE);
  var ro = turned(vec3f((down + across) * 0.5, (down - across) * 0.5, 0.0) - rd * CAMERA) + vec3f(middle, 0.0);
  rd = turned(rd);
  let out = turned(vec3f(1.0, 1.0, 0.0)).xy;
  // Beyond the room's outline there's only backdrop, so there's nothing to trace.
  let cutout = slab(vec3f(select(vec2f(0.0), vec2f(-0.25), out > vec2f(0.0)), -0.5 * STEP), vec3f(FLOOR + select(vec2f(0.2), vec2f(0.0), out > vec2f(0.0)), WALL), ro, 1.0 / rd);
  let bay = slab(vec3f(-BAY.x, BAY.y, -0.5 * STEP), vec3f(0.0, BAY.z, WALL), ro, 1.0 / rd);
  if (cutout.x > cutout.y && (BAY.y == BAY.z || bay.x > bay.y)) {
    surfaces[slot / LAYERS].place = BACKDROP;
    return;
  }
  var skipped = 0.0;
  let room = slab(vec3f(0.0), vec3f(FLOOR, WALL), ro, 1.0 / rd);
  if (room.x < room.y) { skipped = room.x - 1e-3; ro += rd * skipped; }

  // Bend the view where it passes through wet glass.
  var hit = closest(ro, rd, true);
  let pane = onPane(ro, rd);
  if (pane.w < hit.t) {
    let e = 0.02;
    let bend = vec2f(water(pane.yz + vec2f(e, 0.0)) - water(pane.yz - vec2f(e, 0.0)), water(pane.yz + vec2f(0.0, e)) - water(pane.yz - vec2f(0.0, e))) / (2.0 * e);
    ro = pane.xyz;
    rd = normalize(rd + vec3f(0.0, clamp(bend, vec2f(-4.0), vec2f(4.0)) * 0.1 * RAIN));
    ro += rd * 0.01;
    // Depth beyond the glass is counted from the glass, which is what inks the blind's slats.
    skipped = 0.0;
    hit = closest(ro, rd, true);
  }

  let seen = ro + rd * min(hit.t, 100.0);
  let outdoors = seen.x < -0.05 - select(0.25, BAY.x, seen.y > BAY.y && seen.y < BAY.z) || (seen.y < -0.3 && (seen.x < HALL.x || seen.x > HALL.y || seen.y < HALL.z));
  let place = select(select(INDOORS, OUTDOORS, outdoors), PERSON, hit.t < FAR && (prims[hit.prim].kind & FIGURE) != 0u);
  surfaces[slot / LAYERS] = Surface(select(hit.prim, NOTHING, hit.t >= FAR), hit.t + skipped, 0u, 0u, -1.0, place, 0u);

  // Haze in the room, lit by whatever shines through it.
  let span = slab(vec3f(0.0), vec3f(FLOOR, WALL), ro, 1.0 / rd);
  let near = max(span.x, 0.0); let far = min(span.y, hit.t);
  if (far > near) { gather(ro + rd * mix(near, far, random().x), vec3f(0.0), vec3f((far - near) * HAZE), false); }

  bounces(ro, rd, hit, 0u);
  // How many samples this pixel has had is kept with the light that's never baked.
  light[slot + PASSING].w += 1.0;
}

// Fills one probe: the light reaching a person-sized patch of air, from every direction.
// One spot alone might happen to sit in a single stripe of light from the blind.
@compute @workgroup_size(64)
fn probe(@builtin(global_invocation_id) id: vec3u) {
  let across = u32(FLOOR.x); let floor_ = across * u32(FLOOR.y);
  if (id.x >= floor_ * PROBE_HEIGHTS) { return; }
  let spot = id.x % floor_;
  let middle = vec3f(vec2f(vec2u(spot % across, spot / across)) + 0.5, probeHeights[id.x / floor_] * STEP);
  pixel = vec2i(i32(id.x), 1000);
  // Its samples are shared out between several at work side by side, each with its own total.
  slot = ((id.y * floor_ + spot) * PROBE_HEIGHTS + id.x / floor_) * LAYERS * PROBE_COLOURS;
  probing = true;
  onCard = true;
  for (var i = id.y; i < PROBE_SAMPLES; i += PROBE_SHARES) {
    draws = 0u;
    turnTaken = frame.sample * PROBE_SAMPLES + i;
    let at = middle + (vec3f(random(), random().x) - 0.5) * 0.45;
    gather(at, vec3f(0.0), vec3f(1.0), true);
    let r = random();
    let z = r.x * 2.0 - 1.0; let a = r.y * 2.0 * PI;
    arriving = vec3f(sqrt(1.0 - z * z) * vec2f(cos(a), sin(a)), z);
    // Lamps themselves were counted just now, so only what they light counts here.
    bounces(at, arriving, Hit(FAR, 0u), 1u);
    // The lit air between here and the camera, just as \`trace\` has it.
    let far = -slab(vec3f(0.0), vec3f(FLOOR, WALL), at, 1.0 / TOWARDS_SCENE).x;
    hazy = true;
    gather(at - TOWARDS_SCENE * far * random().x, vec3f(0.0), vec3f(far * HAZE), false);
    hazy = false;
  }
}

// How much of each main lamp can be seen from one point of a fine grid through the room.
@compute @workgroup_size(64)
fn sight(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= sightSize.xy) || id.z >= sightSize.z) { return; }
  let at = (vec3f(id) + 0.5) / vec3f(sightSize) * vec3f(FLOOR, SIGHT_STEPS * STEP);
  let index = (id.z * sightSize.y + id.y) * sightSize.x + id.x;
  pixel = vec2i(i32(index), 2000);
  onCard = true;
  let here = 1u << roomOf(at.xy);
  for (var s = 0u; s < SIGHT_SAMPLES; s++) {
    draws = 0u;
    turnTaken = frame.sample * SIGHT_SAMPLES + s;
    for (var i = 0u; i < frame.lightCount; i++) {
      let l = lights[i];
      if ((l.casts & here) == 0u) { continue; }
      let q = random();
      let away = l.at + select(vec3f(0.0), l.u * q.x + l.v * q.y, l.kind == 1u) - at;
      let d = length(away);
      if (!blocked(at, away / d, d - 0.1)) { light[index * LAYERS + l.layer].x += throughPane(at, away / d, d); }
    }
  }
}

// Follows a path from surface to surface. The first hit is given, unless \`first\` is past it.
fn bounces(start: vec3f, way: vec3f, seen: Hit, first: u32) {
  var ro = start; var rd = way; var hit = seen; var weight = vec3f(1.0);
  var direct = first == 0u;
  for (var bounce = first; bounce < 4u; bounce++) {
    if (bounce > 0u) { hit = closest(ro, rd, false); onCard = false; }
    if (hit.t >= FAR) {
      if (bounce > 0u) { add(SKY, weight * mix(vec3f(0.05, 0.045, 0.1), vec3f(0.03, 0.06, 0.16), clamp(rd.z, 0.0, 1.0))); }
      return;
    }
    let p = prims[hit.prim];
    let at = ro + rd * hit.t;
    var n = normalOf(p, at, rd);
    if (dot(n, rd) > 0.0) { n = -n; }
    if (bounce == 0u) { surfaces[slot / LAYERS].face = faceOf(p, n); surfaces[slot / LAYERS].normal = pack4x8snorm(vec4f(n, 0.0)); }
    let m = materials[p.mat];
    var paint = paintAt(m, at, n);
    if ((p.kind & (CUTAWAY | PARTITION)) == CUTAWAY && p.lo.z < 1.0 && abs(n.z) < 0.5) {
      // The two bare walls borrow the others' panelling.
      let h = floor(at.z / STEP * 8.0);
      let c = select(select(select(0x867250u, 0xb4986au, h > 23.0), 0xc8642cu, h > 19.0 && h < 23.0), 0x4a2c22u, h < 3.0);
      paint.colour = unpack(c);
    }
    if ((p.kind & CARD) != 0u) {
      let t = cardTexel(p, at, 0u);
      paint = Paint(unpack(t), (t >> 24u) == 2u);
      onCard = true;
    }
    if (bounce == 0u) { surfaces[slot / LAYERS].grain = grainAt(p, m.decal.w, at, n); }
    if (bounce == 0u) { surfaces[slot / LAYERS].paint = pack4x8unorm(vec4f(paint.colour, 1.0)); }
    if (direct && paint.glows) { add(m.layer, weight * paint.colour * m.power); }
    // Puddles: the road's surface is never quite level.
    if (at.x < ROAD && n.z > 0.9) {
      let q = at.xy * vec2f(2.2, 5.0);
      n = normalize(vec3f(vec2f(sin(q.x * 3.1 + sin(q.y * 1.7) * 2.0), sin(q.y * 2.3 + sin(q.x * 2.9))) * 0.022, 1.0));
    }
    let shine = m.gloss + (1.0 - m.gloss) * pow(1.0 - max(0.0, -dot(rd, n)), 5.0) * step(0.001, m.gloss);
    if (random().x < shine) {
      rd = normalize(reflect(rd, n) + (hemisphere(n) - n) * m.rough);
      if (dot(rd, n) <= 0.0) { return; }
      direct = true;
    } else {
      weight *= paint.colour;
      straight = bounce == 0u;
      gather(at, n, weight, false);
      straight = false;
      rd = hemisphere(n);
      direct = false;
    }
    ro = at + n * 1e-3;
  }
}
`;async function pp(e){let t=e.build([]),n=Object.keys(t.through).length?[JSON.stringify(t.through),e.build([],{},!0).prims]:[],r=[uu(e),cd,fp,t.prims,t.materials,t.texels,t.lights,...n],i=await crypto.subtle.digest(`SHA-256`,await new Blob(r).arrayBuffer());return[...new Uint8Array(i)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function mp(e,t,n){let r=await fetch(e.plate);if(!r.ok)throw Error(`nothing baked here (${r.status}): run \`just bake\``);let i=sd(new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer())),a=await du(),o=await rf(a,e,i,e.build([],null),n),s=await lp(a,e,t,o.light,o.surfaces);return{note:i.scene===await pp(e)?void 0:"The room has changed since it was baked: run `just bake`",resize(e){o.resize(e),s.resize(e,o.light,o.surfaces)},show(t,n,r,i,c){let l=a.createCommandEncoder();o.compose(l,{...t,off:ep(i.mains,r)?[]:e.mains},n),s.draw(l,1,r,i,n,c),a.queue.submit([l.finish()])},stop(){a.destroy()}}}var hp=.7,gp=1/16;function _p({at:{x:e,y:t},way:n}){let r=null;return{step(i,a,o){let s=Math.max(Math.abs(a.x-e-.5),Math.abs(a.y-t-.5));if(r===null&&o&&s<=1&&(r=i),r===null)return{busy:!1,holding:!1,open:!1,moved:s<.5?{x:gp,y:gp}:{x:0,y:0}};let c=i-r,l=Math.min(1,Math.max(0,c/hp)),u=Math.round(l*l*(3-2*l)*8)/8;return{busy:c<4.2,holding:c>=1.2&&c<4.2,open:!0,moved:{x:n.x*u,y:n.y*u}}}}}var em=[null,0xfff2cc,854808];function tm(e,t,{x:n,y:r,width:i,height:a}){let o=e=>`${e/t.width*100}%`,s=e=>`${e/t.height*100}%`;Object.assign(e.style,{left:o(n-t.x),top:s(r-t.y),width:o(i),height:s(a)})}function nm({cage:e,line:t,origin:n}){let r=l(t??[``]),i=u(r,em),a=p(e.x+.5,e.y+.5,0,n),o=e=>tm(i,e,{x:a.sx-r.tip.u,y:a.sy-_e.height-1-r.tip.v,width:r.width,height:r.height});return o({x:0,y:0,width:384,height:216}),{canvas:i,silent:!t,move:o}}function rm({x:e,y:t},{x:n,y:r},i){let a=i*Math.PI/2,o=Math.cos(a),s=Math.sin(a),c=e-n/2,l=t-r/2;return{x:n/2+c*o+l*s,y:r/2-c*s+l*o}}function im(e,t,n,r){let i=le(),a=ue(),o={width:0,height:0};return(s,c,l,u=0)=>{let d=t=>{let{x:n,y:r}=rm(t,e.size,u);return p(n,r,0,e.origin)},{x0:f,x1:m,y0:h,y1:g}=e.rooms[ss(e.rooms,s)],_={x:(f+m)/2,y:(h+g)/2},v=u%1?d(_):i(d(_),c),y=d(s),[b,x]=ae(l.scale,e.picture),{from:S,to:ee,share:te}=a(l.scale,Math.min(x,Math.max(b,l.scale+l.zoom)),c),C=t=>{let n=oe(l.scale,t),{x:r,y:i}=se(ce(v,y,n),e.picture,l.pan,n);return{size:n,x:r,y:i,width:384*l.scale/t,height:216*l.scale/t}},w=C(S),T=C(ee),E=S<ee&&te<1?w:T,ne=(e,t)=>e+(t-e)*te,re={x:ne(w.x,T.x),y:ne(w.y,T.y),width:ne(w.width,T.width),height:ne(w.height,T.height)};return(E.size.width!==o.width||E.size.height!==o.height)&&r(o=E.size),tm(t,re,{x:E.x,y:E.y,...o}),n.move(re),{x:E.x,y:E.y}}}var am=async(e,t)=>{let{figures:n,act:r}=sl(e),i=document.createElement(`canvas`),a=nm(e);t.append(i,a.canvas);let o=await mp(e,i,n),s=cs(e.cage),c=me(cs(e.cage)),l=e.hidden&&_p(e.hidden),u=eu(e.size,e.build([],{})),d,f=cs(e.cage),p=!1,m=(t,{way:n,looks:r})=>{let{hidden:i}=e,a=[e.rebecca,...e.others??[]].filter(e=>e!==void 0),o=e=>a.some(t=>t.x===e.x&&t.y===e.y)||p&&e.x===i.at.x&&e.y===i.at.y,s=l?.step(t,f,r!==(d??=r));d=r,p=!!s?.open;let m=c.step(t,s?.busy?null:n,(e,t)=>!o({x:e.x+t.x,y:e.y+t.y})&&u(e,t));f={x:m.x,y:m.y};let h=s?.busy?{right:!1,away:!1,holding:s.holding,...s.holding?{}:{gone:0,pushing:!0}}:{};return{errand:{...m,...h},moved:s?{[i.piece]:s.moved}:{}}},h=(t,{mains:n})=>{let r=n.on?t:Math.min(t,n.since??0);return Object.fromEntries(Object.entries(e.used??{}).map(([e,t])=>[e,t(r)]))},g=im(e,i,a,o.resize);return{note:o.note,draw(t,n){let{errand:i=void 0,moved:c={}}=n.walk?{}:m(t,n),{people:l,beam:u}=r(t,n,i),d=ll(l),f=g(l[0],t,n);s=l[0];let p=cs(e.cage),_=l[0].x!==p.x||l[0].y!==p.y;a.canvas.hidden=a.silent||!(n.speech&&n.figures&&!n.walk&&!_),u&&d.push(gc(l[0]));let v=[...n.car===null?[]:lo(t-n.car),...u&&n.figures?[u]:[]];o.show({people:n.figures?l:[],glows:n.figures?d:[],beams:v,moved:{...h(t,n),...c},motes:n.dust?ml(e.dust??0,e.size,t):[]},f,t,n)},cage:()=>s,zooms:t=>ae(t,e.picture),settled:()=>!0,stop(){i.remove(),a.canvas.remove(),o.stop()}}},z=function(e,t,n={x0:0,x1:1/0,y0:0,y1:1/0}){let r=e.split(`
`).filter(e=>e.trim()),i=(r.length-1)/2,a=(r[0].length-1)/2;if(r.some(e=>e.length!==r[0].length)||i%1||a%1)throw Error(`The map's rows don't line up`);let o=[],s={layout:{across:a,down:i,right:[],below:[],left:[],top:[],outside:[],doors:o,hatch:t,hall:n},props:[],people:{},items:[]},c=(e,t)=>{if(e===`D`)return 4+o.push(t)-1;if(e===`P`)return 4+o.push({...t,press:!0})-1;let n={" ":0,"|":1,"-":1,"+":1,"=":2}[e];if(n===void 0)throw Error(`There's no such edge as "${e}"`);return n};for(let e=0;e<i;e++)s.layout.left.push(r[2*e+1][0]===`)`?3:c(r[2*e+1][0],{x:-1,y:e}));for(let e=0;e<a;e++)s.layout.top.push(c(r[0][2*e+1],{x:e,y:-1}));for(let e=0;e<i;e++)for(let t=0;t<a;t++){let n=r[2*e+1][2*t+1];if(s.layout.right.push(c(r[2*e+1][2*t+2],{x:t,y:e})),s.layout.below.push(c(r[2*e+2][2*t+1],{x:t,y:e})),s.layout.outside.push(n===`#`),n in m)s.props.push({x:t,y:e,kind:n});else if(n in g)s.people[g[n]]={x:t,y:e};else if(n in h){let[r,i]=h[n];s.props.push({x:t,y:e,kind:r}),s.items.push({x:t,y:e,item:i})}else if(n!==`.`&&n!==`#`)throw Error(`There's no such thing as "${n}"`)}return s}(`
+------------------ - -----=------+
|O . E E E E Z . .|3 .|W a R B B B|
|                 |   |           |
|. . . . . . r . .|1 2|. . . B B B|
|                 |   |           |
). . . . . . . . .|. .|. . . B B B=
|                 |   |           |
)5 . . C . c . . . . .D. . . . . .=
|                 |   |           |
). . . . . . . V V|. .|. . . . . .|
|                 |   |           |
). . . S S . . . .|. .|. . s . . .|
|                 |   |           |
|. . . . . . . . .|. .|Q Q Q Q G R|
|                 |   +-----------|
|J . . . G C . . .|. .|. u o U U .|
+------ ----------+   |           |
|. . . . . F . . .|b .D. . . U U .=
|                 |   |           |
|K . . . . . . . .|. .|. . . . . m|
|                 |   +-----------|
=K . T T . j g . . . .|. . . . . .|
|                 |   |           |
=K . . . . . . . .|. .D. . . B B .=
|                 |   |           |
|K . . . . . . . .|. .|. . . B B .=
|                 |   |           |
|K . . . . . . . .|. .|W . . . . .|
+----------P------+   +-----------|
|. . X . L . W . v|. .|. . . . . W|
|                 |   |           |
=. . . . L . C . .|. .|. . . . . .|
|                 |   |           |
=. C . Y L . . . .D. .D. . . B B .=
|                 |   |           |
|. . . . . . . B B|. .|. . . B B .|
|                 |   |           |
|. . . . L . p B B|. .|. . . . . .|
+---------------------------------+
`,{x:1,y:16},{x0:9,x1:10,y0:0,y1:18}),B={x:z.layout.across,y:z.layout.down,wall:9},V=.25,om={kitchen:8,rebeccas:14,bathroom:7,johns:10,cages:14},sm=[{x0:0,x1:9,y0:0,y1:8},{x0:0,x1:9,y0:8,y1:14},{x0:9,x1:11,y0:0,y1:B.y},{x0:11,x1:17,y0:0,y1:7},{x0:11,x1:17,y0:7,y1:10},{x0:11,x1:17,y0:10,y1:14},{x0:11,x1:17,y0:14,y1:B.y},{x0:0,x1:9,y0:14,y1:B.y}],H={depth:1.5,y0:1.75,y1:6.25},U={z0:2.2,z1:8.2},cm=0xffa000,W=13156e3,G=0xb8b098,lm=8156254,um=(e,t=5141096)=>{let n=B.wall*8-1-e;return n<7?n===6||n===0?lm:G:n===56?lm:n===57?G:n>57?W:t},dm=([e,t],n,r,[i,a])=>({colour:i,grain:`wood`,gloss:.03,rough:.4,decal:{on:`top`,at:[e,t],width:n*16,height:r*16,paint:(e,n)=>{let r=Math.floor(n/5),o=Math.floor(L(r,t)*60);return n%5==0||(e+o)%62==0?1840146:L(r,Math.floor((e+o)/62))>.5?i:a}}});function fm(e,t,n,r,i=0){e.box(t-.2,t,0,.1,i,r+.35,G,.03),e.box(n,n+.2,0,.1,i,r+.35,G,.03),e.box(t-.2,n+.2,0,.12,r,r+.35,G,.03)}function pm(e,t){let{across:n,down:r,right:i,below:a}=z.layout;for(let a=1;a<n;a++)_m(e,`x`,a,Array.from({length:r},(e,t)=>i[t*n+a-1]),t);for(let i=1;i<r;i++)_m(e,`y`,i,Array.from({length:n},(e,t)=>a[(i-1)*n+t]),t)}var mm=()=>Array.from({length:B.y},(e,t)=>z.layout.right[t*B.x+B.x-1]===2),hm=.125,gm=e=>e>=4&&!!z.layout.doors[e-4].press;function _m(e,t,n,r,i){let a=(r,i,a,o,s,c)=>t===`x`?e.box(n,n+V,r,i,a,o,s,0,c):e.box(r,i,n,n+V,a,o,s,0,c),o=r.map(e=>e===1||gm(e)),s=e=>e>=0&&e<r.length&&!o[e]&&(r[e]!==0||!!o[e-1]&&!!o[e+1]);for(let e=0;e<r.length;e++){if(s(e)&&a(e-hm,e+1+hm,6.2,B.wall,i,`partition`),!o[e]||o[e-1])continue;let n=e;for(;o[n];)n++;let r=s(e-1)?e+hm:e>0&&t===`y`?e+V:e,c=s(n)?n-hm:n;a(r,c,0,B.wall,i,`partition`),a(r,c,0,.9,G,`all`)}r.forEach((t,r)=>{gm(t)&&eh(e,n,r)})}function eh(e,t,n){e.box(n+.02,n+.98,t+V,t+V+.04,0,.9,{colour:7098432,grain:`wood`,decal:{on:`y`,at:[n+.02,.9],width:15,height:7,paint:e=>e===7?1839632:e===0||e===14?4995116:null}})}var th={colour:0xd0ccc0,gloss:.18,rough:.08},nh=6356848;function rh(e,t){e.box(11,B.x,7,10,-.5,0,{colour:0xa8a8a0,decal:{on:`top`,at:[11,7],width:96,height:48,paint:(e,t)=>e%8==0||t%8==0?6052956:(e>>3)+(t>>3)&1?0xa8a8a0:1842212},gloss:.1,rough:.12}),e.box(14.04,15.96,7.375,8.6,0,1.75,{...th,decal:{on:`top`,at:[14.2,7.5625],width:26,height:13,paint:(e,t)=>e===0||t===0||e===25||t===12?8946812:2905176}},.06),t||ih(e),e.box(13.2,13.8,7.3,7.6,1.5,2.75,th,.04),e.cone(13.5,7.9,0,1.05,.15,.24,th),e.ball(13.5,7.92,1.1,.27,.34,.06,2891812),e.cone(12.4,7.6,0,1.8,.1,.09,th),e.box(12.05,12.75,7.3,7.9,1.8,2.2,{...th,decal:{on:`top`,at:[12.175,7.4375],width:7,height:6,paint:()=>9211016}},.05),t||(e.through(`cabinet`,()=>{e.box(16.12,16.88,9.4,9.9,0,4.9,{...th,decal:{on:`y`,at:[16.12,4.9],width:12,height:39,paint:(e,t)=>{let n=Math.abs(e-5.5),r=Math.abs(t-9);return n<1&&r<4||r<1.5&&n<3?0xd02020:t===19||e===1&&t>22&&t<27?8420468:null}}})}),e.box(14.4,15.5,9,9.6,0,.1,{colour:0xa84870,grain:`carpet`}),e.ball(13.3,9.4,.06,.36,.24,.06,3959952),e.lights.push({kind:`panel`,layer:`kitchen`,at:[13.2,8.4,8.6],u:[0,.4,0],v:[.4,0,0],colour:0xc8e0f0,power:140,unseen:!0,casts:[4]}))}function ih(e){e.box(14.625,15.98,7.3,8.7,1.75,1.9,{colour:0x9a7a54,grain:`wood`});let t=e=>({colour:e,glow:{layer:`fairy`,power:2.2},gloss:.2,rough:.05});e.ball(14.95,7.7,2.35,.17,.17,.17,t(nh)),e.cone(14.95,7.7,2.6,3.3,.05,.05,0xa8c8b8),e.cone(15.4,8.2,1.9,2.7,.17,.05,t(4249792)),e.cone(15.78,7.75,1.9,2.6,.08,.08,t(0xd0ff50)),e.rod([14.95,7.7,3.3],[15.8,7.75,3],.025,0xa8c8b8),e.rod([15.3,7.5,1.9],[15.3,7.5,3.8],.025,7369848),e.rod([15.3,7.5,3.1],[14.95,7.7,3.1],.02,7369848),e.box(14.7,14.95,8.2,8.45,1.9,2.25,0xe8e4d8),e.lights.push({kind:`ball`,layer:`fairy`,at:[15.35,7.95,3.5],radius:.16,colour:nh,power:34,casts:[4]})}var ah={x0:13,x1:14.75,z0:3,z1:7.5};function oh(e,t){e.box(11,B.x,0,7,-.5,0,{colour:4998240,grain:`carpet`,...t&&{decal:{on:`top`,at:[11,0],width:96,height:112,paint:(e,n)=>t(`carpet`,e,n,4998240)}}});let n={colour:W,grain:`wall`,gloss:.03,rough:.5,decal:{on:`y`,at:[11,B.wall],width:96,height:72,paint:(e,n)=>{let r=sh(e-64,n-18,17,22,(e,t)=>{let n=Math.hypot(e-8,t-11),r=n-Math.atan2(t-11,e-8)/(2*Math.PI)*3.4;return n<8&&(r%3.4+3.4)%3.4<1.3?0xf0e8d4:0xb02030}),i=sh(e-79,n-24,14,19,(e,t)=>t<4?1578008:(e+t)%6<3?0xe0b030:1578008),a=r??i??um(n,3947620);return t?t(`bedroom`,e,n,a):a}}},r=ah;if(e.box(11,r.x0,-V,0,0,B.wall,n),e.box(r.x1,B.x,-V,0,0,B.wall,n),e.box(r.x0,r.x1,-V,0,0,r.z0,n),e.box(r.x0,r.x1,-V,0,r.z1,B.wall,n),e.box(11,B.x,-V,0,-.5,0,W),fm(e,r.x0,r.x1,r.z1,r.z0),e.box(r.x0-.2,r.x1+.2,0,.2,r.z0-.2,r.z0,G,.03),e.box(r.x0,r.x1,-.16,-.08,5.1,5.4,G),e.box((r.x0+r.x1)/2-.05,(r.x0+r.x1)/2+.05,-.16,-.08,r.z0,r.z1,G),t)return;e.box(r.x1-.55,r.x1+.1,.03,.12,2.2,7.6,{colour:8139856,decal:{on:`y`,at:[r.x1-.55,7.6],width:11,height:44,paint:e=>e%3==0?4987956:null}}),ch(e),e.box(14.25,16.75,.5,2.625,0,.45,{colour:9071172,grain:`wood`,decal:{on:`y`,at:[14.25,.45],width:40,height:4,paint:e=>e%13>3&&e%13<11?1314836:null}}),e.box(14.25,16.75,.5,2.625,.45,1.15,0xb8b0a0,.08),e.box(14.2,16.05,.65,2.72,.8,1.55,{colour:2906232,decal:{on:`top`,at:[14.2,.65],width:30,height:34,paint:(e,t)=>e%10<2||t%10<2?0xc0b890:null}},.15),e.box(16.1,16.7,.65,1.5,1.05,1.7,0xd0c8b4,.14),e.box(16.15,16.68,1.65,2.45,1.05,1.6,0xa85068,.14),e.cone(12.5,.5,0,.2,.26,.2,3942432),e.cone(12.5,.5,.2,5,.035,.035,3942432);for(let[t,n]of[[.2,0],[-.2,0],[0,.2],[0,-.2]])e.rod([12.5,.5,4.6],[12.5+t,.5+n,5],.03,3942432);e.ball(12.52,.62,3.9,.27,.19,.24,{colour:5008448,gloss:.1,rough:.3}),e.ball(12.52,.64,3.1,.26,.18,.3,{colour:5008448,gloss:.1,rough:.3}),e.box(12.3,12.74,.52,.84,2.35,2.6,2370592,.03);for(let[t,n,r,i,a]of[[12.7,1.5,.42,.3,2368046],[12.4,1.85,.3,.32,9449552],[13,1.95,.32,.22,4216904]])e.ball(t,n,.08,r,i,.06,a);e.box(11.625,14.375,6.05,6.925,1.625,1.8125,{colour:0xa89878,grain:`wood`});for(let t of[11.75,14.25])for(let n of[6.15,6.8])e.rod([t,n,0],[t,n,1.65],.035,4863014);for(let t of[11.75,13.375])e.box(t,t+.875,6.1125,6.8,1.8125,2.1,{colour:9211028,gloss:.15,rough:.2,decal:{on:`top`,at:[t,6.1125],width:14,height:11,paint:(e,t)=>{let n=Math.hypot(e-5,t-5);return n<1.3?0xd84040:n<5?Math.floor(n)%2?1578524:2499628:e===11&&t<8?0xe8e8e8:null}}});e.box(12.6875,13.3125,6.1125,6.8,1.8125,2.15,{...R,glow:{layer:`deck`,power:2.4},decal:{on:`top`,at:[12.6875,6.1125],width:10,height:11,paint:(e,t)=>t<5&&(e===4||e===6)?{glow:t<2?0xff4020:5308272}:t>6&&e%3==1?0xb0b0b0:null}}),e.through(`speakers`,()=>{for(let t of[0,1.8])e.box(15.06,15.94,6.12,6.88,t,t+1.75,{colour:2894384,decal:{on:`y`,at:[15.06,t+1.75],width:14,height:14,paint:(e,t)=>{let n=Math.hypot(e-6.5,t-8.5);return n<1.5?9208952:n<4.6?n>3.6?1315350:5525596:Math.hypot(e-6.5,t-2)<1.6?5525596:null}}})});let i=[0xd8c8a0,7611440,2639992,2105384,0xd0a030,4218952,0xe0dcd0,9056352];for(let[t,n]of[[16.06,6.14],[16.52,6.14],[13.06,.1]])e.box(t,t+.4375,n,n+.75,0,.9,{colour:0x9a7848,decal:{on:`top`,at:[t,n],width:7,height:12,paint:(e,n)=>e>0&&e<6&&n>0&&n<11?i[Math.floor(L(n,t)*8)]:null}});e.cone(16.5,6.5,.9,1.4,.05,.05,2891808),e.cone(16.5,6.5,1.4,2.4,.3,.17,{colour:0xffb060,glow:{layer:`lamp`,power:2}},!0),e.lights.push({kind:`ball`,layer:`lamp`,at:[16.5,6.5,1.85],radius:.08,colour:0xf0a050,power:170}),e.lights.push({kind:`ball`,layer:`lamp`,at:[13.7,5.9,5],radius:.09,colour:0xf0b070,power:110,unseen:!0,casts:[3]}),e.box(13.52,13.96,.35,.9,0,1.1,0xa83030),e.cone(13.74,.62,1.1,1.4,.13,.08,0xb0b0b0),e.cone(13.74,.62,1.4,2.5,.12,.07,{colour:0xff50a8,glow:{layer:`kitchen`,power:5}}),e.lights.push({kind:`ball`,layer:`kitchen`,at:[13.8,.86,2],radius:.1,colour:0xff3c98,power:170,casts:[3]})}function sh(e,t,n,r,i){return e<0||t<0||e>=n||t>=r?void 0:e===0||t===0||e===n-1||t===r-1?0xd8d0b8:i(e,t)}function ch(e){e.box(9.2,30,-20,-.7,-9.6,-9,{colour:2108444,grain:`carpet`}),e.box(-1,9.2,-20,-2.7,-9.6,-9,{colour:2108444,grain:`carpet`}),e.box(5,8,-9,-6.5,-9,-6,{colour:4997692,grain:`wall`}),e.box(-1,30,-20.5,-20,-9,18,{colour:4997692}),e.lights.push({kind:`ball`,layer:`cyan`,at:[15.6,-4,15],radius:.12,colour:cm,power:3e3,casts:[3]})}var K={x:11.7,y:.95,width:38,height:54};function lh(e,t){let{width:n,height:r}=K,i=0x9c2c30,a=2372700,o=0xd0c4a0,s=0xb88440;if(t<1||t>r-2)return e%2?o:null;let c=Math.abs(e-(n-1)/2),l=Math.abs(t-(r-1)/2),u=Math.min(n/2-c,r/2-1-l);if(u<1)return a;if(u<2)return o;if(u<6){let e=(n/2-c<r/2-1-l?Math.floor(l):Math.floor(c))%6;return Math.abs(e-2.5)+Math.abs(u-4)<1.6?s:e===5?5008484:a}if(u<7)return o;let d=c/10+l/16+.07*Math.cos(Math.atan2(l,c)*8);return d<.22?o:d<.42?i:d<.5?s:d<.86?(Math.floor(c)+Math.floor(l))%5==0?6061200:a:d<1?o:c<2-Math.abs(l-18.5)*.6?s:(n/2-7-c)/7+(r/2-8-l)/10<1?(Math.floor(c)+Math.floor(l))%4==0?s:a:Math.floor(c)%4==1&&Math.floor(l)%4==2?13138e3:i}function uh(e,t=!1){let n=om.cages,r=B.y;if(e.box(11,B.x,n,r,-.5,0,dm([11,n],B.x-11,r-n,[6573118,7362118])),t)return;e.box(K.x,K.x+K.width/16,n+K.y,n+K.y+K.height/16,0,.05,{colour:0x9c2c30,grain:`carpet`,decal:{on:`top`,at:[K.x,n+K.y],width:K.width,height:K.height,paint:lh}}),e.box(14.08,15.95,n+2.1,n+3.9,0,.6,0xa8a498,.08);let i={on:`top`,at:[14.05,n+2.3],width:20,height:27,paint:(e,t)=>Math.sin(e*.5+t*.3+2*Math.sin(t*.2))>.75?2634828:null};e.box(14.05,15.3,n+2.3,n+4,.35,.95,{colour:5006480,decal:i},.16),e.box(15.42,15.88,n+2.3,n+3.1,.5,1.05,0xb4b0a8,.14);let a=[0xe08030,0xd8c8a0,4218952,2639992,0xa83040,0xe0dcd0,2105384],o=(t,r,i)=>{for(let o=0;o<i;o++){let i=L(o,t+r)*.06;e.box(t,t+.26,n+r+i,n+r+i+.36,o*.2,o*.2+.18,a[Math.floor(L(o*3,t+r)*7)])}};for(let[e,t]of[[1.15,11],[1.6,7],[2.05,13],[2.95,5],[3.4,9],[3.85,4]])o(16.72,e,t);e.box(15.2,15.88,n+3.16,n+3.86,.55,1.1,{...R,glow:{layer:`deck`,power:1.8},decal:{on:`top`,at:[15.2,n+3.16],width:11,height:11,paint:(e,t)=>{let n=Math.min(Math.hypot(e-2.5,t-4),Math.hypot(e-8,t-4));return n<1?0xd0d0d0:n<2.8?8145964:t===9&&e>1&&e<5?{glow:0xffa030}:null}}});for(let[t,r,i,a]of[[11.4,.45,.3,.42],[11.85,.38,.42,.3],[12.4,.5,.3,.42],[12.9,.4,.42,.3],[14.25,1.35,.42,.3],[14.8,1.2,.3,.42]])e.box(t,t+i,n+r,n+r+a,0,.03,{colour:0xb8b4a4,decal:{on:`top`,at:[t,n+r],width:8,height:8,paint:(e,n)=>e>0&&n%2&&L(e,n+t)>.35?6052436:null}});e.cone(16.85,n+2.66,0,1.2,.1,.03,2368554),e.cone(16.85,n+2.66,1.2,2,.12,.07,{colour:0xffb868,glow:{layer:`lamp`,power:1.8}},!0),e.lights.push({kind:`ball`,layer:`lamp`,at:[13.6,n+2.7,5],radius:.1,colour:0xf0b878,power:330,unseen:!0,casts:[6]})}var q={x:9,y:8,wall:9},J={x0:.375,x1:1.5,z1:6.2},dh={x0:1.875,x1:5.625,y:.5},fh={x0:3,x1:4.5,z1:2.125},ph={x0:5.8,x1:6.95,y0:.1,y1:1,z0:.9,z1:3.5},Y={x:.5,y:.55,z0:4.3,z1:5.7},mh={x0:1.9,x1:6.1,y0:1.5,y1:4.7},hh=9073760;function gh(e,t){let n={colour:7096109,decal:{on:`top`,at:[-H.depth,0],width:(q.x+H.depth)*16,height:q.y*16,paint(e,n){let r=(e+.5)/16-H.depth,i=(n+.5)/16,a=Math.floor(n/5),o=Math.floor(L(a,3)*60),s=n%5==0||(e+o)%62==0?2890772:[8016436,7096109,8542522][Math.floor(L(a,Math.floor((e+o)/62))*3)];if(t)return t(`boards`,e,n,s);let c=Math.min(r-mh.x0,mh.x1-r,i-mh.y0,mh.y1-i);if(c>0){if(c<.07)return e%2?0xb8a888:5250080;if(c<.32)return(e+n)%6<2?0xa87840:5250080;let t=Math.abs(r*16%20-10),a=Math.abs(i*16%20-10);return t+a<4?0xb88848:t+a<8?2109504:8003624}return s}},grain:`wood`,gloss:.05,rough:.25};e.box(0,q.x,0,q.y,-.5,0,n),e.box(-H.depth,0,H.y0,H.y1,-.5,0,n);let r=(e,n,r)=>({colour:W,grain:`wall`,gloss:.03,rough:.5,decal:{on:e,at:[n,q.wall],width:r*16,height:q.wall*8,paint:(n,r)=>t?.(e===`x`?`left`:`right`,n,r,um(r))??um(r)}}),i=r(`y`,0,q.x);e.box(-V,J.x0,-V,0,0,q.wall,i),e.box(J.x0,J.x1,-V,0,J.z1,q.wall,i),e.box(J.x1,q.x,-V,0,0,q.wall,i);let a=[0xa03030,3684424,0xd8c8a0,2125928,0xa03880,4737112,0xd0a030,3164280,0xe0dcd0,5275704];e.box(J.x0,J.x1,-V,-.125,0,J.z1,{colour:2366492,decal:{on:`y`,at:[J.x0,J.z1],width:19,height:50,paint:(e,n)=>{if(t)return t(`press`,e,n,null);let r=Math.floor(n/10),i=Math.floor(e/2+r*3),o=9-n%10;return o>0&&o<5+Math.floor(L(i,r)*4)&&L(i,r+9)>.12?a[Math.floor(L(i,r+5)*10)]:null}}});for(let t=1.2;t<6;t+=1.25)e.box(J.x0,J.x1,-.125,.02,t,t+.1,G);fm(e,J.x0,J.x1,J.z1);let o=r(`x`,q.y,q.y);e.box(-V,0,-V,H.y0,0,q.wall,o),e.box(-V,0,H.y1,q.y,0,q.wall,o);let s=(e,t,n)=>({colour:G,decal:{on:e,at:[t,8.5],width:n,height:3,paint:e=>e%3==0?5919812:G}}),c=(t,n,r,i,a)=>{let o=a===`x`?[.2,0]:[0,.2],c=a===`x`?[.1,0]:[0,.1];e.box(t,n+o[0],r,i+o[1],8.5,q.wall,0xd0c8ac),e.box(t,n+c[0],r,i+c[1],8.15,8.5,s(a,a===`x`?i:t,Math.ceil((a===`x`?i-r:n-t)*16)))};c(0,0,0,H.y0,`x`),c(0,0,H.y1,q.y,`x`),c(0,dh.x0,0,0,`y`),c(dh.x0,dh.x1,dh.y,dh.y,`y`),c(dh.x1,q.x,0,0,`y`),e.box(-V,0,-V,q.y,-.5,0,W),e.box(0,q.x,-V,0,-.5,0,W)}function _h(e){let t=-H.depth-V,n=-H.depth,{y0:r,y1:i}=H,a=(r+i)/2,o={colour:G,decal:{on:`x`,at:[i,U.z0],width:(i-r)*16,height:18,paint:(e,t)=>{let n=e%18;return n>=3&&n<=14&&t>=3&&t<=12?n===3||n===14||t===3||t===12?6971984:0xa8a088:G}}};e.box(t,n,r-V,i+V,-.5,U.z0,o),e.box(t,n,r-V,i+V,U.z1,q.wall,W);for(let[o,s]of[[r-V,r+.2],[a-.14,a+.14],[i-.2,i+V]])e.box(t,n,o,s,U.z0,U.z1,G);e.box(n-.02,n+.2,r,i,U.z0-.15,U.z0+.05,G,.03),e.box(t+.05,t+.13,r,i,5.05,5.35,G);for(let n of[r+.2,a-.2,a+.14,i-.26])e.box(t+.05,t+.13,n,n+.06,U.z0,U.z1,G);for(let t of[r-V,i])e.box(n,-V,t,t+V,-.5,U.z0,G),e.box(n,-V,t,t+V,U.z1,q.wall,W),e.box(n,n+.2,t,t+V,U.z0,U.z1,G),e.box(-V-.2,-V,t,t+V,U.z0,U.z1,G),e.box(n,-V,t+.08,t+.16,5.05,5.35,G)}function eg(e,t){let n=dh,r=fh,i={colour:W,grain:`wall`,gloss:.03,rough:.5,decal:{on:`y`,at:[n.x0,q.wall],width:(n.x1-n.x0)*16,height:q.wall*8,paint:(e,n)=>t?.(`breast`,e,n,um(n))??um(n)}};e.box(n.x0,r.x0,0,n.y,0,q.wall,i),e.box(r.x1,n.x1,0,n.y,0,q.wall,i),e.box(r.x0,r.x1,0,n.y,r.z1,q.wall,i),e.box(r.x0,r.x1,0,.04,0,r.z1,789002);let a={colour:1855552,gloss:.2,rough:.1,decal:{on:`y`,at:[r.x0-.02,r.z1],width:24,height:20,paint:(e,t)=>e%4==0||t%4==0?796704:null}};e.box(r.x0,r.x0+.2,n.y,n.y+.06,0,r.z1,a),e.box(r.x1-.2,r.x1,n.y,n.y+.06,0,r.z1,a),e.box(r.x0,r.x1,n.y,n.y+.06,r.z1-.4,r.z1,a);for(let t of[r.x0-.32,r.x1])e.box(t,t+.32,n.y,n.y+.18,0,r.z1+.55,G,.03);if(e.box(r.x0-.32,r.x1+.32,n.y,n.y+.16,r.z1,r.z1+.55,G),e.box(r.x0-.5,r.x1+.5,n.y,n.y+.36,r.z1+.55,r.z1+.8,G,.03),e.box(r.x0-.5,r.x1+.5,n.y,n.y+.75,0,.1,{colour:2369582,gloss:.1,rough:.2}),t)return;e.box(3.22,4.28,.12,.55,.1,1.6,{colour:3813936,gloss:.15,rough:.2},.05);for(let[t,n]of[[.6,9],[1.2,.4]])e.rod([3.32,.6,t],[4.18,.6,t],.035,{colour:0xff5018,glow:{layer:`fairy`,power:n}});e.lights.push({kind:`panel`,layer:`fairy`,at:[3.3,.66,.45],u:[0,0,.8],v:[.95,0,0],colour:0xff5a1c,power:7,casts:[0]});let o=r.z1+.8;e.box(2.55,2.9,.55,.72,o,o+.42,{colour:2891808,decal:{on:`y`,at:[2.55,o+.42],width:6,height:4,paint:(e,t)=>e>0&&e<5&&t>0&&t<3?e===3&&t<2?1314844:0xe8e0c8:null}});for(let[t,n]of[[4.55,0xe86018],[4.75,0xe86018],[3.05,2646176]])e.cone(t,.66,o,o+.45,.075,.075,{colour:n,gloss:.2,rough:.1});e.cone(4.92,.66,o,o+.42,.05,.05,0xe8dcc0),e.box(3.5,3.85,.55,.8,o,o+.08,0xe8e4d8)}function tg(e){e.box(-16,-3.4,-16,20,-9.6,-9,{colour:1843248,gloss:.3,rough:.06}),e.box(-3.4,-V,-16,20,-9.4,-8.8,{colour:3421244,gloss:.06,rough:.2}),e.box(-7.6,-7,-16,20,-9,18,{colour:hh,decal:{on:`x`,at:[20,18],width:576,height:216,paint(e,t){let n=216-t;if(n<40)return n>34?2893348:2104352;let r=e%48,i=(n-40)%72;return r>12&&r<32&&i>14&&i<56?r===22||i===35?9077876:L(Math.floor(e/48),Math.floor((n-40)/72))>.7?{glow:8413248}:1053212:t%9==0||(e+Math.floor(t/9)*7)%16==0?3813936:4997692}},glow:{layer:`sky`,power:.25}}),ng(e,-3.875,-.75,`CHIPS`,0xff3068,`pink`),ng(e,-.625,2.5,`CHEMIST`,2678944,`cyan`)}function ng(e,t,i,a,o,s){let c=Math.round((i-t)*16),l=Math.floor((c-r(a))/2);e.box(-7,-6.875,t,i,-8.5,-5.25,{colour:o,glow:{layer:s,power:.1},decal:{on:`x`,at:[i,-5.25],width:c,height:26,paint:(e,t)=>e%28==0||t<1?1314844:{glow:t>18?5259304:0xc8a060}}}),e.box(-7,-6.75,t,i,-5,-3.75,{colour:1578016,glow:{layer:s,power:.6},decal:{on:`x`,at:[i,-3.75],width:c,height:10,paint:(e,t)=>n(a,e-l,t-2)?{glow:o}:1578016}})}function rg(e){let t=(t,n,r,i,a,o)=>{e.box(-7,-6.9,t,n,r,r+.4,{colour:cm,glow:{layer:i,power:3}}),e.lights.push({kind:`panel`,layer:i,at:[-6.88,t,r],u:[0,n-t,0],v:[0,0,.4],colour:cm,power:a,casts:o})};t(5.6,6.6,15.5,`pink`,5200,[0,1]),t(-1.6,-.6,14.5,`cyan`,3200,[0]),e.lights.push({kind:`panel`,layer:`kitchen`,at:[7.5,7.9,1.6],u:[1.4,-3,0],v:[0,0,2.2],colour:0xffb880,power:24,casts:[0]});let n=(Y.z0+Y.z1)/2;e.lights.push({kind:`ball`,layer:`lamp`,at:[Y.x,Y.y,n-.1],radius:.09,colour:0xf0e090,power:150,casts:[0]}),e.lights.push({kind:`shade`,layer:`lamp`,at:[Y.x,Y.y,n],radius:.36,height:Y.z1-Y.z0,colour:15782e3,power:1.1}),e.lights.push({kind:`panel`,layer:`telly`,at:[ph.x0+.1,ph.y1+.03,ph.z0+.7],u:[0,0,1.6],v:[.9,0,0],colour:0xffffff,power:7,casts:[0]}),e.lights.push({kind:`panel`,layer:`deck`,at:[7.75,4.74,2.3],u:[0,0,.9],v:[.6,0,0],colour:oc,power:1.4,casts:[0]})}function ig(e){let t={colour:2891808,gloss:.1,rough:.25};e.cone(Y.x,Y.y,0,.2,.26,.22,t),e.cone(Y.x,Y.y,.2,5,.032,.032,t),e.cone(Y.x,Y.y,Y.z0,Y.z1,.42,.24,{colour:16763e3,glow:{layer:`lamp`,power:2}},!0);let n=ph;e.box(n.x0+.05,n.x1-.05,.1,.95,0,n.z0,{colour:2642080,decal:{on:`y`,at:[n.x0+.05,n.z0],width:17,height:7,paint:(e,t)=>t>1&&t<5&&e%4>1?791592:null}}),cc(e,n.x0,n.x1,n.y0,n.y1,n.z0,n.z1,`telly`,2.1);let r={colour:8016436,grain:`wood`};for(let t of[4.4,6])e.box(dh.x1,7.1,0,.36,t,t+.14,r);let i=[0xd8c8a0,7611440,2639992,2105384,0xd0a030,4218952,0xe0dcd0,9056352];e.box(5.72,6.6,.02,.33,4.54,5.75,{colour:2105384,decal:{on:`y`,at:[5.72,5.75],width:14,height:10,paint:(e,t)=>t<L(e,2)*2?1578008:i[Math.floor(L(e,7)*8)]}}),e.box(6.68,7.02,.04,.32,4.54,5.3,R),e.cone(6.8,.18,6.14,6.7,.1,.14,0xb05838);for(let[t,n,r]of[[0,0,7.2],[.16,.08,6.8],[-.15,.1,6.9],[.1,.16,6.2],[.18,.2,5.7]])e.ball(6.8+t,.18+n,r,.12,.09,.14,4880956);e.box(5.75,6.4,.04,.32,6.14,6.55,0xa89060),e.through(`desk`,()=>{e.box(7.4,8.9,4.05,4.95,1.75,1.95,{colour:0xa89878,grain:`wood`});for(let t of[7.5,8.75])for(let n of[4.15,4.85])e.rod([t,n,0],[t,n,1.75],.03,6965808);e.box(7.95,8.15,4.3,4.55,1.95,2.1,R),cc(e,7.65,8.45,4.15,4.7,2.05,3.45,`deck`,2.4),e.box(7.65,8.35,4.75,4.94,1.95,2.05,{...R,decal:{on:`top`,at:[7.65,4.75],width:11,height:3,paint:(e,t)=>t===1&&e>0&&e<10?0xb8b4a8:null}}),e.cone(8.68,4.7,1.95,2.55,.085,.095,0xf0e8d8)})}function ag(e){let t=0xf05818,n=.5,r=7.5;e.box(.15999999999999998,.8400000000000001,7.16,7.84,0,.18,2630700,.03),e.cone(n,r,.18,.95,.27,.2,t),e.cone(n,r,.95,1.5,.2,.14,0xf0ece0),e.cone(n,r,1.5,2.3,.14,.05,t);let i=[0xe08030,0xd8c8a0,4218952,2639992,0xa83040,0xe0dcd0];for(let[t,n]of[[1.2,5],[1.65,8],[2.1,3],[2.55,6]])for(let r=0;r<n;r++){let a=L(r,t)*.08;e.box(t+a,t+a+.36,7.72,7.98,r*.2,r*.2+.18,i[(r+n)%6])}e.through(`bookshelves`,()=>{e.box(4.06,4.94,7.5,7.94,0,5.4,{colour:6965808,grain:`wood`,decal:{on:`y`,at:[4.06,5.4],width:14,height:43,paint:(e,t)=>e===0||e===13||t===0||t===42?4861984:9071176}});for(let t=0;t<4;t++)e.box(4.12+t*.04,4.6+t*.03,7.55,7.88,5.4+t*.2,5.58+t*.2,i[t*5%6])}),[[7.4375,6.75,7,10,0xe8e020,1576984],[7.9375,7,6,9,1576984,0xff50a0],[8.375,6.625,6,11,0xf07030,0xf0ece0],[7.5,5.375,6,8,3193024,1576984],[7.9375,5.75,6,10,0xe8e4d8,0xc02840],[8.375,5.125,7,8,8405152,0xe8e020]].forEach(([t,n,r,i,a,o],s)=>e.box(t,t+r/16,0,.02,n-i/8,n,{colour:a,decal:{on:`y`,at:[t,n],width:r,height:i,paint(e,t){let n=Math.hypot(e-(r-1)/2,t-(r-1)/2);return(s%3==0?n>1.2&&n<2.8:s%3==1?(e+t)%4<2&&t<i-3:n<2.3)||t===i-2&&e>0&&e<r-1?o:a}}}));let a=null;for(let t=0;t<=14;t++){let n=t/14,r=[6.6+n*1.2,1.05+n*2.9,.06];r[0]+=Math.sin(n*9)*.22,a&&e.rod(a,r,.026,1578012),a=r}}var X={x0:9.5,x1:10.5,z1:6,top:7.125};function og(e,t,n=!1){let r={on:`top`,at:[9,0],width:32,height:B.y*16,paint:(e,n)=>{let r=Math.floor(e/5),i=e%5==0||(n+Math.floor(L(r,3)*60))%62==0?2890772:L(r,8)>.5?7096109:8016436;if(t)return t(`hall`,e,n,i);if(e>9&&e<26&&n>14&&n<B.y*16-18){let t=Math.abs(e-17.5);return t>7?n%2?9205840:5250080:t>5?2109504:Math.abs(n%12-6)+t<5?0xa87840:7086120}return i}};e.box(9,11,0,B.y,-.5,0,{colour:7096109,grain:`wood`,decal:r,gloss:.05,rough:.25});let i={colour:0x9a8f76,grain:`wall`,gloss:.05,rough:.4,decal:{on:`y`,at:[9,B.wall],width:32,height:72,paint:(e,t)=>{let n=71-t;return n>6&&n<36?n===35?1578008:6040616:um(t,0xa89c78)}}};if(e.box(9,X.x0,-V,0,0,B.wall,i),e.box(X.x0,X.x1,-V,0,X.top,B.wall,i),e.box(X.x1,11,-V,0,0,B.wall,i),dg(e,t,n),e.box(9,11,-V,0,-.5,0,13156e3),e.box(9.75,10.25,0,.2,7.5,8.875,{colour:2368554,gloss:.1,rough:.2,glow:{layer:`deck`,power:1.2},decal:{on:`y`,at:[9.75,8.875],width:8,height:11,paint:(e,n)=>n>1&&n<5&&e>0&&e<7?0xc8c4b0:n===7&&e===5&&!t?{glow:16724e3}:null}}),!t){e.box(10.72,11,.02,.3,1.7,4.9,2368046,.1),e.box(10.74,11,.24,.52,1.5,4.6,7611440,.1);for(let[t,n]of[[.62,1578522],[.84,0xa83040]])e.box(10.71,10.99,t,t+.17,0,.4,n,.06);e.through(`flat-pack`,()=>e.box(10.72,10.98,17.7,18.9,0,3.4,{colour:0x9a7848,decal:{on:`y`,at:[10.72,3.4],width:4,height:27,paint:(e,t)=>t%9==4?0xb89868:null}})),e.lights.push({kind:`ball`,layer:`lamp`,at:[10.1,8.2,6.1],radius:.1,colour:0xf0c070,power:380,unseen:!0,casts:[2]})}}var sg=(e,t)=>{let n=2379836;if(e===13&&(t===12||t===22||t===23)||t===26&&e>4&&e<11)return 0xc8a048;let r=e%8,i=t<24?t:t-26;return r<2||r>6||i<3||i>19?n:r===2||i===3?1189918:r===6||i===19?3960920:n},cg={colour:2379836,gloss:.08,rough:.2},lg={door:{build:(e,{x:t,y:n})=>e.box(X.x0+t,X.x1+t,n-.08,n+.04,0,X.z1,{...cg,decal:{on:`y`,at:[X.x0+t,X.z1],width:16,height:48,paint:sg}}),blocks:[]},wreck:{absent:!0,build(e,{x:t,y:n}){let r=X.x0+t+.0625,i=n+.375;e.box(r,r+1,i,i+39/16,.1,.35,{...cg,decal:{on:`top`,at:[r,i],width:16,height:39,paint:(e,t)=>{let n=47-Math.floor(t*48/39),r=Math.hypot(e-14,n-23)+2*L(e,t);return r<4?788488:r<6?0xb89060:sg(e,n)}}});for(let[t,n,a,o]of[[-.3,.3,.25,.07],[1.12,.9,.07,.3],[-.22,1.5,.07,.2],[1.15,2.1,.2,.07],[.3,2.65,.3,.07],[-.32,2.5,.12,.12]])e.box(r+t,r+t+a,i+n,i+n+o,0,.16,0xb89060)},blocks:[]}};function ug(e){let t=7.5,n=-2.5;e.box(t,11,n,-V,-.5,0,{colour:9209984,decal:{on:`top`,at:[t,n],width:56,height:36,paint:(e,t)=>t%12==0||(e+Math.floor(t/12)%2*8)%16==0?5525580:null}});let r=(e,t)=>({colour:0xa8a48c,decal:{on:e,at:[t,8],width:56,height:64,paint:(e,t)=>t<30?null:t<32?1578008:3955796}});e.box(t,11,-2.6,n,0,8,r(`y`,t)),e.box(7.4,t,n,-V,0,8,r(`x`,-V)),e.box(11,11.1,n,-V,0,8,0xa8a48c),e.box(7.4,11.1,-2.6,-V,8,8.2,0xa8a48c,0,`cutaway`),e.lights.push({kind:`panel`,layer:`fairy`,at:[9.2,-1.6,7.8],u:[0,.3,0],v:[1.4,0,0],colour:0xc8f0dc,power:40})}function dg(e,t,n){let{x0:r,x1:i,z1:a,top:o}=X;ug(e),n||e.box(r,i,-.2,-.16,0,a,2379836,0,`partition`),fm(e,r,i,o),e.box(r,i,-.15,.02,a,a+.2,G),t&&e.box(r,i,-.14,-.04,0,a,{...cg,decal:{on:`y`,at:[r,a],width:16,height:48,paint:(e,t)=>e<1||e>14||t<18||t>35?sg(e,t):e===13&&t>23&&t<28?0xd0d0d0:(e===1||e===14)&&(t===18||t===35)?5259312:0xb08c58}});let s=0xb0e0c4;e.box(r,i,-.12,-.06,a+.2,o,{colour:s,glow:{layer:`fairy`,power:1.6},decal:{on:`y`,at:[r,o],width:16,height:8,paint:e=>e===7||e===8?G:{glow:s}}}),e.lights.push({kind:`panel`,layer:`fairy`,at:[r,.03,a+.2],u:[0,0,o-a-.2],v:[i-r,0,0],colour:s,power:26,casts:[2]})}var fg=om.rebeccas,pg={y0:10,y1:12.25,z0:3.25,z1:7.5},mg={x1:1.125,y0:10.0625,y1:13.9375,z1:2.25},hg={colour:0xd8d4c4,gloss:.12,rough:.15},gg={colour:0xa8a8a8,gloss:.25,rough:.15};function _g(e,t){e.box(0,9,8,fg,-.5,0,{colour:0x9c9478,decal:{on:`top`,at:[0,8],width:144,height:96,paint:(e,n)=>{let r=Math.hypot(e-118,(n-34)*1.4)<9?5914672:(e>>3)+(n>>3)&1?0x9c9478:3428426;return t?t(`lino`,e,n,r):r}},gloss:.06,rough:.25});let n={colour:W,grain:`wall`,gloss:.04,rough:.4,decal:{on:`x`,at:[fg,B.wall],width:96,height:72,paint:(e,t)=>{let n=71-t;return n>57?W:n===57||n===36?lm:n>36?0xa88c3c:e%5==0||n%5==0?9209976:0xc4c0b0}}},r=pg;e.box(-V,0,8,r.y0,0,B.wall,n),e.box(-V,0,r.y1,fg,0,B.wall,n),e.box(-V,0,r.y0,r.y1,0,r.z0,n),e.box(-V,0,r.y0,r.y1,r.z1,B.wall,n),e.box(-V,0,8,fg,-.5,0,W),e.box(-.02,.1,r.y0-.15,r.y1+.15,r.z0-.2,r.z0,G,.03),e.box(-.15,-.07,r.y0,r.y1,5.2,5.5,G),e.box(-.15,-.07,(r.y0+r.y1)/2-.05,(r.y0+r.y1)/2+.05,r.z0,r.z1,G);let i=mg,a=[3959920,3959920,0xa84c30,3959920,0xc0b490];if(e.box(0,i.x1-.0625,i.y0,i.y1,0,i.z1-.25,{colour:3959920,decal:{on:`x`,at:[i.y1,i.z1-.25],width:62,height:16,paint:(e,n)=>{let r=e%14,i=n>13?1578008:r===0?1581090:r===3&&n>2&&n<6?0xd0ccc0:a[Math.floor(e/14)];return t?t(`units`,e,n,i):i}}}),e.box(0,i.x1,i.y0,i.y1,i.z1-.25,i.z1,{colour:9075296,gloss:.08,rough:.2}),e.box(.25,.9,10.6,11.6,i.z1,i.z1+.06,{...gg,decal:{on:`top`,at:[.3125,10.6875],width:9,height:13,paint:()=>3159096}}),e.rod([.15,11.1,i.z1],[.15,11.1,i.z1+.9],.03,gg),e.rod([.15,11.1,i.z1+.9],[.45,11.1,i.z1+.8],.03,gg),t)return;for(let t=0;t<6;t++)e.cone(.6+t%2*.04,12.05,i.z1+t*.14,i.z1+.1+t*.14,.2,.25,[0xe0dcd0,5798048,0xe0dcd0,0xc8a048][t%4]);e.cone(.5,10.9,i.z1,i.z1+.55,.17,.2,gg);for(let[t,n]of[[12.5,0xc83c3c],[12.75,0xe8e0d0],[10.3,3170376]])e.cone(.55,t,i.z1,i.z1+.6,.085,.095,n);e.box(.2,.7,13,13.6,i.z1,i.z1+1.1,{colour:0xb8b4a8,gloss:.2,rough:.1},.05);let o={x1:1.0625,y0:9,y1:10};e.box(.06,o.x1,o.y0,o.y1,0,2.25,{...hg,glow:{layer:`kitchen`,power:2},decal:{on:`top`,at:[.06,o.y0],width:16,height:16,paint:(e,t)=>{let n=e%8-4,r=t%8-4,i=Math.hypot(n,r);return i<3.4&&i>1.4?e>7&&t>7?{glow:0xff5020}:2104352:null}}}),e.box(o.x1,o.x1+.0625,o.y0+.03,o.y1-.03,.375,1.625,{colour:0xc0bcac,decal:{on:`x`,at:[o.y1-.03,1.625],width:15,height:10,paint:(e,t)=>t===0?7368816:e>2&&e<12&&t>2&&t<8?1578010:null}}),e.cone(.34,9.28,2.25,2.95,.19,.21,{colour:2368554,gloss:.2,rough:.2}),e.rod([.5,9.34,2.75],[.85,9.45,2.85],.035,1578010);let s={x:2.05,y:10.06};e.box(s.x,s.x+1.9,s.y,s.y+.92,1.875,2.125,{colour:0xb8883c,gloss:.08,rough:.2},.03);for(let t of[s.x+.12,s.x+1.78])for(let n of[s.y+.1,s.y+.82])e.rod([t,n,0],[t,n,1.9],.03,gg);e.box(s.x+.3,s.x+.92,s.y+.12,s.y+.62,2.125,2.25,{colour:2121792,decal:{on:`top`,at:[s.x+.3,s.y+.12],width:10,height:8,paint:(e,t)=>e>1&&e<5&&t>1&&t<5?1052692:(e*3+t*5)%7==0?0xc8b060:null}}),e.box(s.x+1.05,s.x+1.5,s.y+.08,s.y+.48,2.125,2.5,5525596),e.box(s.x+1.1,s.x+1.6,s.y+.58,s.y+.84,2.125,2.2,0xe8e4d8),e.cone(s.x+.16,s.y+.72,2.125,2.7,.085,.095,0xe8e0d0),e.cone(s.x+1.72,s.y+.3,2.125,2.7,.085,.095,3696800),e_(e,s.x+.2,10.7,0xa84c30),e_(e,s.x+1.15,10.74,0xc0a048),e.lights.push({kind:`panel`,layer:`kitchen`,at:[2.8,10.8,8.6],u:[0,.3,0],v:[2.6,0,0],colour:0xffe0b8,power:95,unseen:!0,casts:[1]})}function e_(e,t,n,r){e.box(t,t+.55,n,n+.55,1.1,1.25,r,.02);for(let r of[t+.05,t+.5])for(let t of[n+.05,n+.5])e.rod([r,t,0],[r,t,1.1],.028,3813428);for(let r of[t+.05,t+.5])e.rod([r,n+.5,1.1],[r,n+.5,2.6],.028,3813428);e.box(t,t+.55,n+.47,n+.53,2,2.7,r,.02)}function t_(e,t=!1){let{johns:n,cages:r}=om;if(e.box(11,B.x,n,r,-.5,0,dm([11,n],B.x-11,r-n,[7099456,8020042])),t)return;for(let[t,r]of[[14.05,2],[15.9,3]]){for(let i of[n+1.1,n+2.85])e.rod([t,i,0],[t,i,r],.045,3948616);e.rod([t,n+1.1,r],[t,n+2.85,r],.045,3948616)}e.box(14.1,15.85,n+1.1,n+2.85,.7,1.25,0xb0aca0,.06);let i={on:`top`,at:[14.06,n+1.06],width:21,height:30,paint:e=>e===16||e===18?9186348:e===20?0xb0aca0:null};e.box(14.06,15.35,n+1.06,n+2.9,.75,1.42,{colour:6057056,decal:i},.05),e.box(15.4,15.8,n+1.35,n+2.6,1.2,1.6,0xc4c4bc,.1);let a={colour:3948616,gloss:.12,rough:.25},o=16.85;for(let[t,r]of[.35,1.4,2.88,3.38].entries()){let i=.5+t*.13,s=.11+t*.015;e.rod([o,n+r,i/2],[o,n+r+.4,i/2],.035,0xa0a4ac);for(let t of[r,r+.4-s])e.box(16.720000000000002,16.98,n+t,n+t+s,0,i,a,.03)}e.box(16.72,16.98,n+1.9,n+2.75,0,1.3,{colour:5002296,decal:{on:`top`,at:[16.72,n+1.9],width:4,height:14,paint:(e,t)=>t===3||t===10?3423272:null}}),e.box(16.74,16.96,n+1.95,n+2.3,1.3,1.85,{colour:9188392,gloss:.1,rough:.2},.03),e.cone(16.85,n+2.55,1.3,2,.05,.04,3948616),e.cone(16.85,n+2.55,2,2.7,.12,.07,{colour:0xe0f0c0,glow:{layer:`lamp`,power:1.6}},!0);for(let t of[n+.9,n+1.12])e.box(16.72,16.98,t,t+.16,0,.5,1841176,.05);e.lights.push({kind:`ball`,layer:`lamp`,at:[16.6,n+2.5,3.3],radius:.1,colour:0xf0ecc0,power:380,unseen:!0,casts:[5]})}var n_={y0:1,y1:2.75,z0:3,z1:7.5},r_={x0:4.1,x1:4.9,z:5},i_={colour:5922408,gloss:.12,rough:.3},a_=(e,t,n,r)=>[0,5592405,0xaaaaaa,0xffffff][lc(e,t,n,r)],o_=e=>(t,n,r)=>n%2||t<1||t>r-2-Math.floor(L(n,e)*r*.6)||L(t,n)>.82?788484:e,s_=(e,t)=>[2106412,6055028,0xa0a8b8,0xe8f0ff][Math.floor(L(e+3,t*7)*4)],c_=[`#.....#`,`##...##`,`#######`,`#o###o#`,`###v###`,`.#####.`],l_=(e,t,n,r)=>{let i=c_[t-Math.floor((r-6)/2)]?.[e-Math.floor((n-7)/2)];return i===`#`?264196:i===`v`?0xf04878:i===`o`?0xc8ff90:5015624},u_=(e,t,n,r)=>{for(let n=0;n<4;n++)if(t===Math.floor(r*.35+n*2.4-Math.abs(Math.sin(e*.34+n*1.9))*(4-n*.6)))return[0xff70c8,0xc070f0,7381247,7401727][n];return 657432},d_=(e,t,n,r,i,a=0xe4e0d4)=>e<0||t<0||e>=n||t>=r?null:(e<2||e>n-3)&&(t<1||t>r-2)?9476256:i((e+.5-n/2)/(n/2),(t+.5-r/2)/(r/2))??a,f_=(e,t)=>{let n=Math.hypot(e,t*1.25);return n>.92?null:n/(.62+.3*Math.cos(Math.atan2(t,e)*5+n*5))*5%1<.36?n<.4?0xc83058:n<.68?2644144:1607792:null},p_=(e,t)=>{let n=Math.exp(-((e-.3)**2+(t+.35)**2)*3)+.8*Math.exp(-((e+.35)**2+(t-.4)**2)*4)+.12*Math.sin(e*5+t*3);return Math.abs(e)>.88||Math.abs(t)>.92?null:(n*7%1+1)%1<.34?n>.62?0xc83828:2121888:null},m_=(e,t)=>{let n=e<0?-1:1,r=Math.hypot(e*n-.42,(t-n*.12)*1.5);return r<.5&&r*9%1<.42?n<0?7880888:0xe07028:Math.abs(t+e*.7)<.06&&Math.abs(e)<.4?7880888:null},Z=e=>om.rebeccas+e;function h_(e,t=!1){if(g_(e,t),t)return __(e);e1(e),e.through(`racks`,()=>a1(e)),o1(e),c1(e),l1(e)}function g_(e,t){let n={on:`top`,at:[0,Z(0)],width:144,height:80,paint:(e,n)=>{let r=e-14,i=n-30;if(r>=0&&i>=0&&r<20&&i<20)return r===0||i===0||r===19||i===19?t?1314834:{glow:0xffc060}:i%5==0?3942424:9200704;let a=Math.hypot(e-98,n-46);if(a<21&&!t)return a>19?2892864:Math.floor(a/3)%3==0?9452656:Math.floor(a/3)%3==1?3945572:6049928;let o=Math.floor(n/5);return n%5==0?1840146:L(o,Math.floor((e+L(o,3)*60)/50))>.5?4995120:5521455}};e.box(0,9,Z(0),Z(5),-.5,0,{colour:4995120,grain:`wood`,decal:n,gloss:.03,rough:.4,glow:{layer:`fairy`,power:3}});let r=n_,i={colour:W,grain:`wall`,gloss:.03,rough:.5,glow:{layer:`fairy`,power:1.4},decal:{on:`x`,at:[Z(5),B.wall],width:80,height:72,paint:(e,n)=>{let r=d_(e-3,n-14,28,36,p_,0xdce4e8),i=d_(e-67,n-20,12,18,f_),a=d_(e-66,n-41,13,15,m_,0xe8d8a8),o=r??i??a;return o===null?um(n,t?6052464:5525628):t?6050952:o}}};e.box(-V,0,Z(0),Z(r.y0),0,B.wall,i),e.box(-V,0,Z(r.y1),Z(5),0,B.wall,i),e.box(-V,0,Z(r.y0),Z(r.y1),0,r.z0,i),e.box(-V,0,Z(r.y0),Z(r.y1),r.z1,B.wall,i),e.box(-V,0,Z(0),Z(5),-.5,0,W)}function __(e){let t=n_,n=(t.y0+t.y1)/2;e.box(-.02,.12,Z(t.y0-.15),Z(t.y1+.15),t.z0-.2,t.z0,G,.03),e.box(-.15,-.07,Z(t.y0),Z(t.y1),5.1,5.4,G),e.box(-.15,-.07,Z(n-.05),Z(n+.05),t.z0,t.z1,G)}function e1(e){let t=n_;e.box(-.02,.12,Z(t.y0-.15),Z(t.y1+.15),t.z0-.2,t.z0,G,.03);let n=t.y1+.12,r=Math.round((n-t.y0+.12)*16),i=Math.round((t.z1-t.z0+.4)*8);e.box(0,.05,Z(t.y0-.12),Z(n),t.z0,t.z1+.4,{colour:789520,gloss:.3,rough:.22,glow:{layer:`cyan`,power:2.2},decal:{on:`x`,at:[Z(n),t.z1+.4],width:r,height:i,paint:(e,t)=>{if(e+t*.8<5||e===r-2&&t>16&&t<29||t===i-1&&e>7&&e<21||e===19&&t===9||e===8&&t===22||e===23&&t===31)return{glow:cm};let n=14+Math.round(Math.sin(t*.3));if(Math.abs(e-n)<1.5&&t%9<5||t<3&&e%9>5||e>r-4&&t%12<3)return 0xb8bcc4;let a=Math.sin(e*.9+t*.35+3*Math.sin(t*.17))+.6*Math.sin(e*.35-t*.6);return a>1.1?9213104:a>.6?3948628:a<-1?394762:1579040}}}),e.lights.push({kind:`panel`,layer:`cyan`,at:[.2,Z(t.y0),t.z0+.1],u:[0,t.y1-t.y0,0],v:[0,0,.3],colour:cm,power:14,unseen:!0})}function t1(e,t,n,r,i,a,o,s,c,l=R,u=.5){e.box(t-u,t,n,r,i,a,l,.03);let d=Math.max(3,Math.round((r-n)*16)-2),f=Math.max(3,Math.round((a-i)*8)-3),p=r-1/16,m=a-1/8;e.box(t-.05,t+.01,p-d/16,p,m-f/8,m,{colour:328966,gloss:.04,rough:.05,glow:{layer:s,power:c},decal:{on:`x`,at:[p,m],width:d,height:f,paint:(e,t)=>({glow:o(e,t,d,f)})}})}function n1(e,t,n,r,i,a){let o=Math.round((n-t)*16)-2,s=Math.round((a-i)*8)-3,c=t+1/16,l=a-1/8;e.box(t,n,r-.6,r,i,a,R,.03),e.box(c,c+o/16,r-.05,r+.01,l-s/8,l,{colour:328966,gloss:.04,rough:.05,glow:{layer:`deck`,power:1.4},decal:{on:`y`,at:[c,l],width:o,height:s,paint:(e,t)=>({glow:u_(e,t,o,s)})}})}function r1(e,t,n,r,i,a){let o=Math.round((r-n)*16),s=Math.round((a-i)*8);e.box(t-.6,t,n,r,i,a,{colour:0xb4bcb8,gloss:.06,rough:.3,glow:{layer:`deck`,power:1.7},decal:{on:`x`,at:[r,a],width:o,height:s,paint:(e,t)=>{let n=e-1,r=t-1,i=s-2;if(n>=0&&n<11&&r>=0&&r<i){if((n===0||n===10)&&(r===0||r===i-1))return 3423292;let e=e=>Math.round((i-1)/2-Math.sin(e/11*2*Math.PI)*(i/2-1.2)),t=e(n),a=e(n+1);return r===t||r>Math.min(t,a)&&r<Math.max(t,a)?{glow:6356864}:{glow:n===5||r===Math.floor(i/2)?1067040:401422}}let a=e-11-2;return a<0||a>3?null:t===1&&a===0?{glow:0xff5030}:t%3==0&&t<s-1&&a%2==0?2106408:null}}})}function i1(e,t,n,r,i,a,o,s=.6){let c=Math.round((r-n)*16),l=Math.round((a-i)*8);e.box(t-s,t,n,r,i,a,{...R,glow:{layer:`deck`,power:2.4},decal:{on:`x`,at:[r,a],width:c,height:l,paint:(e,t)=>t===1&&e>1&&e<c-2&&e%2?L(e,o)>.35?{glow:[5308288,0xffa030,6340863][Math.floor(L(o,e)*3)]}:null:t===3&&e>0&&e<c-1?2895412:t>4&&e%2?1842722:null}})}function a1(e){let{x0:t,x1:n,z:r}=r_,i={colour:0xa89c84,gloss:.04,rough:.4};for(let[i,a,o]of[[.06,2.94,r],[4.06,4.94,4]]){for(let r of i===.06?[i,1.3,a-.06]:[i,a-.06])for(let i of[t,n-.06])e.box(i,i+.06,Z(r),Z(r+.06),0,o,i_);for(let s of i===.06?[.1,1.7,3.35,r]:[.1,2.05,o])e.box(t,n,Z(i),Z(a),s-.1,s,i_)}i1(e,n,Z(.16),Z(.7),.1,1.5,1),i1(e,n,Z(.74),Z(1.26),.1,1.5,2),e.box(t+.1,n+.06,Z(1.42),Z(2.84),.3,1,i,.04),e.box(t+.1,n-.1,Z(1.42),Z(2.84),1,1.35,{colour:2894900,gloss:.1,rough:.2}),e.box(n-.12,n+.08,Z(1.9),Z(2.08),.95,1.3,0xc84040,.02),t1(e,n,Z(1.42),Z(2.86),1.72,3.2,a_,`deck`,1.5),t1(e,n-.04,Z(.62),Z(1.27),1.72,2.75,u_,`deck`,1.6,i),i1(e,n-.04,Z(.62),Z(1.27),2.78,3.2,5),t1(e,n,Z(.16),Z(.56),1.72,3.1,o_(0xffb040),`deck`,1.6),t1(e,n,Z(1.98),Z(2.88),3.37,4.7,l_,`deck`,.9,{colour:0xa03c34,gloss:.12,rough:.2}),t1(e,n+.03,Z(1.36),Z(1.92),3.37,4.4,s_,`telly`,.9,{colour:0xd8c8d0,gloss:.08,rough:.3}),r1(e,n+.03,Z(.14),Z(1.28),3.37,4.8),t1(e,n-.1,Z(.25),Z(.85),r,r+.95,o_(7399584),`deck`,1.6,i,.45);for(let[n,i,a]of[[.3,1.1,0xd8d4c8],[.42,1.22,0xc8c0a8]])e.rod([t+n,Z(i),r+.12],[t+n+.05,Z(i+1.05),r+.12],.07,a);s1(e,t+.5,Z(2.6),r),i1(e,n,Z(4.12),Z(4.88),.1,1.9,7),i1(e,n,Z(4.12),Z(4.88),2.05,2.7,8),t1(e,n,Z(4.14),Z(4.86),2.72,3.85,o_(oc),`deck`,1.5),n1(e,t+.02,n-.04,Z(4.9),4,5.25)}function o1(e){let{x0:t,x1:n}=r_;e.box(n+.02,n+.05,Z(1.56),Z(2.7),.05,.95,0xe4e0d4),e.box(n+.03,n+1.35,Z(1.56),Z(2.7),0,.05,{colour:8158336,decal:{on:`top`,at:[n+.03,Z(1.56)],width:21,height:18,paint:(e,t)=>{let n=Math.sin(e*.32)*4+9,r=Math.cos(e*.32)*4+9;return Math.abs(t-n)<.9?2644144:Math.abs(t-r)<.9?0xc83058:t===0||t===17?5789788:8158336}}}),e.lights.push({kind:`panel`,layer:`deck`,at:[n+.08,Z(.2),1.6],u:[0,2.6,0],v:[0,0,3],colour:0xb8d0ff,power:18,unseen:!0,casts:[7]}),e.lights.push({kind:`panel`,layer:`telly`,at:[t-.05,Z(.3),1.2],u:[0,0,3.2],v:[0,2.4,0],colour:8956159,power:13,unseen:!0});for(let[t,r]of[[0,1578524],[1,6560812],[2,1850460],[3,1578524]]){let i=null;for(let a=0;a<=14;a++){let o=a/14,s=[n+.1+o*(1.5+t*.55),Z(3.1+t*.17+Math.sin(o*(7+t*2)+t)*.17*(.4+o)),.06];i&&e.rod(i,s,.028,r),i=s}}}function s1(e,t,n,r){let i=0xc8b0b4;e.ball(t,n,r+.38,.17,.17,.16,i),e.ball(t+.03,n,r+.95,.14,.15,.13,i);for(let a of[-.07,.07])e.ball(t,n+a,r+1.55,.04,.05,.17,i),e.ball(t+.15,n+a*.9,r+1,.025,.025,.03,1578012),e.ball(t+.16,n+a*1.3,r+.2,.07,.06,.07,i)}function c1(e){for(let[t,n,r,i,a]of[[.95,1.5,1.5,o_(6353056),R],[1.56,2.24,1.9,a_,R],[2.3,2.86,1.35,o_(0xff9040),{colour:9208952,rough:.4}]])t1(e,.28,Z(t),Z(n),.02,r,i,`deck`,1.5,a,.27);i1(e,.28,Z(.28),Z(.88),0,.9,11,.27),i1(e,.26,Z(.3),Z(.84),.9,1.6,12,.24),e.ball(.6,Z(3.55),.07,.38,.34,.06,8141924),e.ball(.66,Z(4.4),.07,.34,.36,.06,3955840);let t=[0xff3c90,3969279,0xb050ff,3201216];for(let n=0;n<12;n++){let r=n/11,i=8.3-Math.abs(Math.sin(r*Math.PI*3))*.5;e.ball(.12,Z(.15+r*4.7),i,.055,.055,.055,{colour:t[n%4],glow:{layer:`fairy`,power:1.6}})}e.lights.push({kind:`panel`,layer:`fairy`,at:[.2,Z(.4),7.6],u:[0,4.2,0],v:[0,0,.3],colour:0xa894ff,power:62,unseen:!0,casts:[7]})}function l1(e){e.box(7.1,8.94,Z(3.08),Z(4.94),0,.5,6048312),e.box(7.08,8.94,Z(3.06),Z(4.94),.5,1.15,0xb8b0a8,.08),e.box(7.04,8.3,Z(3.02),Z(4.97),.8,1.5,{colour:2894940,decal:{on:`top`,at:[7.04,Z(3.02)],width:21,height:31,paint:(e,t)=>{for(let[n,r,i,a]of[[6,7,3.4,0xd8a050],[15,15,2.6,0xc05078],[6,23,2.4,6334656]]){let o=Math.hypot(e-n,t-r);if(o<i)return a;if(i>3&&Math.abs(t-r+(e-n)*.4)<.6&&o<5.5)return 0xe8d8b0}return L(e,t)>.94?0xd8d8f0:null}}},.14),e.box(8.36,8.88,Z(3.2),Z(4),1.1,1.65,0xc8c0d0,.13),e.box(8.36,8.88,Z(4.08),Z(4.84),1.1,1.65,0x9c6088,.13),e.box(6.12,6.88,Z(4.12),Z(4.88),0,1.5,{colour:6046772,grain:`wood`,gloss:.05,rough:.3,decal:{on:`x`,at:[Z(4.88),1.5],width:12,height:12,paint:(e,t)=>t===5||t===11?2102286:e>4&&e<7&&t%6==2?0xb89850:null}}),e.cone(6.5,Z(4.45),1.5,1.7,.12,.1,3947592),e.ball(6.5,Z(4.45),2.05,.17,.17,.17,{colour:0xff70b0,glow:{layer:`lamp`,power:1.6}}),e.lights.push({kind:`ball`,layer:`lamp`,at:[6.5,Z(4.45),2.75],radius:.12,colour:0xff80a8,power:120,unseen:!0,casts:[7]})}var Q=(e,t,n)=>({[`${e.x} ${e.y}`]:{build:(t,{x:r,y:i})=>n(t,e.x+r,e.y+i),blocks:(typeof t==`number`?[{x0:.08,x1:.92,y0:.08,y1:.92,z0:0,z1:t}]:t).map(t=>({...t,x0:e.x+t.x0,x1:e.x+t.x1,y0:e.y+t.y0,y1:e.y+t.y1}))}}),u1={colour:0xa8a8a8,gloss:.25,rough:.15},d1={colour:0xd8d4c4,gloss:.12,rough:.15},f1={colour:8135728,gloss:.05,rough:.35},p1=(e,t)=>Q({x:e,y:5},[{x0:0,x1:1,y0:.05,y1:.95,z0:.1,z1:1.6},{x0:0,x1:1,y0:.6,y1:.95,z0:.2,z1:2.5}],(e,n,r)=>{let[i,a]=t===`left`?[n+.03,n+1]:[n,n+.97],o=t===`left`?i:a-.3;if(e.box(i,a,r+.12,r+.9,.25,1,f1),e.box(i,a,r+.6,r+.96,.1,2.5,f1,.1),e.box(t===`left`?i+.28:i,t===`left`?a:a-.28,r+.04,r+.64,.8,1.6,f1,.1),e.box(o,o+.3,r+.04,r+.9,.1,2.05,f1,.13),t===`left`){let t={on:`top`,at:[n+.35,r+.52],width:10,height:8,paint:(e,t)=>[2639992,0xd8c8a0,2639992,0xa83040][(e>>1)+(t>>1)&3]};e.box(n+.35,n+.95,r+.52,r+.99,1.2,2.62,{colour:2639992,decal:t},.1);return}let s=0xa8a0a4;e.ball(n+.46,r+.8,2.72,.3,.16,.13,s),e.ball(n+.16,r+.78,2.95,.13,.12,.12,s);for(let t of[.72,.86])e.rod([n+.14,r+t,3.2],[n+.14,r+t,3.28],.028,s);e.rod([n+.74,r+.8,2.6],[n+.84,r+.99,1.7],.035,s)}),m1=(e,t,n,r,i)=>{let a=.28;return Q(e,[{x0:t===`x`?a:.06,x1:.94,y0:t===`y`?a:.06,y1:.94,z0:0,z1:5.4}],(e,o,s)=>{let c=o+(t===`x`?a:.06),l=s+(t===`y`?a:.06),u=o+.94,d=s+.94;e.box(c,u,l,d,0,5.4,{colour:n,grain:`wood`,gloss:.05,rough:.3,decal:{on:t,at:[t===`x`?d:c,5.4],width:14,height:43,paint:(e,t)=>r(e,t)??(e===7||t===41?2102286:(e===5||e===9)&&t>19&&t<23?0xb89850:null)}}),i(e,o,s)})},h1={colour:0xa88a5c,tape:0xc8b080,edge:7098416},g1=(e,t,n,r,i,a,o=h1.colour)=>e.box(t,t+r,n,n+r,i,i+a,{colour:o,decal:{on:`top`,at:[t,n],width:Math.round(r*16),height:Math.round(r*16),paint:(e,t)=>Math.abs(e-r*8)<1.2?h1.tape:t===0?h1.edge:null}}),_1={z:2.35,x:.12,y:.4},e0={x:6,y:10},t0=[`### ### ###`,` #  #   # #`,` #  ##  ###`,` #  #   # #`,` #  ### # #`],n0={...p1(3,`left`),...p1(4,`right`),...Q({x:3,y:3},1.2,(e,t,n)=>{e.box(t+.04,t+.96,n+.08,n+.92,0,1.2,{colour:0x9a7048,grain:`wood`,decal:{on:`y`,at:[t+.04,1.2],width:15,height:10,paint:(e,t)=>e===0||e===14||t===0||t===9?0xa8a8a8:t0[t-2]?.[e-2]===`#`?2890772:null}}),e.cone(t+.2,n+.26,1.2,1.8,.085,.095,0xf0e8d8),e.cone(t+.8,n+.7,1.2,1.8,.085,.095,2639992),e.box(t+.42,t+.74,n+.24,n+.52,1.2,1.6,0xe8e4d8),e.cone(t+.26,n+.68,1.2,1.75,.075,.075,{colour:0xe86018,gloss:.2,rough:.1})}),...Q({x:5,y:7},1.9,(e,t,n)=>e.box(t+.05,t+.95,n+.2,n+.85,0,1.9,{colour:3945528,decal:{on:`y`,at:[t+.05,1.9],width:15,height:15,paint:(e,t)=>t<4?t===2&&e%3==1?0xd8d0b0:3157040:(e+t)%2?9075804:6049852}},.03)),...Q({x:5,y:8},[{x0:.04,x1:.96,y0:.3,y1:.95,z0:0,z1:4}],(e,t,n)=>{let r=[0xd84040,0xe8c040,3178656,0xe0dcd0,4235360,0xd060a0];e.box(t+.02,t+.98,n+.3,n+.96,.1,4,{...d1,decal:{on:`y`,at:[t+.02,4],width:16,height:31,paint:(e,t)=>{if(t===10)return 6315092;if(e===1&&(t>5&&t<9||t>12&&t<18))return 7368816;let n=Math.floor(e/4)+Math.floor(t/4)*5;return e>3&&t<24&&e%4<3&&t%4<3&&n*7%5<2?r[n%6]:null}}}),e.box(t+.14,t+.86,n+.32,n+.9,4,4.9,{colour:0xa83030,decal:{on:`top`,at:[t+.14,n+.32],width:12,height:9,paint:(e,t)=>e%3==1&&t%3==1?1581080:e%3&&t%3?3955772:null}})}),...Q({x:9,y:8},[{x0:.28,x1:.92,y0:.08,y1:.92,z0:0,z1:1.9}],(e,t,n)=>{e.box(t+.28,t+.9,n+.08,n+.92,1.75,1.9,{colour:8016436,grain:`wood`});for(let r of[.34,.84])for(let i of[.14,.86])e.rod([t+r,n+i,0],[t+r,n+i,1.8],.03,4861988);e.box(t+.35,t+.7,n+.2,n+.47,1.9,2.2,0xc8bc98,.04),e.rod([t+.4,n+.15,2.4],[t+.4,n+.53,2.4],.05,0xc8bc98),e.box(t+.35,t+.8,n+.55,n+.82,.3,.75,0xd8b030),e.box(t+.78,t+.86,n+.58,n+.76,.1,2.3,0xd8bc84,.02),e.rod([t+.82,n+.67,2.3],[t+.82,n+.67,3.1],.03,2629664)}),...Q(e0,[{x0:.02,x1:.98,y0:.25,y1:.75,z0:_1.z-.2,z1:_1.z}],(e,t,n)=>{let{z:r}=_1,i=t-.1,a=t+1.1,o=n+.28,s=n+.72,c=0xd8dce8;e.box(i,a,o,s,r-.1,r,{colour:3955832,decal:{on:`top`,at:[i,o],width:19,height:8,paint:(e,t)=>(e+t)%4==0?8954032:null}},.02);for(let n of[o+.06,s-.06])for(let[i,a]of[[t+.1,t+.85],[t+.85,t+.1]])e.rod([i,n,0],[a,n,r-.1],.025,u1);e.box(t+.15,t+.95,o-.01,s+.02,r,r+.06,c),e.box(t+.25,t+.8,s,s+.03,r-.9,r+.06,{colour:c,decal:{on:`y`,at:[t+.25,r+.06],width:9,height:8,paint:(e,t)=>e===4?9476264:t===7?0xa8b0c0:null}})}),...m1({x:11,y:0},`x`,8148016,()=>null,(e,t,n)=>e.box(t+.34,t+.86,n+.15,n+.85,5.4,6,5002308)),...m1({x:11,y:13},`x`,8150080,()=>null,(e,t,n)=>e.box(t+.36,t+.86,n+.15,n+.85,5.4,6,3949620)),...m1({x:16,y:14},`y`,7622714,()=>null,(e,t,n)=>{for(let[r,i]of[0xe08030,4218952,0xe0dcd0,0xa83040,2639992].entries())e.box(t+.2+r%2*.05,t+.55,n+.4,n+.8,5.4+r*.2,5.58+r*.2,i)}),...m1({x:6,y:14},`y`,6046772,(e,t)=>d_(e-1,t-5,12,24,f_,0xa0a0a4),(e,t,n)=>g1(e,t+.15,n+.3,.6,5.4,.8,8807996)),...m1({x:8,y:14},`y`,5000280,(e,t)=>d_(e-1,t-5,12,24,m_,0xe8d8a8),(e,t,n)=>{e.cone(t+.5,n+.6,5.4,5.9,.13,.16,8145460);for(let[r,i,a]of[[0,0,.75],[.12,.05,.5],[-.1,.08,.55],[.02,-.12,.6]])e.ball(t+.5+r,n+.6+i,5.9+a*.6,.07,.07,.15+a*.1,3962952)}),...Q({x:6,y:15},1.15,(e,t,n)=>e.box(t+.08,t+.92,n+.12,n+.88,0,1.15,{colour:2899020,gloss:.06,rough:.3,decal:{on:`top`,at:[t+.08,n+.12],width:13,height:12,paint:(e,t)=>e>1&&e<11&&t>1&&t<10?e%3==0&&t%3==0?0xc8b060:(e+t)%5==0?9488544:2123848:null}},.02)),...Q({x:2,y:14},1.2,(e,t,n)=>g1(e,t+.1,n+.12,.8,0,1.2)),...Q({x:1,y:16},1.15,(e,t,n)=>{let r=8010796,i=0xc8a048,a=3414031,o=e=>e===2||e===11;e.box(t+.08,t+.92,n+.12,n+.92,0,.8,{colour:r,grain:`wood`,decal:{on:`y`,at:[t+.08,.8],width:14,height:6,paint:(e,t)=>t===0?a:(e===6||e===7)&&t<3?i:o(e)?a:null}}),e.box(t+.05,t+.95,n+.09,n+.95,.8,1.15,{colour:r,grain:`wood`,gloss:.05,rough:.3,decal:{on:`top`,at:[t+.05,n+.09],width:14,height:14,paint:(e,t)=>o(e)?i:t===13||e===13?0xa8644c:t%5==4?a:null}},.04)}),...Q({x:3,y:16},3.6,(e,t,n)=>{for(let[r,i,a]of[[0,1.9,0xb0905c],[1.9,1.7,0x9c7c4c]])e.box(t+.08,t+.92,n+.08,n+.92,r,r+i,{colour:a,decal:{on:`x`,at:[n+.92,r+i],width:13,height:Math.round(i*8),paint:(e,t)=>e>3&&e<10&&t>4&&t<10?e===4||e===9||t===5||t===9?2891800:null:t===0?h1.edge:null}})})},r0={build(e,{x:t,y:n}){let r=e0.x+_1.x+t,i=e0.y+_1.y+n,a=_1.z+.12;e.box(r,r+.34,i,i+.2,a,a+.12,u1),e.box(r+.06,r+.32,i+.03,i+.17,a+.12,a+.4,0xc83c3c,.03),e.rod([r+.08,i+.1,a+.62],[r+.3,i+.1,a+.62],.035,2368554),e.rod([r+.28,i+.1,a+.35],[r+.28,i+.1,a+.62],.03,2368554)},blocks:[]},i0=[9190484,3959920,5004356,5521500,2368572],a0=e=>({shut:`door ${e}`,open:`door ${e} open`,down:`door ${e} down`}),o0=Object.fromEntries(z.layout.doors.flatMap(({x:e,y:t,press:n},r)=>{if(n)return[];if(z.layout.right[t*z.layout.across+e]!==4+r)throw Error(`Only doors across the hall have been drawn`);let i=a0(r),a=e+1,o=1.7,s={colour:i0[r%i0.length],gloss:.08,rough:.2},c=(e,t)=>e===0||e===15||t===0?1840152:e===13&&t>4&&t<8?0xc8a048:null;return[[i.shut,{absent:!0,build(e,n){e.box(a+.08+n.x,a+.18+n.x,t-.12+n.y,t+1.12+n.y,0,o,{...s,decal:{on:`x`,at:[t+1+n.y,o],width:16,height:14,paint:c}}),e.box(a+.1+n.x,a+.16+n.x,t-.12+n.y,t+1.12+n.y,o,6.2,s,0,`partition`)},blocks:[]}],[i.open,{build:(e,n)=>e.box(a+V+n.x,a+V+.045+n.x,t-1.1+n.y,t-.12+n.y,0,o,{...s,decal:{on:`x`,at:[t-.12+n.y,o],width:16,height:14,paint:(e,t)=>c(15-e,t)}}),blocks:[]}],[i.down,{absent:!0,build(e,n){let r=a+.3+n.x,i=t+.06+n.y;e.box(r,r+1.9,i,i+.86,.02,.24,{...s,decal:{on:`top`,at:[r,i],width:30,height:14,paint:(e,t)=>{let n=Math.hypot(e-15,t-12);return n<3?788488:n<5?0xb89060:e%15<1||t<1?1840152:null}}});for(let[t,n]of[[-.35,.2],[-.2,.75],[2,.5]])e.box(r+t,r+t+.26,i+n,i+n+.07,0,.16,0xb89060)},blocks:[]}]]})),s0={...n0,...o0,iron:r0,...lg},c0=e=>e.map(([e,t])=>({x:e,y:t})),l0={size:B,rooms:sm,picture:{width:624,height:400},origin:{sx:328,sy:90},bay:{depth:H.depth+V,y0:H.y0-V,y1:H.y1+V},glass:{rain:.004,x:-H.depth-.12,y0:H.y0,y1:H.y1,z0:U.z0,z1:U.z1},hall:{x0:7.4,x1:11.1,y0:-2.6},road:-2.4,mains:[`lamp`,`telly`,`deck`,`kitchen`],street:[`pink`,`cyan`],build(e,t={},n=!1){let r=new nc(n);return u0(r,t),uc(r,e),r.pack()},cage:z.people.cage,line:[`What's on`,`the tape?`],rebecca:z.people.rebecca,others:[{...el.sharon,...z.people.sharon,beat:c0([[13,5],[13,2]])},{...el.john,...z.people.john}],beat:c0([[5,3],[10,3],[10,8],[12,8],[10,8],[10,11],[12,11],[10,11],[10,16],[12,16],[10,16],[5,16],[5,17],[2,17],[5,17],[5,16],[10,16],[10,10],[7,10],[7,12],[4,12],[4,9],[3,9],[3,6],[6,6],[6,3]]),pieces:s0,used:{iron:e=>({x:Math.round(4*(.5-.5*Math.max(-1,Math.min(1,1.4*Math.cos(e*3)))))/8,y:0})},raid:{shut:`door`,down:`wreck`,at:{x:10,y:.4},light:[{x:10,y:-2.2,z:5.6,way:[0,1,-.3],colour:0xd8f0ff,power:1500,inner:24,outer:58,haze:.2}]},arranged:function(e,t){let n=new Map(e.map(e=>[e.id,e])),r=e=>{let t=n.get(e),[r,i]=e.split(` `).map(Number);return t?{x:t.x-r,y:t.y-i}:null};return{...Object.fromEntries(Object.keys(n0).map(e=>[e,r(e)])),iron:r(`${e0.x} ${e0.y}`),...Object.fromEntries(t.flatMap((e,t)=>z.layout.doors[t].press?[]:Object.entries(a0(t)).map(([t,n])=>[n,t===e?{x:0,y:0}:null])))}},music:[1,2,1,0,1,2,2,2],plate:new URL(new URL(`marchmont-DUnEr3iz.plate`,import.meta.url).href,``+import.meta.url)};function u0(e,t,n){if(function(e,t){gh(e,t),_h(e),eg(e,t),t||(tg(e),ig(e),ag(e),rg(e))}(e,n),t)for(let[n,r]of Object.entries(s0)){let i=ld(n,r,t);i&&r.build(e,i)}_g(e,n),og(e,n,t?.door===null),oh(e,n),rh(e,n),t_(e,!!n),uh(e,!!n),h_(e,!!n),n||function(e){for(let[t,n]of[[5,10.2],[6,14.6]])e.lights.push({kind:`ball`,layer:`cyan`,at:[22,n,13.5],radius:.12,colour:cm,power:2200,casts:[t]})}(e),d0(e)}function d0(e){let{x:t,y:n,wall:r}=B,i=0x9a8f76;pm(e,i),mm().forEach((n,a)=>{for(let[o,s]of n?[[0,3],[7.5,r]]:[[0,r]])e.box(t,t+.2,a,a+1,o,s,i,0,`partition`)}),e.box(0,t,n,n+.2,0,r,i,0,`partition`);let a=r+.02,o=.3;e.box(-V-o,t+.2,-V-.6,n+.2,a,a+.2,0xb8ac8c,0,`cutaway`),e.box(-H.depth-V-o,0,H.y0-V-o,H.y1+V+o,a,a+.2,0xb8ac8c,0,`cutaway`)}var f0={size:l0.size,rooms:l0.rooms,picture:l0.picture,origin:l0.origin,bay:l0.bay,glass:l0.glass,hall:l0.hall,road:l0.road,mains:[],drained:.5,dust:240,build(e,t={}){let n=new nc;return u0(n,null,uv),t&&iv.build(n,t.board??{x:0,y:0}),dv(n),fv(n),pv(n),uc(n,e),n.pack()},cage:l0.cage,beat:[[5,3],[13,3],[10,3],[10,8],[12,8],[10,8],[10,3],[6,3],[6,6],[3,6],[3,9],[7,9],[7,12],[4,12],[4,9],[3,9],[3,6],[6,6],[6,3]].map(([e,t])=>({x:e,y:t})),get pieces(){return{board:iv}},hidden:{piece:`board`,at:{x:3,y:3},way:{x:0,y:1}},plate:new URL(new URL(`cleared-jNun_LT7.plate`,import.meta.url).href,``+import.meta.url)},p0=5141096,m0=6057056,h0=3965044,g0=0xb8a47c,_0=9728092,ev=0xc4b8a4,tv={x0:3,x1:4,y0:3.125,y1:3.75},nv=9196080,rv=2890772,iv={build(e,{x:t,y:n}){let{x0:r,x1:i,y0:a,y1:o}=tv;e.box(r+t,i+t,a+n,o+n,0,.02,{colour:nv,grain:`wood`,gloss:.05,rough:.25,decal:{on:`top`,at:[r+t,a+n],width:16,height:10,paint:(e,t)=>t%5==0||e===0||e===15?rv:nv}})},blocks:[]};function av(e,t){let{x0:n,x1:r,y0:i,y1:a}=tv;if(e<n||e>=r||t<i||t>=a)return;let o=Math.min(e-n,t-i);return o<.07?5784624:o<.2?1840144:262915}var ov=(e,t)=>[16,8,0].reduce((n,r)=>n+(Math.round((e>>r&255)*(1-t))<<r),0),sv=(e,t,[n,r,i,a])=>e>=n&&e<r&&t>=i&&t<a;function cv(e,t,[n,r,i,a]){if(t<i||t>=a)return;let o=(t-i)/(a-i),s=e=>L(Math.floor(t/2),e+n)*3,c=Math.min(e-(n+o*o*(r-n)*.35+s(1)),r-o*o*(r-n)*.45-s(2)-e);if(!(c<0))return c<1?0xdcd4bc:c<4+L(Math.floor(t/3),5)*3?e%4==0?_0:g0:ev}function lv(e,t,n){for(let[r,i]of n){let n=Math.hypot(e-r,t-i);if(n<.8)return 1051660;if(n<1.6+L(e+r,t)*.9)return 0xd8ccb8}}var uv=(e,t,n,r)=>{let i=r===p0?m0:r;switch(e){case`breast`:return lv(t,n,[[37,34],[42,32],[46,35],[52,33]])??cv(t,n,[6,34,15,50])??i;case`right`:return r===p0&&[[92,114,16,36],[93,111,40,66],[119,126,18,28],[127,133,26,36],[134,140,19,30]].some(e=>sv(t,n,e))?h0:lv(t,n,[[116,30],[113,37]])??i;case`left`:return t>100?cv(t,n,[106,124,15,42])??i:i;case`press`:return null;case`boards`:{let e=(t+.5)/16-H.depth,i=(n+.5)/16,a=r,o=av(e,i);if(o!==void 0)return o;let s=Math.hypot(e-5.3,i-5.4)+L(t,n)*.35;if(s<.5)return 1314830;if(s<1.05)return ov(a,.6);let c=(e-4.4)/4.6,l=5.9+c*.7+Math.sin(c*5)*.12;return c>0&&(Math.abs(i-l)<.035||Math.abs(i-l+.5)<.035)?0xa08868:e>1.9&&e<6.1&&i>1.5&&i<4.7?a===rv?a:nv:a===rv?a:ov(8153684,L(Math.floor(n/5),6)*.2)}case`hall`:return t>9&&t<26&&n>14&&n<B.y*16-18?r===2890772?r:9194532:r;case`lino`:for(let e of[[1,17,16,32],[80,96,5,20]]){if(sv(t,n,e))return r===0x9c9478?0xd4ccac:3961960;if(sv(t,n,[e[0]-2,e[1]+2,e[2]-2,e[3]+2]))return 2892824}return r;case`units`:return Math.floor(t/14)===2&&t%14>0&&n<14?n===7?3944488:1051662:r;case`carpet`:return[[52,92,8,42],[5,24,1,14],[10,54,92,106]].some(e=>sv(t,n,e))?6576260:r;case`bedroom`:{let[e,i]=[t-64,n-18],[a,o]=[t-79,n-24];return e>=0&&e<17&&i>=0&&i<22&&!(a>=0&&o>=0&&o<19)?e+i<6+L(e,i)*2?r:6315900:a>=0&&a<14&&o>=0&&o<19?a-o>7+L(a,o)*2?r:6315900:r===3947620?3684428:r}}};function dv(e){e.box(-16,-3.4,-16,20,-9.6,-9,{colour:3948616,gloss:.2,rough:.1}),e.box(-3.4,-V,-16,20,-9.4,-8.8,6052960),e.box(-7.6,-7,-16,20,-9,18,{colour:9073760,glow:{layer:`sky`,power:1.2},decal:{on:`x`,at:[20,18],width:576,height:216,paint(e,t){let n=216-t,r=e%48,i=(n-40)%72;return n<34?{glow:e%48<2?2894896:t%3?5001300:3685440}:n<40?{glow:3946548}:r>12&&r<32&&i>14&&i<56?{glow:r===22||i===35?0xa8a498:3423304}:{glow:t%9==0||(e+Math.floor(t/9)*7)%16==0?4998204:7102548}}}}),e.box(9.2,30,-20,-.7,-9.6,-9,{colour:3951664,grain:`carpet`}),e.box(-1,9.2,-20,-2.7,-9.6,-9,{colour:3951664,grain:`carpet`})}function fv(e){let t=0xf05818,n=.5,r=7.5;e.box(.15999999999999998,.8400000000000001,7.16,7.84,0,.18,2630700,.03),e.cone(n,r,.18,.95,.27,.2,t),e.cone(n,r,.95,1.5,.2,.14,0xf0ece0),e.cone(n,r,1.5,2.3,.14,.05,t);for(let t=0;t<9;t++){let n=.15+L(t,1)*.8,r=5+L(t,2)*1.1;e.box(n-1.3,n-1.2,r,r+.08,0,.06,{colour:0xb8d0d8,gloss:.4,rough:.05})}e.rod([-.05,10.1,3.4],[-.05,12.15,7.3],.035,0xc8b078),e.rod([-.05,10.1,7.3],[-.05,12.15,3.4],.035,0xc8b078),e.rod([3.7,.06,.5],[3.85,.4,.15],.025,0xc8c0a8);for(let[t,n,r]of[[9.75,12.2,.36],[10.35,12.45,.4],[9.8,13,.38],[10.3,13.3,.33],[9.85,13.75,.36],[10.4,14,.38]]){let i={colour:3158076,gloss:.2,rough:.25};e.ball(t,n,.75,r,r,.34,i),e.cone(t,n,1.45,1.85,.05,.1,i)}for(let[t,n]of[[.85,0],[1.3,1],[1.75,2]])e.box(t,t+.32,15.7+L(n,3)*.1,17.3,0,.12,{colour:0xa88450,grain:`wood`})}function pv(e){let t=0xdcdcd8;e.lights.push({kind:`panel`,layer:`sky`,at:[-6.8,-2,9],u:[0,20,0],v:[2.5,0,8],colour:t,power:115,casts:[0,1,7]}),e.lights.push({kind:`panel`,layer:`sky`,at:[12,-6.5,9],u:[0,2.5,8],v:[5,0,0],colour:t,power:65,casts:[3]});for(let[t,n,r,i,a]of[[1,1.5,7,5.5,2.2],[9.4,1,1.2,17,5.5],[1,9,7,4,2],[11.8,7.8,4.5,1.6,4],[11.8,10.8,4.5,2.5,3.5],[11.8,1,4.5,5,3.5],[11.8,14.8,4.5,3.4,3.5],[1,14.8,7,3.4,2]])e.lights.push({kind:`panel`,layer:`kitchen`,at:[t,n,8.6],u:[0,i,0],v:[r,0,0],colour:0xc8c4bc,power:a*2.2,unseen:!0})}var $=32e3,mv={home:function(e){let t=_*2,n=t/16;return y(e,t*8,!0,e=>{for(let r=0;r<8;r++){let i=e=>r*t+e*n,a=r%4==3;for(let t of a?[0,2,10]:[0,2,10,11])e(i(t),.4,e=>.9*C(e));for(let[t,n]of a?[[4,1],[7,.35],[9,.35],[14,1],[15,.4]]:[[4,1],[7,.35],[9,.35],[12,1],[15,.3]]){let a=x(r*16+t);e(i(t),.22,e=>n*Math.min(1,e*900)*(.55*a()*Math.exp(-e*24)+.5*Math.sin(b*196*e)*Math.exp(-e*30)))}for(let t=0;t<16;t+=2){let n=x(900+t),r=0;e(i(t),.07,e=>{let i=n(),a=i-r;return r=i,.12*(t%4?1:.6)*a*Math.exp(-e*60)*Math.min(1,e*900)})}}[[0,[0,3,7,10,14]],[-4,[0,4,7,11,14]]].forEach(([r,i],a)=>{let o=a*t*4,s=t*4,c=ee(174.6,r);for(let n of i)for(let r of[-.07,.07]){let i=ee(c,n+r);e(o,s,e=>.045*te(e,i,5)*S(e,s,.5,.5)*(.75+.25*Math.sin(b*e/(t*2))))}for(let r=0;r<4;r++)for(let[i,a,s]of[[0,5,0],[6,3,0],[10,5,r%2?3:-2]]){let l=ee(c/4,s),u=a*n;e(o+r*t+i*n,u,e=>.75*Math.sin(b*l*e+.4*Math.sin(b*l*2*e))*S(e,u,.01,.05))}})})}($),pulse:function(e){let t=_/4,n=t*8;return y(e,n*4,!0,e=>{for(let n=0;n<32;n++){let r=ee(41.2,n%8==7?1:n%8==3?12:0),i=3+Math.round(n/31*9),a=t*.8;e(n*t,a,e=>.62*te(e,r,i)*Math.exp(-e*7)*S(e,a,.004,.03))}for(let r=0;r<4;r++)for(let i of[0,1.5])e(r*n+i*t,.4,e=>(i?.5:.9)*C(e));let r=n*4;for(let t of[329.6,349.2])e(0,r,e=>.05*Math.sin(b*t*e)*S(e,r,r*.9,.2))})}($),bang:function(e){return y(e,1.6,!1,e=>{let t=x(7),n=x(11),r=0;e(0,1.6,e=>(r+=(t()-r)*.25,2.4*r*Math.exp(-e*7)*Math.min(1,e*2e3))),e(0,.6,e=>1.6*C(e)),e(.24,.5,e=>1.1*C(e)+.35*n()*Math.exp(-e*22))})}($),glass:function(e){return y(e,1.6,!1,e=>{let t=x(23),n=x(31),r=0;e(0,.5,e=>{let n=t(),i=n-r;return r=n,1.1*i*Math.exp(-e*14)*Math.min(1,e*2e3)});for(let t=0;t<26;t++){let r=.02+.9*(t/26)**1.6,i=2100+1500*(1+n()),a=.2*(1-t/30);e(r,.3,e=>a*(Math.sin(b*i*e)+.5*Math.sin(b*i*1.52*e))*Math.exp(-e*26)*S(e,.3,.001,.05))}})}($),turn:function(e){return y(e,1.8,!1,e=>{e(0,.5,e=>.7*C(e)),[[659.3,.2],[987.8,.12],[1975.5,.04]].forEach(([t,n],r)=>e(0,1.8,e=>n*Math.sin(b*t*e)*Math.exp(-e*(2.6+r*1.5))*S(e,1.8,.003,.2)))})}($),tick:T($),choose:E($),back:ne($),refuse:re($)},hv=[[.6,14e3],[.54,4500],[.48,1800]],gv=.12,_v=.3,ey=.6;function ty(){let e=new AudioContext,t=e.createGain();t.connect(e.destination);let n=t=>{let n=e.createBuffer(1,t.length,$);return n.copyToChannel(t,0),n},r=Object.fromEntries(Object.entries(mv).map(([e,t])=>[e,n(t)])),i=(n,i,a)=>{let o=e.createBufferSource(),s=e.createGain(),c=e.createBiquadFilter();o.buffer=r[n],o.loop=i,s.gain.value=a,c.frequency.value=16e3;let l=e.createGain(),u=e.createWaveShaper(),d=e.createGain(),f=e.createStereoPanner();return u.curve=new Float32Array([-1,0,1]),o.connect(l).connect(u).connect(d).connect(c).connect(s).connect(f).connect(t),o.start(),{source:o,gain:s,filter:c,drive:l,rail:d,side:f,began:e.currentTime}},a=null,o=null,s=null,c=0,l=0,u=({source:t,gain:n},r)=>{n.gain.setTargetAtTime(0,e.currentTime,r/4),t.stop(e.currentTime+r)},d=({source:t,drive:n,rail:r})=>{let i=e.currentTime,a=Array.from({length:128},(e,t)=>function(e){let t=Math.min(1,e/v);return{turning:1-t,rail:1-t**3}}(t/127*v));t.playbackRate.cancelScheduledValues(i),t.playbackRate.setValueCurveAtTime(a.map(e=>e.turning),i,v),n.gain.setValueCurveAtTime(a.map(e=>1/Math.max(e.rail,.02)),i,v),r.gain.setValueCurveAtTime(a.map(e=>e.rail),i,v),t.stop(i+v)};return{mute(n){t.gain.setTargetAtTime(+!n,e.currentTime,.03)},untilBar(){if(!a)return 0;let t=_*2;return t-(e.currentTime-a.began)%t},cue(e){e!==`quiet`&&i(e,!1,.5)},hear({walls:t,far:n,pan:r,power:f,raid:p,turns:m,blows:h=0}){let g=e.currentTime;if(t===null||!f)a&&=(t===null?u(a,.4):d(a),null);else{(a??=i(`home`,!0,0)).source.playbackRate.setTargetAtTime(1-gv*(1-f),g,.04);let[e,o]=hv[t];a.gain.gain.setTargetAtTime(e*(1-_v*n),g,ey),a.filter.frequency.setTargetAtTime(o,g,ey),a.side.pan.setTargetAtTime(r,g,.15)}m>c&&i(`turn`,!1,.6),c=m,h>l&&i(`bang`,!1,.6),l=h,p!==s&&(p&&!o?(p===`burst`&&i(`bang`,!1,.9),o=i(`pulse`,!0,0),o.gain.gain.setTargetAtTime(.7,g,.15)):p===`burst`&&o&&(o.filter.frequency.setTargetAtTime(16e3,g,.4),o.gain.gain.setTargetAtTime(.7,g,.4)),p===`crash`&&i(`glass`,!1,.8),o&&(p===`held`||p===`turns`)&&(o.filter.frequency.setTargetAtTime(340,g,.12),o.gain.gain.setTargetAtTime(.5,g,.2)),!p&&o&&(u(o,.8),o=null),s=p)}}}export{na as $,sl as A,L as B,nu as C,tu as D,ou as E,I as F,P as G,cs as H,oc as I,os as J,is as K,fc as L,gc as M,hc as N,ml as O,R as P,ea as Q,nc as R,au as S,iu as T,ss as U,uc as V,ns as W,ua as X,to as Y,ga as Z,du as _,r as _t,am as a,me as at,gu as b,mp as c,_ as ct,gf as d,p as dt,ta as et,ep as f,d as ft,hu as g,t as gt,uu as h,n as ht,z as i,pe as it,_c as j,el as k,fp as l,m as lt,_u as m,u as mt,f0 as n,O as nt,im as o,le as ot,cd as p,l as pt,rs as q,l0 as r,de as rt,nm as s,ae as st,ty as t,N as tt,lp as u,f as ut,mu as v,ru as w,pu as x,fu as y,cc as z};