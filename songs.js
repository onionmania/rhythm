/* 쿵짝 우주여행 노래 60곡 — 저작권이 끝난 동요·민요·클래식·캐럴과 새로 만든 곡.
   악보: "음이름옥타브/박", R=쉼, | 는 보기용 마디선. ch: 화음 하나가 cu박. st: 반주 스타일 */
window.KJ_SONGS=(()=>{
const x=(s,n)=>Array(n).fill(s).join(' ');
const up=(s,k)=>s.replace(/([A-G]#?)(\d)\//g,(m,n,o)=>n+(+o+k)+'/');
const twinkle='C4/1 C4/1 G4/1 G4/1 A4/1 A4/1 G4/2 F4/1 F4/1 E4/1 E4/1 D4/1 D4/1 C4/2 G4/1 G4/1 F4/1 F4/1 E4/1 E4/1 D4/2 G4/1 G4/1 F4/1 F4/1 E4/1 E4/1 D4/2 C4/1 C4/1 G4/1 G4/1 A4/1 A4/1 G4/2 F4/1 F4/1 E4/1 E4/1 D4/1 D4/1 C4/2';
const mary='E4/1 D4/1 C4/1 D4/1 E4/1 E4/1 E4/2 D4/1 D4/1 D4/2 E4/1 G4/1 G4/2 E4/1 D4/1 C4/1 D4/1 E4/1 E4/1 E4/1 E4/1 D4/1 D4/1 E4/1 D4/1 C4/4';
const farm='C4/1 C4/1 C4/1 G3/1 A3/1 A3/1 G3/2 E4/1 E4/1 D4/1 D4/1 C4/3 G3/1 C4/1 C4/1 C4/1 G3/1 A3/1 A3/1 G3/2 E4/1 E4/1 D4/1 D4/1 C4/4';
const saints='R/1 C4/1 E4/1 F4/1 | G4/4 | R/1 C4/1 E4/1 F4/1 | G4/4 | R/1 C4/1 E4/1 F4/1 | G4/2 E4/2 | C4/2 E4/2 | D4/4 | R/1 E4/1 E4/1 D4/1 | C4/3 C4/1 | E4/1 G4/2 G4/1 | F4/4 | R/1 C4/1 E4/1 F4/1 | G4/2 E4/2 | C4/2 D4/2 | C4/4';
const car='C4/1 C4/.5 C4/.5 E4/1 G4/1 A4/1 A4/.5 A4/.5 G4/2 F4/1 F4/.5 F4/.5 A4/1 F4/1 E4/1 D4/1 C4/2 G4/.5 G4/.5 G4/.5 G4/.5 A4/1 G4/1 F4/.5 F4/.5 F4/.5 F4/.5 G4/1 F4/1 E4/1 G4/1 D4/1 G4/1 C5/2 C4/2';
const oldman='G4/1 E4/1 G4/2 G4/1 E4/1 G4/2 A4/1 G4/1 F4/1 E4/1 D4/1 E4/1 F4/2 E4/1 F4/1 G4/1 C4/.5 C4/.5 C4/.5 C4/.5 C4/.5 D4/.5 E4/.5 F4/.5 G4/1 G4/1 D4/1 F4/1 E4/.5 D4/.5 C4/4';
const lb='G4/1.5 A4/.5 G4/1 F4/1 E4/1 F4/1 G4/2 D4/1 E4/1 F4/2 E4/1 F4/1 G4/2 G4/1.5 A4/.5 G4/1 F4/1 E4/1 F4/1 G4/2 D4/2 G4/2 E4/1 C4/3';
const march='C4/1 E4/1 G4/1 E4/1 C4/1 E4/1 G4/2 A4/1 G4/1 F4/1 E4/1 D4/3 R/1 D4/1 F4/1 A4/1 F4/1 D4/1 F4/1 A4/2 G4/1 F4/1 E4/1 D4/1 C4/3 R/1 E4/1 E4/1 G4/1 G4/1 A4/1 A4/1 G4/2 F4/1 A4/1 G4/1 F4/1 E4/2 G4/2 C5/1 B4/1 A4/1 G4/1 F4/1 E4/1 D4/1 G4/1 C4/2 G4/1 E4/1 C4/4';
const sus='R/3 C4/.5 D4/.5 | E4/1 G4/1 G4/1.5 A4/.5 | G4/1 E4/1 C4/1.5 D4/.5 | E4/1 E4/1 D4/1 C4/1 | D4/3 C4/.5 D4/.5 | E4/1 G4/1 G4/1.5 A4/.5 | G4/1 E4/1 C4/1.5 D4/.5 | E4/1 E4/1 D4/1 D4/1 | C4/4 | F4/2 F4/2 | A4/1 A4/2 A4/1 | G4/1 G4/1 E4/1 C4/1 | D4/3 C4/.5 D4/.5 | E4/1 G4/1 G4/1.5 A4/.5 | G4/1 E4/1 C4/1.5 D4/.5 | E4/1 E4/1 D4/1 D4/1 | C4/4';
const lull='E4/.5 E4/.5 G4/2 E4/.5 E4/.5 G4/2 E4/.5 G4/.5 C5/1 B4/1 A4/1 A4/1 G4/1 D4/.5 E4/.5 F4/1 D4/1 D4/.5 E4/.5 F4/2 D4/.5 F4/.5 B4/.5 A4/.5 G4/1 B4/1 C5/2';
const nabi='G4/.5 E4/.5 E4/1 F4/.5 D4/.5 D4/1 C4/.5 D4/.5 E4/.5 F4/.5 G4/.5 G4/.5 G4/1 G4/.5 E4/.5 E4/1 F4/.5 D4/.5 D4/1 C4/.5 E4/.5 G4/.5 G4/.5 E4/.5 E4/.5 E4/1 D4/.5 D4/.5 D4/.5 D4/.5 D4/.5 E4/.5 F4/1 E4/.5 E4/.5 E4/.5 E4/.5 E4/.5 F4/.5 G4/1 G4/.5 E4/.5 E4/1 F4/.5 D4/.5 D4/1 C4/.5 E4/.5 G4/.5 G4/.5 C4/2';
const row='C4/1.5 C4/1.5 C4/1 D4/.5 E4/1.5 E4/1 D4/.5 E4/1 F4/.5 G4/3 C5/.5 C5/.5 C5/.5 G4/.5 G4/.5 G4/.5 E4/.5 E4/.5 E4/.5 C4/.5 C4/.5 C4/.5 G4/1 F4/.5 E4/1 D4/.5 C4/3';
const dan=(p,a,b,c,h1,h2)=>`${a}/1 ${b}/1 ${c}/1 | ${c}/1 ${h1}/1 ${h1}/1 | R/1 ${h2}/1 ${h2}/1 | R/2 ${p}/1`;
const danube='R/2 C4/1 | '+[dan('C4','C4','E4','G4','G5','E5'),dan('B3','C4','E4','G4','G5','F5'),dan('B3','B3','D4','A4','A5','F5'),dan('C4','B3','D4','A4','A5','E5')].join(' | ')
 +' | C4/1 E4/1 G4/1 | C5/1 C6/1 C6/1 | R/1 G5/1 G5/1 | R/2 C4/1 | C4/1 E4/1 G4/1 | C5/1 C6/1 C6/1 | R/1 A5/1 A5/1 | R/2 D4/1 | D4/1 F4/1 A4/1 | A4/3 | A4/1 F#4/1 G4/1 | E5/3 | E5/1 C5/1 E4/1 | E4/2 D4/1 | A4/2 G4/1 | C4/3';
const rain='G4/.5 G4/.5 E4/1 G4/.5 G4/.5 E4/1 A4/.5 G4/.5 F4/.5 E4/.5 D4/2 F4/.5 F4/.5 D4/1 F4/.5 F4/.5 D4/1 G4/.5 F4/.5 E4/.5 D4/.5 C4/2 E4/1 G4/1 C5/1 A4/1 G4/1 E4/1 G4/2 F4/.5 E4/.5 D4/1 G4/.5 F4/.5 E4/1 D4/1 G3/1 C4/2';
const jv='G4/1 E5/1 D5/1 C5/1 | G4/3 G4/.5 G4/.5 | G4/1 E5/1 D5/1 C5/1 | A4/4',jv2='A4/1 F5/1 E5/1 D5/1 | B4/4 | G5/1 G5/1 F5/1 D5/1 | E5/4',jb1='E5/1 E5/1 E5/2 | E5/1 E5/1 E5/2 | E5/1 G5/1 C5/1.5 D5/.5 | E5/4';
const jingle=`${jv} | ${jv2} | ${jv} | A4/1 F5/1 E5/1 D5/1 | G5/1 G5/1 G5/1 G5/1 | A5/1 G5/1 F5/1 D5/1 | C5/2 G5/2 | ${jb1} | F5/1 F5/1 F5/1.5 F5/.5 | F5/1 E5/1 E5/1 E5/.5 E5/.5 | E5/1 D5/1 D5/1 E5/1 | D5/2 G5/2 | ${jb1} | F5/1 F5/1 F5/1 F5/1 | F5/1 E5/1 E5/1 E5/.5 E5/.5 | G5/1 G5/1 F5/1 D5/1 | C5/4`;
const nwA='E4/1.5 G4/.5 G4/2 | E4/1.5 D4/.5 C4/2 | D4/1 E4/1 G4/1.5 E4/.5 | D4/4 | E4/1.5 G4/.5 G4/2 | E4/1.5 D4/.5 C4/2 | D4/1 E4/1 D4/1.5 C4/.5 | C4/4';
const newworld=nwA+' | A4/1.5 C5/.5 C5/2 | B4/1 G4/1 A4/2 | A4/1 C5/1 B4/1 G4/1 | A4/4 | '+nwA;
const fj='C4/1 D4/1 E4/1 C4/1 C4/1 D4/1 E4/1 C4/1 E4/1 F4/1 G4/2 E4/1 F4/1 G4/2 G4/.5 A4/.5 G4/.5 F4/.5 E4/1 C4/1 G4/.5 A4/.5 G4/.5 F4/.5 E4/1 C4/1 C4/1 G3/1 C4/2 C4/1 G3/1 C4/2';
const min6='G5/1 C5/.5 D5/.5 E5/.5 F5/.5 | G5/1 C5/1 C5/1 | A5/1 F5/.5 G5/.5 A5/.5 B5/.5 | C6/1 C5/1 C5/1 | F5/1 G5/.5 F5/.5 E5/.5 D5/.5 | E5/1 F5/.5 E5/.5 D5/.5 C5/.5';
const minuet=min6+' | B4/1 C5/.5 D5/.5 E5/.5 C5/.5 | D5/3 | '+min6+' | D5/1 E5/.5 D5/.5 C5/.5 B4/.5 | C5/3';
const arirang='G4/1.5 A4/.5 G4/.5 A4/.5 | C5/1.5 D5/.5 C5/.5 D5/.5 | E5/1 D5/.5 E5/.5 C5/.5 A4/.5 | G4/1.5 A4/.5 G4/.5 A4/.5 | C5/1.5 D5/.5 C5/.5 D5/.5 | E5/.5 D5/.5 C5/.5 A4/.5 G4/.5 A4/.5 | C5/1.5 D5/.5 C5/1 | C5/3 | G5/2 G5/1 | G5/1 E5/1 D5/1 | E5/1 D5/.5 E5/.5 C5/.5 A4/.5 | G4/1.5 A4/.5 G4/.5 A4/.5 | C5/1.5 D5/.5 C5/.5 D5/.5 | E5/.5 D5/.5 C5/.5 A4/.5 G4/.5 A4/.5 | C5/1.5 D5/.5 C5/1 | C5/3';
const sw3='E5/2 A4/.5 B4/.5 C5/.5 D5/.5 | E5/1.5 C5/.5 E5/1.5 C5/.5 | E5/1.5 A4/.5 C5/.5 A4/.5 F4/.5 C5/.5';
const swan=sw3+' | A4/2.5 D5/.5 C5/.5 B4/.5 | '+sw3+' | A4/4';
const rocket='C4/1 D4/1 E4/1 F4/1 G4/1 A4/1 B4/1 C5/1 C5/.5 B4/.5 A4/.5 G4/.5 A4/1 E4/1 G4/2 G4/2 E4/.5 E4/.5 G4/1 E4/.5 E4/.5 G4/1 A4/.5 A4/.5 C5/1 A4/.5 A4/.5 C5/1 B4/1 G4/1 D5/1 B4/1 C5/4';
const auld='R/3 G4/1 | C5/1.5 C5/.5 C5/1 E5/1 | D5/1.5 C5/.5 D5/1 E5/1 | C5/1.5 C5/.5 E5/1 G5/1 | A5/3 A5/1 | G5/1.5 E5/.5 E5/1 C5/1 | D5/1.5 C5/.5 D5/1 E5/1 | C5/1.5 A4/.5 A4/1 G4/1 | C5/3 A5/1 | G5/1.5 E5/.5 E5/1 C5/1 | D5/1.5 C5/.5 D5/1 A5/1 | G5/1.5 E5/.5 E5/1 G5/1 | A5/3 A5/1 | G5/1.5 E5/.5 E5/1 C5/1 | D5/1.5 C5/.5 D5/1 E5/1 | C5/1.5 A4/.5 A4/1 G4/1 | C5/4';
const bear='C4/2 E4/1 G4/2 E4/1 F4/2 A4/1 G4/3 E4/1 F4/1 G4/1 A4/2 G4/1 F4/1 E4/1 D4/1 C4/3 G4/2 E4/1 C5/2 A4/1 G4/1 F4/1 E4/1 D4/3 E4/2 G4/1 F4/2 D4/1 D4/1 E4/1 D4/1 C4/3';
const yankee='C4/.5 C4/.5 D4/.5 E4/.5 C4/.5 E4/.5 D4/1 C4/.5 C4/.5 D4/.5 E4/.5 C4/1 B3/1 C4/.5 C4/.5 D4/.5 E4/.5 F4/.5 E4/.5 D4/.5 C4/.5 B3/.5 G3/.5 A3/.5 B3/.5 C4/1 C4/1';
const g12='C5/2 D5/1 E5/1.5 F5/.5 E5/1 | D5/2 B4/1 G4/1.5 A4/.5 B4/1',g34='C5/2 A4/1 A4/1.5 G#4/.5 A4/1',gEnd='C5/1.5 B4/.5 A4/1 G#4/1.5 F#4/.5 G#4/1',gC='G5/3 G5/1.5 F#5/.5 E5/1 | D5/2 B4/1 G4/1.5 A4/.5 B4/1';
const green=`R/5 A4/1 | ${g12} | ${g34} | B4/2 G#4/1 E4/2 A4/1 | ${g12} | ${gEnd} | A4/6 | ${gC} | ${g34} | B4/2 G#4/1 E4/3 | ${gC} | ${gEnd} | A4/6`;
const comet='E4/.5 G4/.5 C5/1 B4/.5 A4/.5 G4/1 F4/.5 A4/.5 D5/1 C5/.5 B4/.5 A4/1 G4/.5 B4/.5 D5/1 C5/.5 B4/.5 A4/.5 G4/.5 C5/2 G4/2 E4/1 E4/.5 F4/.5 G4/1 C5/1 A4/1 A4/.5 B4/.5 C5/2 B4/.5 A4/.5 G4/.5 F4/.5 E4/1 D4/1 C4/4';
const joy='E4/1 E4/1 F4/1 G4/1 G4/1 F4/1 E4/1 D4/1 C4/1 C4/1 D4/1 E4/1 E4/1.5 D4/.5 D4/2 E4/1 E4/1 F4/1 G4/1 G4/1 F4/1 E4/1 D4/1 C4/1 C4/1 D4/1 E4/1 D4/1.5 C4/.5 C4/2 D4/1 D4/1 E4/1 C4/1 D4/1 E4/.5 F4/.5 E4/1 C4/1 D4/1 E4/.5 F4/.5 E4/1 D4/1 C4/1 D4/1 G3/2 E4/1 E4/1 F4/1 G4/1 G4/1 F4/1 E4/1 D4/1 C4/1 C4/1 D4/1 E4/1 D4/1.5 C4/.5 C4/2';
const spA='E5/.5 E5/.5 E5/.5 D5/.25 C5/.25 G5/1.5 G5/.25 F5/.25',spB='E5/.5 F5/.25 G5/.25 F5/.5 E5/.5 D5/.5 B4/.5 G4/.5 C5/.5',spC='G5/.5 F5/.25 E5/.25 F5/.5 G5/.5 A5/.5 G5/1 C5/.5',spD='A5/.5 G5/.5 F5/.5 E5/.5 D5/1';
const spring=`R/3.5 C5/.5 | ${spA} | ${spA} | ${spB} | ${spA} | ${spA} | ${spB} | ${spC} | ${spC} | ${spD} C5/.5 C5/.5 | ${spC} | ${spC} | ${spD} C5/1`;
const waltz='C4/1 E4/1 G4/1 C5/2 G4/1 A4/1 G4/1 F4/1 E4/3 D4/1 F4/1 A4/1 D5/2 A4/1 G4/1 F4/1 E4/1 D4/3 G4/1 B4/1 D5/1 C5/2 G4/1 A4/1 F4/1 D4/1 G4/3 E4/1 G4/1 C5/1 A4/1 F4/1 D4/1 G4/1 B4/1 D5/1 C5/3';
const canon='E5/2 D5/2 C5/2 B4/2 A4/2 G4/2 A4/2 B4/2 | C5/2 B4/2 A4/2 G4/2 F4/2 E4/2 F4/2 G4/2 | G5/1 E5/.5 F5/.5 G5/1 E5/.5 F5/.5 G5/.5 G4/.5 A4/.5 B4/.5 C5/.5 D5/.5 E5/.5 F5/.5 | E5/1 C5/.5 D5/.5 E5/1 E4/.5 F4/.5 G4/.5 A4/.5 G4/.5 F4/.5 G4/.5 E4/.5 F4/.5 G4/.5 | F4/1 A4/.5 G4/.5 F4/1 E4/.5 D4/.5 E4/.5 D4/.5 C4/.5 D4/.5 E4/.5 F4/.5 G4/.5 A4/.5 | F4/1 A4/.5 G4/.5 A4/1 B4/.5 C5/.5 G4/.5 A4/.5 B4/.5 C5/.5 D5/.5 E5/.5 F5/.5 G5/.5 | E5/2 D5/2 C5/2 B4/2 A4/2 G4/2 A4/2 B4/2 | C5/4';
const boom='C4/1 C4/1 G3/2 C4/.5 C4/.5 E4/1 G3/2 F4/1 F4/1 C4/2 F4/.5 F4/.5 A4/1 C4/2 G4/1 G4/1 D4/2 G4/.5 A4/.5 B4/.5 C5/.5 D5/2 C5/.5 G4/.5 E4/.5 C4/.5 D4/1 G3/1 C4/4';
const el1='E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 | A4/1.5 C4/.5 E4/.5 A4/.5 | B4/1.5 E4/.5 G#4/.5 B4/.5 | C5/1.5 E4/.5 E5/.5 D#5/.5',el2='E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 | A4/1.5 C4/.5 E4/.5 A4/.5 | B4/1.5 E4/.5 C5/.5 B4/.5';
const elB='A4/1.5 B4/.5 C5/.5 D5/.5 | E5/1.5 G4/.5 F5/.5 E5/.5 | D5/1.5 F4/.5 E5/.5 D5/.5 | C5/1.5 E4/.5 D5/.5 C5/.5 | B4/2 E5/.5 D#5/.5';
const elise=`R/2 E5/.5 D#5/.5 | ${el1} | ${el2} | ${elB} | ${el1} | ${el2} | ${elB} | ${el1} | ${el2} | A4/3`;
const robot='C4/.5 C4/.5 G4/1 C4/.5 C4/.5 G4/1 A4/.5 G4/.5 F4/.5 E4/.5 D4/2 D4/.5 D4/.5 A4/1 D4/.5 D4/.5 A4/1 B4/.5 A4/.5 G4/.5 F4/.5 E4/2 E4/1 G4/1 C5/1 G4/1 A4/1 F4/1 D4/2 G4/.5 A4/.5 G4/.5 F4/.5 E4/1 D4/1 C4/4';
const pirate='A3/1 C4/1 E4/1 A4/1 G4/1 E4/1 D4/2 F4/1 A4/1 C5/1 A4/1 G4/1 E4/1 G4/2 A4/.5 A4/.5 G4/1 F4/.5 F4/.5 E4/1 D4/.5 D4/.5 E4/1 F4/1 E4/1 C4/1 E4/1 D4/1 B3/1 A3/4';
const en1='E4/.25 C5/.5 E4/.25 C5/.5 E4/.25 C5/.25',enL='E5/.25 C5/.25 D5/.25 E5/.5 C5/.25 D5/.25 C5/.25',enE='E5/.25 C5/.25 D5/.25 E5/.5 B4/.25 D5/.5';
const entertain=`R/1.5 D4/.25 D#4/.25 | ${en1} | C5/1.25 C5/.25 D5/.25 D#5/.25 | ${enE} | C5/1.5 D4/.25 D#4/.25 | ${en1} | C5/1.5 A4/.25 G4/.25 | F#4/.25 A4/.25 C5/.25 E5/.5 D5/.25 C5/.25 A4/.25 | D5/1.5 D4/.25 D#4/.25 | ${en1} | C5/1.25 C5/.25 D5/.25 D#5/.25 | ${enE} | C5/1.5 C5/.25 D5/.25 | ${enL} | ${enL} | ${enE} | C5/2`;
const mkA='A3/.5 B3/.5 C4/.5 D4/.5 E4/.5 C4/.5 E4/1 | D#4/.5 B3/.5 D#4/1 D4/.5 A#3/.5 D4/1 | A3/.5 B3/.5 C4/.5 D4/.5 E4/.5 C4/.5 E4/.5 A4/.5 | G4/.5 E4/.5 C4/.5 E4/.5 G4/2';
const mkB='E4/.5 F#4/.5 G4/.5 A4/.5 B4/.5 G4/.5 B4/1 | A#4/.5 F#4/.5 A#4/1 A4/.5 F4/.5 A4/1 | E4/.5 F#4/.5 G4/.5 A4/.5 B4/.5 G4/.5 B4/.5 E5/.5 | D5/.5 B4/.5 G4/.5 B4/.5 D5/2';
const mking=[mkA,mkA,mkB,mkB,up(mkA,1),up(mkA,1)].join(' | ')+' | A4/4';
const rainbow='C4/.5 E4/.5 G4/.5 C5/.5 G4/.5 E4/.5 C4/1 F4/.5 A4/.5 C5/.5 A4/.5 F4/1 A4/1 G4/.5 B4/.5 D5/.5 B4/.5 G4/1 B4/1 C5/2 G4/2 E4/1 F4/.5 G4/.5 A4/1 G4/1 F4/1 E4/.5 D4/.5 C4/2 D4/.5 E4/.5 F4/.5 G4/.5 A4/.5 B4/.5 C5/1 C5/2 C4/2';
const tu='B4/.25 A4/.25 G#4/.25 A4/.25',tu1='C5/.5 R/.5 D5/.25 C5/.25 B4/.25 C5/.25 | E5/.5 R/.5 F5/.25 E5/.25 D#5/.25 E5/.25 | B5/.25 A5/.25 G#5/.25 A5/.25 B5/.25 A5/.25 G#5/.25 A5/.25',tu2='C6/1 A5/.5 C6/.5 | B5/.5 A5/.5 G5/.5 A5/.5 | B5/.5 A5/.5 G5/.5 A5/.5 | B5/.5 A5/.5 G5/.5 F#5/.5';
const tuC='G5/.5 G5/.5 A5/.25 G5/.25 F5/.25 E5/.25 | D5/1 E5/.5 F5/.5 | G5/.5 G5/.5 A5/.25 G5/.25 F5/.25 E5/.25 | D5/1 C5/.5 D5/.5 | E5/.5 E5/.5 F5/.25 E5/.25 D5/.25 C5/.25 | B4/1 C5/.5 D5/.5 | E5/.5 E5/.5 F5/.25 E5/.25 D5/.25 C5/.25';
const turk=`R/1 ${tu} | ${tu1} | ${tu2} | E5/1 ${tu} | ${tu1} | ${tu2} | E5/1 E5/.5 F5/.5 | ${tuC} | B4/1 E5/.5 F5/.5 | ${tuC} | B4/1 ${tu} | ${tu1} | C6/1 A5/.5 B5/.5 | C6/.5 B5/.5 A5/.5 G#5/.5 | A5/.5 E5/.5 F5/.5 D5/.5 | C5/1 B4/1 | A4/2`;
const wt='G4/.5 G4/.25 G4/.25 G4/.5 G4/.25 G4/.25 | C5/.5 D5/.5 E5/.5 G4/.25 G4/.25 | G4/.5 G4/.25 G4/.25 G4/.5 C5/.25 E5/.25 | G5/1 F5/.25 E5/.25 D5/.5 | C5/.5 E5/.5 C5/.5 G4/.25 G4/.25';
const wta='G4/.5 G4/.25 G4/.25 G4/.5 G4/.25 G4/.25 | C5/.5 D5/.5 E5/.5 G4/.25 G4/.25 | G4/.5 G4/.25 G4/.25 G4/.5 C5/.25 E5/.25 | D5/.5 B4/.5 G4/.5 G4/.25 G4/.25';
const tellA=wta+' | '+wt;
const tell=`R/1.5 G4/.25 G4/.25 | ${tellA} | ${tellA} | ${up(tellA,1)} | ${tellA} | C5/2 | C5/2 | C5/2`;
const cc1='C4/2 D4/.5 F4/.5 E4/.5 D4/.5 G4/1 G4/1 G4/.5 A4/.5 E4/.5 F4/.5 D4/1 D4/1 D4/.5 F4/.5 E4/.5 D4/.5';
const cancan=cc1+' C4/.5 C5/.5 B4/.5 A4/.5 G4/.5 F4/.5 E4/.5 D4/.5 '+cc1+' C4/.5 C5/.5 G4/.5 E4/.5 C4/2';
/* ---------- 캐럴 ---------- */
/* 반음 k만큼 옮기기 */
const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],tp=(s,k)=>s.replace(/([A-G]#?)(\d)\//g,(m,n,o)=>{const v=NN.indexOf(n)+k+12*o;return NN[(v%12+12)%12]+Math.floor(v/12)+'/'}),tc=(s,k)=>s.replace(/([A-G]#?)(m?)(?= |$)/g,(m,n,q)=>NN[(NN.indexOf(n)+k+12)%12]+q);
const silent='G4/1.5 A4/.5 G4/1 | E4/3 | G4/1.5 A4/.5 G4/1 | E4/3 | D5/2 D5/1 | B4/3 | C5/2 C5/1 | G4/3 | A4/2 A4/1 | C5/1.5 B4/.5 A4/1 | G4/1.5 A4/.5 G4/1 | E4/3 | A4/2 A4/1 | C5/1.5 B4/.5 A4/1 | G4/1.5 A4/.5 G4/1 | E4/3 | D5/2 D5/1 | F5/1.5 D5/.5 B4/1 | C5/3 | E5/3 | C5/1 G4/1 E4/1 | G4/1.5 F4/.5 D4/1 | C4/3 | C4/3';
const jw='C5/1 B4/.75 A4/.25 | G4/1.5 F4/.5 | E4/1 D4/1 | C4/1.5 G4/.5 | A4/1.5 A4/.5 | B4/1.5 B4/.5 | C5/1.5 C5/.5 | C5/.5 B4/.5 A4/.5 G4/.5 | G4/.75 F4/.25 E4/.5 C5/.5 | C5/.5 B4/.5 A4/.5 G4/.5 | G4/.75 F4/.25 E4/.5 E4/.5 | E4/.5 E4/.5 E4/.5 E4/.25 F4/.25 | G4/1.5 F4/.25 E4/.25 | D4/.5 D4/.5 D4/.5 D4/.25 E4/.25 | F4/1.5 E4/.25 D4/.25 | C4/.5 C5/1 A4/.5 | G4/.75 F4/.25 E4/.5 F4/.5 | E4/1 D4/1 | C4/2 | R/2';
const wwV='C5/1 C5/.5 D5/.5 C5/.5 B4/.5 | A4/1 A4/1 A4/1 | D5/1 D5/.5 E5/.5 D5/.5 C5/.5 | B4/1 G4/1 G4/1 | E5/1 E5/.5 F5/.5 E5/.5 D5/.5 | C5/1 A4/1 G4/.5 G4/.5 | A4/1 D5/1 B4/1 | C5/2 G4/1';
const wish=`R/2 G4/1 | ${wwV} | C5/1 C5/1 C5/1 | B4/2 B4/1 | C5/1 B4/1 A4/1 | G4/2 D5/1 | E5/1 D5/1 C5/1 | G5/1 G4/1 G4/.5 G4/.5 | A4/1 D5/1 B4/1 | C5/2 G4/1 | ${wwV.replace(/G4\/1$/,'R/1')}`;
const dkA='G4/1.5 F4/.5 E4/1 D4/1 | C4/1 D4/1 E4/1 C4/1 | D4/.5 E4/.5 F4/.5 D4/.5 E4/1.5 D4/.5 | C4/1 B3/1 C4/2';
const deck=`${dkA} | ${dkA} | D4/1.5 E4/.5 F4/1 D4/1 | E4/1.5 F4/.5 G4/1 D4/1 | E4/.5 F#4/.5 G4/1 A4/.5 B4/.5 C5/1 | B4/1 A4/1 G4/2 | G4/1.5 F4/.5 E4/1 D4/1 | C4/1 D4/1 E4/1 C4/1 | A4/.5 A4/.5 A4/.5 A4/.5 G4/1.5 F4/.5 | E4/1 D4/1 C4/2`;
const nlA='C4/1.5 D4/.5 E4/.5 F4/.5 | G4/2 A4/.5 B4/.5 | C5/1 B4/1 A4/1 | G4/2 A4/.5 B4/.5 | C5/1 B4/1 A4/1 | G4/1 A4/1 B4/1 | C5/1 G4/1 F4/1 | E4/2 E4/.5 D4/.5';
const noel=`R/2 E4/.5 D4/.5 | ${nlA} | ${nlA} | C4/1.5 D4/.5 E4/.5 F4/.5 | G4/2 C5/.5 B4/.5 | A4/2 A4/1 | G4/3 | C5/1 B4/1 A4/1 | G4/1 A4/1 B4/1 | C5/1 G4/1 F4/1 | E4/3`;
const hark='G4/1 C5/1 C5/1.5 B4/.5 | C5/1 E5/1 E5/1 D5/1 | G5/1 G5/1 G5/1.5 F5/.5 | E5/1 D5/1 E5/2 | G4/1 C5/1 C5/1.5 B4/.5 | C5/1 E5/1 E5/1 D5/1 | G5/1 D5/1 D5/1.5 B4/.5 | B4/1 A4/1 G4/2 | G5/1 G5/1 G5/1 C5/1 | F5/1 E5/1 E5/1 D5/1 | G5/1 G5/1 G5/1 C5/1 | F5/1 E5/1 E5/1 D5/1 | A5/1 A5/1 A5/1 G5/1 | F5/1 E5/1 F5/2 | D5/1 E5/.5 F5/.5 G5/1.5 C5/.5 | C5/1 D5/1 E5/2 | A5/1.5 A5/.5 A5/1 G5/1 | F5/1 E5/1 F5/2 | D5/1 E5/.5 F5/.5 G5/1.5 C5/.5 | C5/1 D5/1 C5/2';
const adeste='R/3 C5/1 | C5/2 G4/1 C5/1 | D5/2 G4/2 | E5/1 D5/1 E5/1 F5/1 | E5/2 D5/1 C5/1 | C5/2 B4/1 A4/1 | B4/1 C5/1 D5/1 E5/1 | B4/2 A4/1.5 G4/.5 | G4/4 | G5/2 F5/1 E5/1 | F5/2 E5/2 | D5/1 E5/1 C5/1 D5/1 | B4/1.5 A4/.5 G4/1 C5/1 | C5/1 B4/1 C5/1 D5/1 | C5/2 G4/1 E5/1 | E5/1 D5/1 E5/1 F5/1 | E5/2 D5/1 E5/1 | F5/1 E5/1 D5/1 C5/1 | B4/2 C5/1 F5/1 | E5/2 D5/1.5 C5/.5 | C5/4';
const glA='E4/1 E4/1 E4/1 G4/1 | G4/1.5 F4/.5 E4/2 | E4/1 D4/1 E4/1 G4/1 | E4/1.5 D4/.5 C4/2',glB='G4/2 A4/.5 G4/.5 F4/.5 E4/.5 | F4/2 G4/.5 F4/.5 E4/.5 D4/.5 | E4/2 F4/.5 E4/.5 D4/.5 C4/.5 | D4/1.5 G3/.5 G3/2 | C4/1 D4/1 E4/1 F4/1 | E4/2 D4/2';
const gloria=tp(`${glA} | ${glA} | ${glB} | ${glB} | C4/4`,5);
const bethl=tp('R/3 E4/1 | E4/1 E4/1 D#4/1 E4/1 | G4/1 F4/1 A3/1 D4/1 | C4/1 B3/.5 C4/.5 D4/1 G3/1 | E4/3 E4/1 | E4/1 E4/1 A4/1 G4/1 | G4/1 F4/1 A3/1 D4/1 | C4/1 B3/.5 C4/.5 E4/1.5 D4/.5 | C4/3 E4/1 | E4/1 E4/1 D4/1 C4/1 | B3/2 B3/1 B3/1 | A3/1 B3/1 C4/1 D4/1 | E4/3 E4/1 | E4/1 E4/1 D#4/1 E4/1 | G4/1 F4/1 A3/1 A4/1 | G4/1 C4/1 E4/1.5 D4/.5 | C4/4',5);
const awV='C5/1.5 A#4/.5 A4/1 | A4/1.5 G4/.5 F4/1 | F4/1 E4/1 D4/1 | C4/2 C4/1 | C4/1.5 D4/.5 C4/1 | C4/1 G4/1 E4/1 | D4/1 C4/1 F4/1 | A4/2 C5/1 | C5/1.5 A#4/.5 A4/1 | A4/1.5 G4/.5 F4/1 | F4/1 E4/1 D4/1 | C4/2 C4/1 | A#4/1.5 A4/.5 G4/1 | A4/1 G4/1 F4/1 | G4/1 D4/1 E4/1';
const manger=`R/2 C5/1 | ${awV} | F4/2 C5/1 | ${awV} | F4/3`;
const tnA='F4/.75 F4/.25 F4/1.5 G4/.5 | A4/.75 A4/.25 A4/1.5 A4/.5 | G4/.5 A4/.5 A#4/1 E4/1',tnn=n=>`${tnA} | G4/1 F4/1.5 ${n}/.5`;
const tannen=`R/2.5 C4/.5 | ${tnn('C4')} | ${tnn('C5')} | C5/.5 A4/.5 D5/1.5 C5/.5 | C5/.5 A#4/.5 A#4/1.5 A#4/.5 | A#4/.5 G4/.5 C5/1.5 A#4/.5 | A#4/.5 A4/.5 A4/1.5 C4/.5 | ${tnA} | G4/1 F4/2`;
const kgA='E5/2 D5/1 | C5/2 A4/1 | B4/1 C5/1 B4/1 | A4/3',kgB='C5/2 C5/1 | C5/2 G4/1 | C5/2 A4/1 | C5/3';
const kings=`${kgA} | ${kgA} | C5/2 C5/1 | D5/2 D5/1 | E5/2 E5/1 | G5/1 F5/1 E5/1 | D5/1 E5/1 D5/1 | C5/2 B4/1 | A4/3 | G4/3 | ${kgB} | ${kgB} | C5/2 C5/1 | D5/2 E5/1 | F5/2 E5/1 | D5/2 E5/1 | ${kgB}`;
const wcA='C4/1 C4/1 C4/1 D4/1 | C4/1 C4/1 G3/2 | A3/1 G3/1 A3/1 B3/1 | C4/2 C4/2';
const wences=tp(`${wcA} | ${wcA} | G4/1 F4/1 E4/1 D4/1 | E4/1 D4/1 C4/2 | A3/1 G3/1 A3/1 B3/1 | C4/2 C4/2 | G3/1 G3/1 A3/1 B3/1 | C4/1 C4/1 D4/2 | G4/1 F4/1 E4/1 D4/1 | C4/2 F4/2 | C4/4`,5);
const joA='E4/1 E4/1 E4/1 E4/1 | D4/1 D4/1 D4/2 | C4/1 C4/1 C4/1 C4/1 | E4/4 | A3/1 A3/1 A3/1 A3/1 | G3/1 G3/1 C4/2';
const jolly=tp(`${joA} | D4/1 C4/1 D4/1 E4/1 | D4/4 | ${joA} | D4/1 C4/1 D4/1 E4/1 | C4/4`,5);
const gmA='A3/1 E4/1 E4/1 D4/1 | C4/1 B3/1 A3/1 G3/1 | A3/1 B3/1 C4/1 D4/1',gmMer=tp(`R/3 A3/1 | ${gmA} | E4/3 A3/1 | ${gmA} | E4/3 E4/1 | F4/1 D4/1 E4/1 F4/1 | G4/1 A4/1 E4/1 D4/1 | C4/1 A3/1 B3/1 C4/1 | D4/2 C4/1 D4/1 | E4/2 F4/1 E4/1 | E4/1 D4/1 C4/1 B3/1 | A3/2 C4/.5 B3/.5 A3/1 | D4/2 C4/1 D4/1 | E4/1 F4/1 G4/1 A4/1 | E4/1 D4/1 C4/1 B3/1 | A3/4`,5);
const sd1='C5/1 B4/.5 C5/.5 A4/1',sd4=Array(4).fill(sd1).join(' | '),sdU=Array(4).fill('E5/1 D5/.5 E5/.5 C5/1').join(' | ');
const shche=`${sd4} | ${sd4} | ${sdU} | A5/1 A5/.5 A5/.5 G5/1 | E5/1 E5/.5 E5/.5 D5/1 | D5/1 D5/.5 D5/.5 E5/1 | A4/1 A4/.5 A4/.5 A4/1 | A5/1 A5/.5 A5/.5 G5/1 | E5/1 E5/.5 E5/.5 D5/1 | D5/1 D5/.5 D5/.5 E5/1 | A4/1 A4/.5 A4/.5 A4/1 | E4/.5 F#4/.5 G#4/.5 A4/.5 B4/.5 C5/.5 | D5/1 D5/1 C5/1 | E4/.5 F#4/.5 G#4/.5 A4/.5 B4/.5 C5/.5 | D5/1 D5/1 C5/1 | ${sd4} | ${sd4} | A4/3`;
const ddA='C5/1 C5/1 D5/.5 C5/.5 B4/.5 A4/.5 | G4/3 G4/1 | A4/1 C5/1 C5/1 B4/1 | C5/2 C5/2',ddB='G5/1.5 F5/.5 E5/.5 F5/.5 G5/.5 E5/.5 | F5/1.5 E5/.5 D5/.5 E5/.5 F5/.5 D5/.5 | E5/1.5 D5/.5 C5/.5 D5/.5 E5/.5 C5/.5 | D5/1.5 C5/.5 B4/.5 C5/.5 D5/.5 B4/.5 | C5/1 B4/.5 A4/.5 G4/1 G4/1 | A4/1 C5/1 C5/1 B4/1 | C5/2 C5/2';
const dingdong=`${ddA} | ${ddA} | ${ddB} | ${ddB}`;
const vnE='D5/1 E5/1 C5/1 A4/1 | C5/1 D5/1 B4/1 G4/1 | A4/3',veni=`R/3 A4/1 | C5/1 E5/1 E5/1 E5/1 | D5/1 F5/1 E5/1 D5/1 | C5/3 C5/1 | ${vnE} A4/1 | D5/1 D5/1 A4/1 A4/1 | B4/1 C5/1 B4/1 A4/1 | G4/3 C5/1 | D5/1 E5/1 E5/1 E5/1 | D5/1 F5/1 E5/1 D5/1 | C5/3 G5/1 | G5/3 E5/1 | E5/3 E5/1 | D5/1 F5/1 E5/1 D5/1 | C5/3 C5/1 | ${vnE} R/1`;
const stA='E4/.5 E4/.5 G4/1 E4/.5 E4/.5 G4/1 | A4/.5 G4/.5 E4/.5 G4/.5 C5/2 | D4/.5 D4/.5 F4/1 D4/.5 D4/.5 F4/1',stB='F4/1 A4/1 C5/1.5 A4/.5 | G4/1 E4/1 C4/2 | F4/1 A4/1 D5/1.5 C5/.5 | B4/1 A4/1 G4/2';
const santa=`${stA} | G4/.5 F4/.5 D4/.5 F4/.5 B4/2 | ${stA} | G4/.5 A4/.5 B4/.5 D5/.5 C5/2 | ${stB} | ${stA} | G4/.5 F4/.5 D4/.5 F4/.5 B4/2 | ${stA} | G4/.5 A4/.5 B4/.5 D5/.5 C5/2 | C5/.5 G4/.5 E4/.5 G4/.5 C5/2`;
const sfA='G4/2 E4/1 | A4/2 F4/1 | G4/1 C5/1 B4/1 | G4/3 | F4/2 D4/1 | G4/2 E4/1',flake=`${sfA} | D4/1 E4/1 F4/1 | D4/3 | ${sfA} | D4/1 F4/1 B3/1 | C4/3 | A4/1 C5/1 A4/1 | G4/2 E4/1 | F4/1 A4/1 F4/1 | E4/3 | A4/1 C5/1 E5/1 | D5/2 C5/1 | B4/1 A4/1 F#4/1 | G4/3 | ${sfA} | D4/1 F4/1 B4/1 | C5/3`;
const wwC='C F D G E Am G C';
/* [이름, 빠르기, 악보, 화음, 화음 박수, 스타일, 예전 번호(별 기록 옮기기)] */
const L=[
 ['반짝반짝 작은별',100,twinkle,'C C F C F C G C C F C G C F C G C C F C F C G C',2,'box',0],
 ['떴다 떴다 비행기',108,x(mary,2),x('C C C C G G C C C C C C G G C C',2),2,'pluck',1],
 ['맥도널드 농장',112,x(farm,2),x('C C F C C G C C C C F C C G C C',2),2,'country',3],
 ['성자의 행진',132,x(saints,2),x('C C C C C C C G C C C F F C G C',2),4,'dixie',-1],
 ['탐사차 출동',112,x(car,2),x('C C F C F F G C C C F F C G C C',2),2,'rock',14],
 ['똑딱 할아버지',108,x(oldman,2),x('C C C C F C G G C C C C G G C C',2),2,'pluck',2],
 ['런던 다리',108,x(lb,2),x('C C C C G G C C C C C C G G C C',2),2,'march',5],
 ['우주 대원 행진곡',108,march,'C C C C F C G G Dm Dm Dm Dm G G C C C C F C F F C C C C F G C G C C',2,'march',9],
 ['오 수재너',126,x(sus,2),x('C C C C G C C G C F F C G C C G C',2),4,'country',-1],
 ['자장자장 자장가',92,x(lull,2),x('C C C F G G G C',2),3,'dream',7],
 ['나비야',100,x(nabi,2),x('C G C C C G C C G G C C C G C C',2),2,'chip',4],
 ['노를 저어라',116,x(row,3),x('C C C C C C G C',3),3,'pluck',8],
 ['아름답고 푸른 도나우',168,danube,'C C C C C C C G G G G G G G G C C C C C C C C F F Dm Dm G C C G G C',3,'waltz',-1],
 ['별빛 톡톡',104,x(rain,2),x('C C F G Dm Dm G C C F C C G C G C',2),2,'bossa',11],
 ['징글벨',138,jingle,'C C C C C C F F Dm Dm G G G G C C C C C C C C F F Dm Dm G G G G C C C C C C C C C C F F C C D D G G C C C C C C C C F F C C G G C C',2,'sleigh',12],
 ['꿈속의 고향 (신세계 교향곡)',84,newworld,'C C C C C G G G C C C C G G C C F F Em Am F G F F C C C C C G G G C C C C G G C C',2,'orch',-1],
 ['아침 종소리',112,x(fj,2),x('C C C C C C C C C C C C C G C C',2),2,'disco',10],
 ['미뉴에트',116,x(minuet,2),x('C C F C Dm C G G C C F C Dm C G C',2),3,'harpsi',-1],
 ['아리랑',92,x(arirang,2),x('C C C C C Am C C C C C C C Am C C',2),3,'gayo',-1],
 ['백조의 호수',84,x(swan,2),x('Am Am F Am Am Am F Am',2),4,'orch',-1],
 ['로켓 발사',116,x(rocket,2),x('C F G C C Am G G C C F F G G C C',2),2,'disco',19],
 ['올드 랭 사인',104,auld,'C C G C F C G F C C G C F C G F C',4,'orch',-1],
 ['잠꾸러기 큰곰자리',100,bear,'C C F C C F G C C F C G C Dm G C',3,'dream',6],
 ['신나는 행진',116,x(yankee,4),x('C G C G C G G C',4),2,'march',16],
 ['그린슬리브스',138,green,'Am Am Am Am G G Am Am E E Am Am G G Am E Am Am C C G G Am Am E E C C G G Am E Am Am',3,'harpsi',-1],
 ['별똥별 질주',116,x(comet,2),x('C C F F G G C C C C F F G G C C',2),2,'chip',21],
 ['기쁨의 노래',112,joy,'C C G G C C C G C C G G C C G C G C G C G C C G C C G G C C G C',2,'rock',13],
 ['비발디의 봄',100,spring,'C C C C C C C G C C C C C G C C C C F G C C C C F G',2,'orch',-1],
 ['은하수 왈츠',144,x(waltz,2),x('C C F C Dm Dm G G G C F G C F G C',2),3,'waltz',15],
 ['캐논',126,canon,'C G Am Em F C F G C G Am Em F C F G C G Am Em F C F G C G Am Em F C F G C G Am Em F C F G C C',2,'pop',-1],
 ['운석이 쿵쾅',116,x(boom,2),x('C C C C F F F F G G G G C G C C',2),2,'rock',20],
 ['엘리제를 위하여',138,elise,'Am Am Am E Am Am Am E Am C G Am E Am Am E Am Am Am E Am C G Am E Am Am E Am Am Am E Am',3,'piano',-1],
 ['삐뽀 로봇 댄스',116,x(robot,2),x('C C F G Dm Dm G C C C F G G G C C',2),2,'chip',17],
 ['우주 해적선',112,x(pirate,2),x('Am Am C G F F C C Am F Dm Dm C G Am Am',2),2,'rock',18],
 ['엔터테이너',84,x(entertain,2),x('C C C G C C Am D G C C G C C C G C',2),2,'rag',-1],
 ['산속 마왕의 궁전',126,mking,'Am B Am C Am B Am C Em B Em G Em B Em G Am B Am C Am B Am C Am',4,'spooky',-1],
 ['무지개 대축제',124,x(rainbow,2),x('C C F F G G C C C F F C G G C C',2),2,'disco',23],
 ['터키 행진곡',112,turk,'Am Am Am Am Am Em Em Em Em Am Am Am Am Em Em Em C C G C G C E C E C G C G C E C E Am Am Am Am Dm Am E Am',2,'piano',-1],
 ['윌리엄 텔 서곡',138,tell,'C C C C G C C C G C C C C G C C C G C C C C G C C C G C C C C G C C C G C C C C',2,'gallop',-1],
 ['신나는 캉캉',126,x(cancan,2),x('C G C F G G C G C G C F G G C C',2),2,'gallop',22],
 ['고요한 밤 거룩한 밤',96,silent,'C C C C G G C C F F C C F F C C G G C C C G C C',3,'choir',-1],
 ['기쁘다 구주 오셨네',108,x(jw,2),x('C C G C F G C C C C C C C G G C C G C C',2),2,'march',-1],
 ['위 위시 유 어 메리 크리스마스',152,wish,'C '+wwC+' C G D G C C G C '+wwC,3,'sleigh',-1],
 ['덱 더 홀',138,deck,x('C C C C G C G C',2)+' G G C G Em Am D G C C C C F C G C',2,'sleigh',-1],
 ['저 들 밖에 한밤중에',120,noel,'C '+x('C C F C F G C C',3),3,'snow',-1],
 ['천사 찬송하기를',116,hark,'C C C C C C C C C C C C G G D G C C G C C C G C F F Dm Dm G C G C F F Dm Dm G C G C',2,'march',-1],
 ['참 반가운 신도여',116,adeste,'C C C C G G C C C G Am D G C G D G G C C F C G D G C C G C C C C C G F D G F C G C C',2,'choir',-1],
 ['글로리아 (천사들의 노래가)',126,gloria,tc(x('C C G C C C G C',2)+' '+x('C F Dm G C F G G C C C G',2)+' C C',5),2,'orch',-1],
 ['오 베들레헴 작은 골',100,bethl,tc('C C C C G Dm C G C C C F G Dm C G C C Am F E E F G C C C C G Dm C G C C',5),2,'box',-1],
 ['그 어린 주 예수',104,manger,'F '+x('F F A# F C C F F F F A# F C F C F',2),3,'dream',-1],
 ['소나무야 소나무야',104,tannen,'F F F C F F F C F F C C F F F C F',3,'waltz',-1],
 ['동방박사 세 사람',168,kings,'Am Am E Am Am Am E Am Am G C C Dm E Am G C C F C C C F C Am G F G C C F C',3,'gayo',-1],
 ['착한 왕 웬세슬라스',126,wences,tc(x('C C C G F G C C',2)+' C G C C F G C C C G C G C G C F C C',5),2,'harpsi4',-1],
 ['산타 니콜라스 할아버지',120,jolly,tc('C C G G Am Am C C F F C C D D G G C C G G Am Am C C F F C C G G C C',5),2,'country',-1],
 ['만백성 기뻐하여라',138,gmMer,tc('Am Am Am Am Am G F G Em Em Am Am Am G F G Em Em Dm Dm C G Am G G G C C Am E Am Am G G C C Am E Am Am',5),2,'pop',-1],
 ['종의 캐럴 (슈체드리크)',176,shche,'Am Am F F Dm Dm Am Am C C Am Am F Am Dm Am F Am Dm Am E E E E Am Am F F Dm Dm Am Am Am',3,'snow',-1],
 ['딩동 즐거운 종소리',132,dingdong,x('C F C C F G C C',2)+' '+x('C C Dm Dm Am Am G G C C F G C C',2),2,'bells',-1],
 ['곧 오소서 임마누엘',112,veni,'Am Am Dm C Am G Am Dm G G Am Dm C G C Dm C Am G Am',4,'orch',-1],
 ['산타 로켓 출동',126,santa,'C C F C Dm Dm G G C C F C Dm Dm G C F F C C F F G G C C F C Dm Dm G G C C F C Dm Dm G C C C',2,'disco',-1],
 ['눈송이 왈츠',138,flake,'C F C C G C G G C F C C G C G C F C F C F D D G C F C C G C G C',3,'snow',-1]
];
/* 갈래: x 캐럴, k 동요, c 클래식, f 민요, n 새 노래 */
const CAT='k k k f n k k n f n k k c n x c k c f c n fx n f fx n c c n c n c n n c c n c c c'.split(' ');
return L.map(([name,bpm,mel,ch,cu,st,old],i)=>({name,bpm,cat:CAT[i]||(i>57?'xn':'x'),mel:mel.replace(/\|/g,' ').trim(),bars:mel,ch,cu,st,old}));
})();
