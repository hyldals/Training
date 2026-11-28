const G=215,L={th:40,sh:40,ua:30,fa:30,to:56},R=Math.PI/180;
const lv=(a,b,u)=>a+(b-a)*u,lp=(a,b,u)=>[lv(a[0],b[0],u),lv(a[1],b[1],u)];
const P=(hip,tor,f1,f2,h1,h2,o)=>Object.assign({hip,tor,f1,f2,h1,h2,hd:tor,cv:0},o||{});
const mix=(a,b,u)=>({hip:lp(a.hip,b.hip,u),tor:lv(a.tor,b.tor,u),f1:lp(a.f1,b.f1,u),f2:lp(a.f2,b.f2,u),h1:lp(a.h1,b.h1,u),h2:lp(a.h2,b.h2,u),hd:lv(a.hd,b.hd,u),cv:lv(a.cv,b.cv,u)});
const ease=u=>u*u*(3-2*u);
function ik(r,t,l1,l2,s){const dx=t[0]-r[0],dy=t[1]-r[1],d=Math.hypot(dx,dy);
const dd=Math.min(l1+l2-.01,Math.max(Math.abs(l1-l2)+.01,d)),th=Math.atan2(dy,dx),al=Math.acos((l1*l1+dd*dd-l2*l2)/(2*l1*dd)),a=th+s*al;
return[[r[0]+l1*Math.cos(a),r[1]+l1*Math.sin(a)],[r[0]+dd*Math.cos(th),r[1]+dd*Math.sin(th)]]}
function solve(p,bd){bd=bd||[-1,-1,1];const t=p.tor*R,sn=Math.sin(t),cs=Math.cos(t);
const hip=p.hip,sh=[hip[0]+L.to*sn,hip[1]-L.to*cs];
const hr=p.hd*R,hd=[sh[0]+17*Math.sin(hr),sh[1]-17*Math.cos(hr)];
const k1=ik(hip,p.f1,L.th,L.sh,bd[0]),k2=ik(hip,p.f2,L.th,L.sh,bd[1]);
const e1=ik(sh,[sh[0]+p.h1[0],sh[1]+p.h1[1]],L.ua,L.fa,bd[2]),e2=ik(sh,[sh[0]+p.h2[0],sh[1]+p.h2[1]],L.ua,L.fa,bd[2]);
const c=p.cv*2,ctrl=[(hip[0]+sh[0])/2-Math.cos(t)*c,(hip[1]+sh[1])/2-Math.sin(t)*c];
return{hip,sh,hd,ctrl,k1:k1[0],f1:k1[1],k2:k2[0],f2:k2[1],e1:e1[0],h1:e1[1],e2:e2[0],h2:e2[1]}}
const total=ex=>ex.dur.reduce((a,b)=>a+b,0);
function poseAt(ex,T){const tot=total(ex);let tt=T%tot,i=0;while(i<ex.dur.length-1&&tt>ex.dur[i]){tt-=ex.dur[i];i++}
const a=ex.poses[i],b=ex.poses[(i+1)%ex.poses.length],u=Math.min(1,tt/ex.dur[i]);return mix(a,b,ex.lin?u:ease(u))}
function bounds(ex){let mn=1e9,mx=-1e9;const tot=total(ex);
for(let t=0;t<tot;t+=tot/48){const s=solve(poseAt(ex,t),ex.bend);
[s.hip,s.sh,s.hd,s.k1,s.f1,s.k2,s.f2,s.e1,s.h1,s.e2,s.h2].forEach(q=>{mn=Math.min(mn,q[0]);mx=Math.max(mx,q[0])})}
if(ex.ext){mn=Math.min(mn,ex.ext[0]);mx=Math.max(mx,ex.ext[1])}return[mn,mx]}

const HG1=[3,58],HG2=[-1,58],RK1=[12,6],RK2=[10,8],OV1=[6,-57],OV2=[3,-57];
const BOX='<rect class="envf" x="195" y="180" width="75" height="35" rx="3"/>';
const WALL='<rect class="envf" x="172" y="30" width="12" height="185" rx="2"/>';
const MAT='<rect class="envf" x="95" y="40" width="210" height="150" rx="10"/>';
const BENCHB='<rect class="envf" x="96" y="179" width="44" height="36" rx="3"/>';
const BENCHH='<rect class="envf" x="85" y="178" width="60" height="37" rx="3"/>';
const WALL2='<rect class="envf" x="104" y="30" width="16" height="185" rx="2"/>';
const MAT2='<rect class="envf" x="80" y="45" width="200" height="140" rx="10"/>';
const circ=(a,r)=>[r*Math.cos(a*R),r*Math.sin(a*R)];
const ARM=[90,45,0,-45,-90,-135,180,135].map(a=>P([170,135],0,[180,G],[162,G],circ(a,57),circ(a,57)));
const WK=[
P([170,138],0,[190,G],[150,G],OV1,OV2),
P([170,138],0,[162,G],[172,G-18],OV1,OV2),
P([170,138],0,[150,G],[190,G],OV1,OV2),
P([170,138],0,[172,G-18],[162,G],OV1,OV2)];

const EX={
thruster:{cues:['Squat med vægtene ved skuldrene og albuerne fremme','Drøn op gennem hælene og pres vægtene lodret op i én bevægelse'],
poses:[P([170,135],0,[180,G],[162,G],RK1,RK2),P([152,172],22,[182,G],[164,G],RK1,RK2),P([170,135],0,[180,G],[162,G],OV1,OV2)],dur:[.8,.7,.8]},
row:{cues:['Hofterne bagud, ret ryg og ca. 65° foroverbøjet','Træk albuerne mod hofterne og klem skulderbladene sammen'],
poses:[P([150,142],65,[180,G],[166,G],[4,58],[0,58]),P([150,142],65,[180,G],[166,G],[-9,30],[-12,30])],dur:[.9,1]},
stepup:{cues:['Hele foden på kassen, og pres op med forreste ben','Stå helt op, og sænk dig kontrolleret ned igen'],env:BOX,ext:[150,275],
poses:[P([150,135],0,[160,G],[140,G],HG1,HG2),P([176,128],8,[218,180],[162,G-10],HG1,HG2),P([220,104],0,[226,180],[212,180],HG1,HG2),P([176,128],8,[218,180],[162,G-10],HG1,HG2)],dur:[.8,.8,.8,.8]},
rdl:{cues:['Næsten strakte ben, og skub hofterne bagud','Vægtene glider langs benene til midt på skinnebenet, ryggen lige'],
poses:[P([156,135],0,[162,G],[150,G],[5,58],[1,58]),P([132,142],70,[162,G],[150,G],[6,58],[2,58])],dur:[1.1,1.1]},
chest:{cues:['Albuerne ca. 45° fra kroppen, ned til de rører gulvet','Pres op til strakte arme, og hold fødderne i gulvet'],
poses:[P([215,G-8],-90,[250,G],[244,G],[3,-58],[1,-57]),P([215,G-8],-90,[250,G],[244,G],[18,-20],[16,-21])],dur:[1,.9]},
lunge:{cues:['Tag et langt skridt bagud, bagerste knæ næsten i gulvet','Forreste knæ over anklen, og pres op gennem forreste hæl'],
poses:[P([192,135],0,[204,G],[182,G],HG1,HG2),P([190,150],5,[204,G],[160,G-26],HG1,HG2),P([176,166],5,[206,G],[122,G],HG1,HG2),P([190,150],5,[204,G],[160,G-26],HG1,HG2)],dur:[.7,.6,.7,.6]},
renegade:{cues:['Planke på vægtene, fødderne bredt og stram mave','Ro én vægt op mod hoften uden at hofterne drejer'],
poses:[P([171,176],61,[101,G],[95,G],[2,60],[-3,60]),P([171,176],61,[101,G],[95,G],[-30,22],[-3,60]),P([171,176],61,[101,G],[95,G],[2,60],[-3,60]),P([171,176],61,[101,G],[95,G],[2,60],[-30,22])],dur:[.8,.8,.8,.8]},
goblet:{cues:['Hold én vægt tæt ind til brystet med albuerne nede','Sæt dig dybt med oprejst bryst, og knæene ud over tæerne'],
poses:[P([170,135],0,[185,G],[157,G],[14,14],[14,14]),P([150,170],18,[185,G],[157,G],[14,14],[14,14])],dur:[.9,1]},
carry:{cues:['Vægt låst over hovedet med overarmen ved øret','Gå kontrolleret med oprejst overkrop og stram mave'],ticks:true,poses:WK,dur:[.45,.45,.45,.45]},
armcircle:{cues:['Store, kontrollerede cirkler med strakte arme','Skift retning, og lad udslaget vokse gradvist'],nodb:true,lin:true,poses:ARM,dur:[.25,.25,.25,.25,.25,.25,.25,.25]},
bwsquat:{cues:['Fødderne i skulderbredde, og arme frem som modvægt','Sæt dig ned og tilbage, og pres op gennem hælene'],nodb:true,
poses:[P([170,135],0,[185,G],[157,G],[56,4],[55,6]),P([150,170],18,[185,G],[157,G],[56,4],[55,6])],dur:[.9,1]},
fold:{cues:['Bløde knæ, og lad overkroppen hænge tungt fra hofterne','Svaj blidt fra side til side, og slap af i nakken'],nodb:true,bend:[-1,-1,-1],
poses:[P([150,136],170,[156,G],[150,G],[6,18],[4,18],{cv:12}),P([152,136],168,[156,G],[150,G],[6,18],[4,18],{cv:16})],dur:[2.2,2.2]},
mountain:{cues:['Stå højt med fødderne under hofterne, og løft armene ved indånding','Sænk armene ved udånding, og slap af i skuldrene'],nodb:true,
poses:[P([170,135],0,[176,G],[164,G],[11,13],[9,14]),P([170,135],0,[176,G],[164,G],OV1,OV2)],dur:[3.5,3.5]},
catcow:{cues:['Ånd ind og løft brystet (ko), ånd ud og rund ryggen (kat)','Bevæg dig langsomt, og lad vejrtrækningen styre tempoet'],nodb:true,
poses:[P([125,171],69,[85,211],[80,211],[0,59],[-3,59],{hd:30,cv:-13}),P([125,171],69,[85,211],[80,211],[0,59],[-3,59],{hd:128,cv:15})],dur:[2.4,2.4]},
lowlunge:{cues:['Bagerste knæ i gulvet, forreste knæ over anklen','Pres hoften let frem, og løft armene for et dybere stræk'],nodb:true,
poses:[P([140,180],0,[190,G],[74,211],[8,-56],[5,-56]),P([145,183],5,[190,G],[74,211],[8,-56],[5,-56])],dur:[3,3]},
pigeon:{cues:['Forreste ben foldet foran, bagerste ben strakt bagud','Fold overkroppen frem over benet, og slap af i hoften'],nodb:true,bend:[-1,-1,-1],
poses:[P([140,203],60,[148,212],[64,212],[43,37],[40,37]),P([140,203],78,[148,212],[64,212],[37,20],[34,20])],dur:[3,3]},
seatfold:{cues:['Bøj frem fra hofterne med lang ryg, ikke fra lænden','Stop hvor du mærker strækket, og slap af i nakken'],nodb:true,bend:[-1,-1,-1],
poses:[P([105,206],15,[183,212],[180,212],[5,58],[3,58]),P([105,206],78,[183,212],[180,212],[24,18],[22,18])],dur:[3,3]},
fig4:{cues:['Læg anklen over det modsatte knæ, og træk benet ind mod brystet','Pres knæet på det øverste ben let væk for et dybere stræk i balden'],nodb:true,bend:[1,-1,1],
poses:[P([200,207],-90,[228,179],[245,G],[59,3],[57,3]),P([200,207],-90,[182,171],[215,150],[52,-45],[50,-45])],dur:[2.5,2.5]},
twist:{cues:['Lad begge knæ falde til én side, og hold armene ud til siderne','Hold skuldrene i gulvet, og skift side'],nodb:true,noground:true,env:MAT,
poses:[P([230,115],-90,[240,175],[236,170],[0,-58],[0,58]),P([230,115],-90,[240,55],[236,60],[0,-58],[0,58])],dur:[3,3]},
hbaby:{cues:['Træk knæene mod armhulerne, og grib fat om fødder eller skinneben','Gyng blidt frem og tilbage'],nodb:true,
poses:[P([200,207],-90,[195,145],[190,143],[40,-45],[38,-44]),P([208,207],-90,[203,148],[198,146],[40,-45],[38,-44])],dur:[1.6,1.6]},
bridge:{cues:['Pres gennem hælene, og løft hoften til en lige linje fra knæ til skulder','Spænd balden, og sænk langsomt igen'],nodb:true,
poses:[P([185,206],-90,[225,G],[218,G],[59,3],[56,3]),P([178,160],-147,[225,G],[218,G],[59,3],[56,3],{hd:-90})],dur:[1.8,1.8]},
child:{cues:['Sid tilbage på hælene, pande mod gulvet og arme frem','Ånd dybt ned i lænden, og lad ryggen blive tung'],nodb:true,
poses:[P([115,196],80,[112,210],[108,210],[55,26],[52,26],{hd:100}),P([115,196],85,[112,210],[108,210],[55,26],[52,26],{hd:104})],dur:[2.6,2.6]},
dogrun:{cues:['Fra nedadgående hund: træd én fod frem mellem hænderne','Tilbage til hunden, og skift ben efter 5 gentagelser'],nodb:true,
poses:[P([118,134],131,[95,211],[91,211],[45,40],[43,40]),P([122,140],128,[140,190],[91,211],[39,36],[37,36]),P([128,186],70,[190,G],[58,G],[24,44],[22,44]),P([122,140],128,[140,190],[91,211],[39,36],[37,36])],dur:[1.2,1.2,1.2,1.2]},
wall:{cues:['Læg dig med benene op ad væggen og hofterne tæt på','Slap af, og træk vejret dybt ned i maven'],nodb:true,env:WALL,ext:[60,190],
poses:[P([145,207],-90,[165,130],[166,131],[58,4],[56,4]),P([145,207],-90,[165,130],[166,131],[56,14],[54,14])],dur:[3,3]}
,
legswing:{cues:['Sving benet frem og tilbage fra hoften med et stabilt standben','Hold overkroppen oprejst, og øg udslaget gradvist'],nodb:true,
poses:[P([170,135],0,[168,G],[221,196],[14,40],[10,42]),P([170,135],0,[168,G],[130,204],[14,40],[10,42])],dur:[.8,.8]},
hipcircle:{cues:['Løft knæet, og tegn store cirkler med hoften','Skift retning efter et par gentagelser, og stå stabilt'],nodb:true,lin:true,
poses:[0,45,90,135,180,225,270,315].map(a=>P([170,135],0,[168,G],[184+16*Math.cos(a*R),187+16*Math.sin(a*R)],[14,40],[10,42])),dur:[.25,.25,.25,.25,.25,.25,.25,.25]},
walklunge:{cues:['Tag et langt skridt frem, og sænk det bagerste knæ mod gulvet','Pres op og frem, og skift ben i et roligt tempo'],nodb:true,ticks:true,
poses:[P([170,135],0,[175,G],[165,G],[14,40],[10,42]),P([170,168],0,[205,G],[130,G],[14,40],[10,42]),P([170,135],0,[175,G],[165,G],[14,40],[10,42]),P([170,168],0,[130,G],[205,G],[14,40],[10,42])],dur:[.7,.7,.7,.7]},
backsquat:{cues:['Stang på øvre ryg, albuerne let tilbage og brystet højt','Sæt dig dybt med spændt mave, og pres op gennem hele foden'],nodb:true,bar:'sh',
poses:[P([170,135],0,[180,G],[162,G],[-2,16],[-4,18]),P([148,170],28,[184,G],[170,G],[-2,16],[-4,18])],dur:[1.3,1.1]},
sldl:{cues:['Stå på ét ben med blødt knæ, og skub hoften bagud','Bagerste ben strakt i forlængelse af ryggen, hofterne vandret'],
poses:[P([160,135],0,[168,G],[158,G-8],HG1,HG2),P([150,142],82,[170,G],[76,138],[4,58],[2,58])],dur:[1.2,1.2]},
bulgarian:{cues:['Bagerste fod på bænken, og forreste fod langt nok frem','Sænk lodret ned, og pres op gennem forreste hæl'],env:BENCHB,ext:[90,215],
poses:[P([178,138],5,[196,G],[118,175],HG1,HG2),P([172,172],5,[200,G],[118,175],HG1,HG2)],dur:[1.1,1.1]},
hipthrust:{cues:['Overryggen mod bænken og stangen over hoften','Pres hoften op til en lige linje fra knæ til skulder, og spænd balden'],nodb:true,bar:'hip',env:BENCHH,ext:[80,235],
poses:[P([182,198],-64,[225,G],[218,G],[50,25],[48,25],{hd:-90}),P([186,172],-90,[225,G],[218,G],[56,0],[54,0],{hd:-90})],dur:[1,1]},
frontsquat:{cues:['Vægtene ved skuldrene, albuerne fremme og brystet højt','Sænk dig i 3 sek til dyb squat, og pres op gennem hele foden'],
poses:[P([170,135],0,[180,G],[162,G],RK1,RK2),P([152,172],22,[182,G],[164,G],RK1,RK2)],dur:[1.4,1]},
slhipthrust:{cues:['Overryggen mod bænk eller sofa og vægten på hoften','Pres op på ét ben, hold 1 sek øverst, og sænk i 3 sek'],nodb:true,bar:'hip',env:BENCHH,ext:[80,235],
poses:[P([182,198],-64,[225,G],[220,160],[50,25],[48,25],{hd:-90}),P([186,172],-90,[225,G],[224,132],[56,0],[54,0],{hd:-90})],dur:[1,1]},
jumpsquat:{cues:['Sæt dig ned, og hop eksplosivt op med armene fremad og op','Land blødt med bøjede knæ, og gå direkte ind i næste'],nodb:true,
poses:[P([150,170],25,[186,G],[172,G],[-18,42],[-20,44]),P([170,118],0,[178,198],[164,198],OV1,OV2)],dur:[.45,.4]},
calf:{cues:['Stå på ét ben, og pres op på tæerne så højt som muligt','Sænk langsomt og kontrolleret ned, uden at hvile i bunden'],
poses:[P([170,135],0,[170,G],[152,190],HG1,HG2),P([170,127],0,[172,G-8],[152,182],HG1,HG2)],dur:[.9,.9]},
jjack:{cues:['Hop fødderne ud og armene op over hovedet','Hop sammen igen, og hold et jævnt tempo'],nodb:true,
poses:[P([170,135],0,[174,G],[166,G],[9,57],[-9,57]),P([170,130],0,[196,208],[144,208],[32,-51],[-32,-51])],dur:[.35,.35]},
highknee:{cues:['Løft knæene til hoftehøjde, og pump armene i modsat takt','Land på forfoden, og hold overkroppen oprejst'],nodb:true,
poses:[P([170,133],0,[185,170],[166,G],[-16,34],[20,20]),P([170,133],0,[166,G],[185,170],[20,20],[-16,34])],dur:[.22,.22]},
buttkick:{cues:['Før hælene mod balden, og hold knæene nede','Pump armene, og løb let på forfoden'],nodb:true,
poses:[P([170,133],0,[154,143],[166,G],[-16,34],[20,20]),P([170,133],0,[166,G],[154,143],[20,20],[-16,34])],dur:[.25,.25]},
burpee:{cues:['Ned med hænderne, og hop fødderne tilbage i planke','Hop fødderne ind, og spring eksplosivt op med armene over hovedet'],nodb:true,
poses:[P([172,125],0,[178,198],[164,198],OV1,OV2),P([140,172],62,[180,G],[172,G],[14,60],[12,60]),P([171,177],62,[100,G],[94,G],[2,60],[-3,60]),P([140,172],62,[180,G],[172,G],[14,60],[12,60])],dur:[.5,.45,.45,.5]},
mclimber:{cues:['Planke med hænderne under skuldrene og stram mave','Drag knæene skiftevis mod brystet i højt tempo'],nodb:true,
poses:[P([171,177],62,[178,205],[94,G],[2,60],[-3,60]),P([171,177],62,[100,G],[178,205],[2,60],[-3,60])],dur:[.28,.28]},
jlunge:{cues:['Hop op, og skift ben i luften','Land blødt med bøjede knæ, og hold overkroppen oprejst'],nodb:true,
poses:[P([170,168],0,[200,G],[125,G],[12,22],[-8,26]),P([170,125],0,[175,198],[165,198],[12,22],[-8,26]),P([170,168],0,[125,G],[200,G],[-8,26],[12,22]),P([170,125],0,[165,198],[175,198],[-8,26],[12,22])],dur:[.35,.3,.35,.3]},
plankjack:{cues:['Planke med hænderne under skuldrene og stram mave','Hop fødderne ud og ind, og hold hofterne stille'],nodb:true,noground:true,env:MAT2,
poses:[P([175,115],-90,[249,119],[249,111],[0,14],[0,-14]),P([175,115],-90,[247,143],[247,87],[0,14],[0,-14])],dur:[.35,.35]},
march:{cues:['Gå på stedet i roligt tempo, og sving armene afslappet','Træk vejret dybt ind gennem næsen og ud gennem munden'],nodb:true,
poses:[P([170,138],0,[190,G],[150,G],[12,36],[-8,42]),P([170,138],0,[162,G],[172,G-18],[0,50],[0,50]),P([170,138],0,[150,G],[190,G],[-8,42],[12,36]),P([170,138],0,[172,G-18],[162,G],[0,50],[0,50])],dur:[.5,.5,.5,.5]},
pelvictilt:{cues:['Ryg mod gulvet, og ånd ud, mens du ruller bækkenet bagud','Ånd ind, og slip tilbage til en neutral ryg'],nodb:true,
poses:[P([185,206],-90,[225,G],[218,G],[59,3],[56,3],{cv:-6}),P([185,206],-90,[225,G],[218,G],[59,3],[56,3],{cv:2})],dur:[2,2]},
savasana:{cues:['Læg dig fladt med arme og ben afslappet ud til siden','Ånd dybt ned i maven, og slip spændinger ved udånding'],nodb:true,
poses:[P([180,207],-90,[258,210],[254,210],[58,4],[56,4],{cv:-5}),P([180,207],-90,[258,210],[254,210],[58,4],[56,4],{cv:0})],dur:[3,3]},
hundred:{cues:['Løft hoved og skuldre, og stræk benene ud i en skrå vinkel','Pump armene, og ånd ind på 5 pump og ud på 5 pump'],nodb:true,
poses:[P([200,207],-80,[255,152],[251,150],[60,6],[58,4],{hd:-55}),P([200,207],-80,[255,152],[251,150],[60,16],[58,14],{hd:-55})],dur:[.2,.2]},
slegs:{cues:['Træk ét knæ ind mod brystet, og stræk det andet ben skråt ud','Skift ben i et roligt tempo, og hold overkroppen løftet'],nodb:true,
poses:[P([200,207],-80,[230,165],[255,152],[45,-29],[43,-27],{hd:-55}),P([200,207],-80,[255,152],[230,165],[45,-29],[43,-27],{hd:-55})],dur:[.9,.9]},
dlegs:{cues:['Træk begge knæ ind, og omfavn dem med armene','Stræk arme over hovedet og ben skråt ud, og cirkl armene tilbage'],nodb:true,
poses:[P([200,207],-80,[230,165],[226,163],[45,-29],[43,-27],{hd:-55}),P([200,207],-80,[255,152],[251,150],[-50,-28],[-48,-26],{hd:-55})],dur:[1.2,1.2]},
deadbug:{cues:['Ryg mod gulvet, arme op og knæ i 90°','Stræk modsat arm og ben ud, uden at lænden letter fra gulvet'],nodb:true,
poses:[P([200,207],-90,[240,167],[236,165],[0,-58],[-2,-58]),P([200,207],-90,[240,167],[275,195],[-56,-14],[-2,-58]),P([200,207],-90,[240,167],[236,165],[0,-58],[-2,-58]),P([200,207],-90,[275,195],[236,165],[0,-58],[-56,-14])],dur:[.8,.8,.8,.8]},
birddog:{cues:['Stræk modsat arm og ben ud, og hold hofterne vandrette','Hold stillingen, og skift side'],nodb:true,
poses:[P([125,171],69,[85,211],[80,211],[0,59],[-3,59],{hd:75}),P([125,171],69,[85,211],[46,168],[58,-8],[-3,59],{hd:75}),P([125,171],69,[85,211],[46,168],[58,-8],[-3,59],{hd:75}),P([125,171],69,[85,211],[80,211],[0,59],[-3,59],{hd:75}),P([125,171],69,[46,168],[80,211],[0,59],[56,-8],{hd:75}),P([125,171],69,[46,168],[80,211],[0,59],[56,-8],{hd:75})],dur:[.9,1.5,.9,.9,1.5,.9]},
mplank:{cues:['Underarme i gulvet, knæ ned, og kroppen i én lang linje','Spænd mave og balde, og hold nakken neutral'],nodb:true,
poses:[P([147,198],71,[89,177],[86,174],[32,30],[30,30]),P([147,196],70,[89,177],[86,174],[32,30],[30,30])],dur:[2,2]},
sidepl:{cues:['Underarm i gulvet, og løft hoften op i en lang linje','Stram mave, og hold skuldre og hofter stabile'],nodb:true,
poses:[P([194,192],-73,[250,210],[270,185],[0,36],[0,-58]),P([194,190],-73,[250,210],[270,183],[0,36],[0,-58])],dur:[2,2]},
bridgehold:{cues:['Pres gennem hælene, og løft hoften op','Hold 3 sekunder øverst, og spænd balden, inden du sænker'],nodb:true,
poses:[P([185,206],-90,[225,G],[218,G],[59,3],[56,3]),P([178,160],-147,[225,G],[218,G],[59,3],[56,3],{hd:-90}),P([178,160],-147,[225,G],[218,G],[59,3],[56,3],{hd:-90})],dur:[1.2,3,1.2]},
wallsit:{cues:['Ryggen mod væggen, og knæene i 90° over anklerne','Træk navlen ind mod rygsøjlen, og ånd roligt'],nodb:true,env:WALL2,ext:[100,230],
poses:[P([130,170],0,[172,G],[168,G],[30,50],[28,52]),P([130,169],0,[172,G],[168,G],[30,50],[28,52])],dur:[2,2]},
sphinx:{cues:['Lig på maven med underarmene i gulvet og albuerne under skuldrene','Løft brystet blidt, og lad nakken være lang'],nodb:true,
poses:[P([140,207],55,[62,210],[58,210],[30,35],[28,36]),P([140,207],48,[62,210],[58,210],[34,40],[32,41])],dur:[2.5,2.5]},
seated:{cues:['Sid i kræmmersæde med lang rygsøjle og afslappede skuldre','Følg vejrtrækningen, og slip spændinger i nakke og kæbe'],nodb:true,
poses:[P([170,204],0,[172,G-2],[168,G-2],[38,50],[34,52]),P([170,204],-2,[172,G-2],[168,G-2],[40,48],[36,50])],dur:[3,3]},
thread:{cues:['Fra alle fire: før den ene arm ind under kroppen','Sænk skulder og kind mod gulvet, og ånd roligt'],nodb:true,
poses:[P([125,171],69,[85,211],[80,211],[0,59],[-3,59],{hd:75}),P([125,171],84,[85,211],[80,211],[-18,36],[-4,50],{hd:100})],dur:[2,2.2]},
hipcirc:{cues:['Fra alle fire: løft ét knæ, og tegn langsomme cirkler','Skift retning og side, og hold ryggen rolig'],nodb:true,lin:true,
poses:[0,45,90,135,180,225,270,315].map(a=>P([125,171],69,[85,211],[88+15*Math.cos(a*R),172+15*Math.sin(a*R)],[0,59],[-3,59],{hd:75})),dur:[.3,.3,.3,.3,.3,.3,.3,.3]},
dogpedal:{cues:['Fra nedadgående hund: bøj skiftevis det ene knæ','Pedalér blidt, og træk vejret roligt'],nodb:true,
poses:[P([118,134],131,[95,211],[104,196],[45,40],[43,40]),P([118,134],131,[104,196],[91,211],[45,40],[43,40])],dur:[1,1]}

};
if(typeof module!=='undefined')module.exports={EX,solve,poseAt,bounds,G};

const S=(key,o)=>Object.assign({key},o);
function dumbbell(){const s=[];
s.push(S('armcircle',{section:'Opvarmning',title:'Armcirkler og skulderrul',big:'5',unit:'min dynamisk opvarmning',note:'Øg bevægeudslaget gradvist'}));
s.push(S('bwsquat',{section:'Opvarmning',title:'Bodyweight squats',big:'Let',unit:'intensitet, uden vægt',note:'Del af de 5 min. Let håndvægt kan aktivere musklerne'}));
const rest=n=>S('mountain',{title:'Hvil',big:String(n),unit:'sek mellem runder',secs:n,cues:['Ryst arme og ben ud, og tag en tår vand','Gør klar til næste runde fra øvelse 1']});
const circuit=(n,rounds,rs,list)=>{for(let r=1;r<=rounds;r++){list.forEach((e,i)=>s.push(Object.assign({},e,{section:'Kreds '+n+' · '+rounds+' runder',ctx:'Kreds '+n+' af 3 · Runde '+r+' af '+rounds+' · Øvelse '+(i+1)+' af '+list.length})));
if(r<rounds)s.push(Object.assign(rest(rs),{section:'Kreds '+n+' · '+rounds+' runder',ctx:'Kreds '+n+' af 3 · Hvil efter runde '+r}))}};
circuit(1,3,60,[
S('thruster',{title:'Dumbbell Thrusters',big:'10–12',unit:'reps',note:'Moderat intensitet'}),
S('row',{title:'Bent-Over Rows',big:'12',unit:'reps',note:'Stop 1–2 reps før udmattelse'}),
S('stepup',{title:'Step-Ups',big:'10',unit:'reps pr. ben',note:'Moderat intensitet'})]);
circuit(2,3,60,[
S('rdl',{title:'Romanian Deadlifts',big:'12',unit:'reps',note:'Stop 1–2 reps før udmattelse'}),
S('chest',{title:'Chest Press',big:'10–12',unit:'reps',note:'Gulv eller bænk · moderat intensitet'}),
S('lunge',{title:'Reverse Lunges',big:'10',unit:'reps pr. ben',note:'Moderat intensitet'})]);
circuit(3,2,90,[
S('renegade',{title:'Renegade Rows',big:'8',unit:'reps pr. arm',note:'Moderat intensitet'}),
S('goblet',{title:'Goblet Squats',big:'15',unit:'reps',note:'Moderat intensitet'}),
S('carry',{title:'Overhead Carry',big:'30',unit:'sek',secs:30,note:'Moderat intensitet'})]);
s.push(S('fold',{section:'Nedkøling',title:'Statisk udstrækning',big:'5',unit:'min · hold hvert stræk 30 sek',secs:30,note:'Fokus på skuldre, hofter og ben',cues:['Rolig vejrtrækning, og gå ikke ud over smertegrænsen','Sving gerne tilbage hertil, når du skal holde et stræk']}));
return s}

function yoga(){const A='Opvarmning · 5 min',B='Hofte og ben · 15 min',C='Core og ryg · 15 min',D='Hele kroppen · 10 min',E='Nedkøling · 5 min';
return[
S('catcow',{section:A,title:'Cat-cow',big:'5',unit:'min blid opvarmning',secs:300,note:'Tag også bløde rygrotationer og skulderrul'}),
S('lowlunge',{section:B,title:'Low Lunge',big:'60–90',unit:'sek pr. side',secs:90,note:'Stræk af hoftebøjer'}),
S('pigeon',{section:B,title:'Pigeon Pose',big:'90',unit:'sek pr. side',secs:90,note:'Åbning af hofte'}),
S('seatfold',{section:B,title:'Seated Forward Fold',big:'90',unit:'sek',secs:90,note:'Udløsning af baglår'}),
S('fig4',{section:B,title:'Figure-4 Stretch',big:'60',unit:'sek pr. side',secs:60,note:'Balde og IT-bånd'}),
S('twist',{section:C,title:'Supine Spinal Twist',big:'90',unit:'sek pr. side',secs:90,note:'Set ovenfra'}),
S('hbaby',{section:C,title:'Happy Baby',big:'90',unit:'sek',secs:90,note:'Nedre ryg'}),
S('bridge',{section:C,title:'Bridge Pose',big:'60',unit:'sek, gentag 3 gange',secs:60,note:'Åbning af hoftebøjer'}),
S('child',{section:C,title:'Child’s Pose',big:'90',unit:'sek',secs:90,note:'Udløsning af ryg'}),
S('dogrun',{section:D,title:'Downward Dog til Runner’s Lunge',big:'5',unit:'langsomme overgange pr. side'}),
S('fold',{section:D,title:'Standing Forward Fold',big:'90',unit:'sek',secs:90,note:'Med blid svajning'}),
S('mountain',{section:D,title:'Mountain Pose',big:'2',unit:'min dyb vejrtrækning',secs:120}),
S('wall',{section:E,title:'Legs Up the Wall',big:'5',unit:'min, eller støttet child’s pose',secs:300,note:'Fokus på dyb vejrtrækning og afspænding'})]}


const rs=(big,unit,secs,cues)=>S('mountain',{title:'Hvil',big:big,unit:unit,secs:secs,cues:cues||['Ryst arme og ben ud, og drik lidt vand','Gør klar til næste øvelse']});
const blk=(s,sec,rounds,list,rest,label,each)=>{for(let r=1;r<=rounds;r++){list.forEach((e,i)=>{s.push(Object.assign({},e,{section:sec,ctx:label+' · Runde '+r+' af '+rounds+' · Øvelse '+(i+1)+' af '+list.length}));
if(each&&rest&&!(r===rounds&&i===list.length-1))s.push(Object.assign({},rest,{section:sec,ctx:label+' · Hvil'}))});
if(!each&&rest&&r<rounds)s.push(Object.assign({},rest,{section:sec,ctx:label+' · Hvil efter runde '+r}))}};

function powerbuild(){const s=[],A='Opvarmning · 8 min';
const wu=(k,t,b,u,n)=>S(k,{section:A,title:t,big:b,unit:u,note:n});
s.push(wu('legswing','Leg Swings','8','min dynamisk opvarmning','Øg bevægeudslaget gradvist, og aktivér løbemusklerne'));
s.push(wu('hipcircle','Hip Circles','Let','intensitet · del af opvarmningen'));
s.push(wu('walklunge','Walking Lunges','Let','intensitet · del af opvarmningen'));
s.push(wu('bridge','Glute Bridges','Let','intensitet · del af opvarmningen','Elastik lige over knæene aktiverer balden'));
const RIR='Stop 1–2 reps før udmattelse';
blk(s,'Styrkeblok 1 · 4 runder',4,[S('frontsquat',{title:'Front Squats',big:'8–10',unit:'reps · 3 sek ned',note:'2 × 20 kg · '+RIR+' · for let: 1 sek pause i bunden'}),S('sldl',{title:'Single-Leg Romanian Deadlifts',big:'8–10',unit:'reps pr. ben',note:'2 × 20 kg · '+RIR+' · 3 sek ned'})],rs('2–3','min hvile mellem runder',150),'Styrkeblok 1',false);
blk(s,'Styrkeblok 2 · 4 runder',4,[S('bulgarian',{title:'Bulgarian Split Squats',big:'8–10',unit:'reps pr. ben',note:'2 × 20 kg · '+RIR+' · 3 sek ned'}),S('slhipthrust',{title:'Single-Leg Hip Thrusts',big:'8–10',unit:'reps pr. ben',note:'20 kg på hoften · '+RIR+' · hold 1 sek øverst'})],rs('2–3','min hvile mellem runder',150),'Styrkeblok 2',false);
blk(s,'Powerblok · 3 runder',3,[S('jumpsquat',{title:'Jump Squats',big:'6',unit:'eksplosive reps',note:'Kropsvægt'}),S('calf',{title:'Single-Leg Calf Raises',big:'12',unit:'reps pr. ben',note:'Vægt i hånden · langsomt tempo · '+RIR})],rs('90','sek hvile mellem runder',90),'Powerblok',false);
const C='Nedkøling · 5 min';
s.push(S('lowlunge',{section:C,title:'Hoftebøjere',big:'45',unit:'sek pr. side',secs:45,note:'5 min statisk udstrækning og foam rolling'}));
s.push(S('fig4',{section:C,title:'Baller',big:'45',unit:'sek pr. side',secs:45,note:'Rul gerne ballerne med foam roller bagefter'}));
s.push(S('fold',{section:C,title:'Baglår og lægge',big:'45',unit:'sek',secs:45,note:'Foam roll lægge og baglår, og hold hvert stræk 45 sek'}));
return s}

function hiit(){const s=[],A='Opvarmning · 5 min';
const wu=(k,t,b,u)=>S(k,{section:A,title:t,big:b,unit:u});
s.push(wu('jjack','Jumping Jacks','5','min dynamisk opvarmning'));
s.push(wu('highknee','High Knees','Let','intensitet · del af opvarmningen'));
s.push(wu('buttkick','Butt Kicks','Let','intensitet · del af opvarmningen'));
s.push(wu('armcircle','Arm Circles','Let','intensitet · øg gradvist tempoet'));
const X={burpee:['Burpees','Alt hvad du har'],mclimber:['Mountain Climbers','Eksplosivt tempo'],jumpsquat:['Jump Squats','Maksimal power'],highknee:['High Knees','Lynhurtigt tempo'],plankjack:['Plank Jacks','Eksplosive bevægelser'],jlunge:['Jumping Lunges','Skiftevis, maksimal intensitet']};
const cyc=(rn,a,b)=>{for(let c=1;c<=6;c++){const A1=X[a],B1=X[b],sec='Runde '+rn+' · 6 cyklusser';
s.push(S(a,{section:sec,ctx:'Runde '+rn+' af 3 · Cyklus '+c+' af 6',title:A1[0]+' + '+B1[0],big:'30 / 30',unit:'sek arbejde / aktiv hvile',secs:120,
seq:[{key:a,label:A1[0],secs:30,work:1},{key:'march',label:'Aktiv hvile',secs:30},{key:b,label:B1[0],secs:30,work:1},{key:'march',label:'Aktiv hvile',secs:30}],
cues:[A1[0]+': '+A1[1].toLowerCase()+' i 30 sek','Derefter 30 sek aktiv hvile, og '+B1[0]+': '+B1[1].toLowerCase()]}))}};
cyc(1,'burpee','mclimber');cyc(2,'jumpsquat','highknee');cyc(3,'plankjack','jlunge');
const F='Finisher · 2 runder',order=['burpee','mclimber','jumpsquat','highknee','plankjack','jlunge'];
for(let r=1;r<=2;r++){s.push(S('burpee',{section:F,ctx:'Finisher · Runde '+r+' af 2',title:'Alle 6 øvelser i træk',big:'20',unit:'sek pr. øvelse, uden pause',secs:120,
seq:order.map(k=>({key:k,label:X[k][0],secs:20,work:1})),cues:['Burpees, mountain climbers, jump squats, high knees, plank jacks, jumping lunges','Giv alt, og hold teknikken ren hele vejen']}));
if(r<2)s.push(Object.assign(rs('60','sek hvile mellem runder',60),{section:F,ctx:'Finisher · Hvil'}))}
const C='Nedkøling · 5 min';
s.push(S('march',{section:C,title:'Gå på stedet',big:'5',unit:'min aktiv hvile og strækning',note:'Gå på stedet og træk vejret dybt'}));
s.push(S('fold',{section:C,title:'Statiske stræk',big:'30',unit:'sek pr. stræk',secs:30,note:'Fokus på ben, hofter og skuldre'}));
s.push(S('lowlunge',{section:C,title:'Hofter og ben',big:'30',unit:'sek pr. side',secs:30,note:'Fokus på ben, hofter og skuldre'}));
return s}

function pilates(){const s=[],A='Opvarmning · 3 min';
s.push(S('pelvictilt',{section:A,title:'Pelvic Tilts',big:'3',unit:'min blid opvarmning',note:'Bækkenvip og rygsøjleartikulation'}));
s.push(S('bridge',{section:A,title:'Spinal Articulation',big:'Let',unit:'intensitet · del af opvarmningen',cues:['Rul rygsøjlen op hvirvel for hvirvel, og rul ned igen','Ånd ud på vej op, og ind på vej ned']}));
s.push(S('savasana',{section:A,title:'Dyb vejrtrækning',big:'Let',unit:'intensitet · del af opvarmningen',cues:['Ånd ind i siderne af brystkassen','Ånd ud, og træk navlen blidt mod rygsøjlen']}));
s.push(S('catcow',{section:A,title:'Cat-Cow',big:'Let',unit:'intensitet · mobilisér rygsøjlen',note:'Del af opvarmningen'}));
blk(s,'Grundserie · 2 runder',2,[S('hundred',{title:'The Hundred',big:'10',unit:'åndedrætscyklusser',note:'Arme pumper'}),S('slegs',{title:'Single Leg Stretch',big:'8',unit:'reps pr. ben',note:'Fokus på kernestabilitet'}),S('dlegs',{title:'Double Leg Stretch',big:'6',unit:'reps',note:'Kontrollerede arm- og benstræk'})],rs('30','sek hvile mellem øvelser',30),'Grundserie',true);
blk(s,'Løber-core · 2 runder',2,[S('deadbug',{title:'Dead Bug',big:'6',unit:'reps pr. side',note:'Fokus på koordination af modsat arm og ben'}),S('birddog',{title:'Bird Dog',big:'20',unit:'sek hold pr. side',secs:20,note:'Stabilitet og balance'}),S('mplank',{title:'Modified Plank',big:'30',unit:'sek hold',secs:30,note:'Neutral rygsøjle'})],rs('45','sek hvile mellem runder',45),'Løber-core',false);
blk(s,'Stabilitet · 2 runder',2,[S('sidepl',{title:'Side Plank (modified)',big:'15',unit:'sek hold pr. side',secs:15}),S('bridgehold',{title:'Glute Bridge',big:'8',unit:'reps · hold 3 sek øverst'}),S('wallsit',{title:'Wall Sit med core-aktivering',big:'20',unit:'sek hold',secs:20})],rs('30','sek hvile mellem øvelser',30),'Stabilitet',true);
const C='Nedkøling · 3 min';
s.push(S('lowlunge',{section:C,title:'Hoftebøjer-stræk',big:'3',unit:'min blid udstrækning og afspænding',note:'Stræk for løbere'}));
s.push(S('twist',{section:C,title:'Spinal Twists',big:'Blid',unit:'rotation til begge sider'}));
s.push(S('sphinx',{section:C,title:'Blid rygforlængelse',big:'Blid',unit:'rygbøjning'}));
s.push(S('savasana',{section:C,title:'Dyb vejrtrækning',big:'Fuld',unit:'afspænding af hele kroppen'}));
return s}

function gentle(){const s=[],A='Opvarmning · 5 min',B='Fleksibilitet · 10 min',M='Mobilitet · 15 min',I='Restitution · 5 min',C='Nedkøling · 5 min';
s.push(S('catcow',{section:A,title:'Blid opvarmning',big:'5',unit:'min bevægelse og åndedræt',secs:300,note:'Sæde-rotationer, nakkeruller og cat-cow',cues:['Bløde rygrotationer og nakkeruller i sæde, derefter cat-cow','Forbind vejrtrækningen med bevægelsen']}));
s.push(S('child',{section:B,title:'Child’s Pose',big:'2',unit:'min, fokus på dyb vejrtrækning',secs:120}));
s.push(S('dogpedal',{section:B,title:'Downward Facing Dog',big:'1',unit:'min, pedalér blidt med fødderne',secs:60}));
s.push(S('lowlunge',{section:B,title:'Low Lunge',big:'1',unit:'min pr. side, blid hofteåbning',secs:60}));
s.push(S('seatfold',{section:B,title:'Seated Forward Fold',big:'2',unit:'min, slap helt af',secs:120}));
s.push(S('twist',{section:B,title:'Supine Spinal Twist',big:'1',unit:'min pr. side',secs:60,note:'Set ovenfra'}));
s.push(S('catcow',{section:M,title:'Cat-Cow',big:'2',unit:'min langsom, flydende bevægelse',secs:120}));
s.push(S('thread',{section:M,title:'Thread the Needle',big:'1',unit:'min pr. side, skuldermobilitet',secs:60}));
s.push(S('hipcirc',{section:M,title:'Hip Circles i Table Top',big:'2',unit:'min i alt, begge retninger',secs:120}));
s.push(S('bridgehold',{section:M,title:'Gentle Bridge Pose',big:'1',unit:'min, åbn brystet',secs:60,cues:['Pres blidt gennem hælene, og løft hoften','Åbn brystet, og slap af i nakken']}));
s.push(S('hbaby',{section:M,title:'Happy Baby Pose',big:'2',unit:'min, blid gyngen',secs:120}));
s.push(S('wall',{section:M,title:'Legs Up the Wall',big:'7',unit:'min dyb afspænding',secs:420}));
s.push(S('seated',{section:I,title:'Blid meditation',big:'5',unit:'min restitution i alt',note:'Siddende meditation med åndedrætsfokus'}));
s.push(S('seated',{section:I,title:'Skulderrul og nakkestræk',big:'Blid',unit:'bevægelse',cues:['Rul skuldrene langsomt frem og tilbage','Lad øret falde mod skulderen, og skift side']}));
s.push(S('seated',{section:I,title:'Afsluttende afspænding',big:'Fuld',unit:'afspænding i en behagelig siddestilling',cues:['Slip alle spændinger i krop og ansigt','Følg vejrtrækningen helt uden at styre den']}));
s.push(S('savasana',{section:C,title:'Savasana eller støttet Child’s Pose',big:'5',unit:'min restorative stillinger',secs:300,note:'Fuld kropsafspænding og åndedrætsfokus'}));
return s}

const PROGRAMS=[
{id:'db',acc:'db',group:'Styrke',name:'Dumbbell Functional Circuit',meta:'Styrketræning · 35 min · Moderat',desc:'Helkrops-kreds med håndvægte, der supplerer løbetræningen',steps:dumbbell()},
{id:'pb',acc:'pb',group:'Styrke',name:'Runner Power Build',meta:'Styrketræning · 40 min · Hårdt',desc:'Benstyrke til løbere, tilpasset hjemmet: håndvægte op til 20 kg og elastik',steps:powerbuild()},
{id:'hiit',acc:'hiit',group:'HIIT',name:'Explosive HIIT Blast',meta:'HIIT · 45 min · Hårdt',desc:'Eksplosiv metabolisk træning til variation i ugen',steps:hiit()},
{id:'pil',acc:'pil',group:'Pilates',name:'Core Stability Pilates',meta:'Pilates · 30 min · Let',desc:'Kernestabilitet, der understøtter løbepræstationen',steps:pilates()},
{id:'yoga',acc:'yoga',group:'Yoga og mobilitet',name:'Runner Flexibility Flow',meta:'Yoga · 45 min · Moderat',desc:'Mobilitet for hofter, ben og ryg til løbere',steps:yoga()},
{id:'gf',acc:'gf',group:'Yoga og mobilitet',name:'Gentle Flow Recovery',meta:'Yoga · 40 min · Let',desc:'Blid restitution uden ekstra træthed',steps:gentle()}];
if(typeof module!=='undefined')module.exports.PROGRAMS=PROGRAMS;
