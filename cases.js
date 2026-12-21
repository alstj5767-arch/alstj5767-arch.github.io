// Example briefs, in collection order. Duration, keywords, concept, three decisions, output, review question.
const briefs=[[],[
 [6,'모듈 · 조립 · 확장','이사를 자주 하는 1인 가구가 새 공간에 맞춰 가구를 바꾸는 모습을 네 개의 블록으로 표현한다.','패널 한 장을 둥근 사각형으로 단순화한다.','블록 사이의 빈 십자를 조인트처럼 남겨 연결 방식을 보여준다.','설명서에는 네 블록을 풀어 조립 순서에 맞춰 배치한다.','모듈 심벌과 조립 안내 그래픽','작은 조인트 라벨에서도 가운데 틈이 선명하게 보일까?'],
 [4,'계절 · 겹침 · 색온도','같은 물건도 계절마다 다르게 보이는 순간을 떠올리며, 색만 바꿔도 이어지는 패턴을 설계한다.','계절별 빛을 따뜻한 색과 차가운 색으로 나눈다.','하나의 타원을 회전시키며 겹친 부분의 밀도를 바꾼다.','쇼핑백의 접히는 선을 따라 패턴의 중심을 옮긴다.','시즌 패턴과 쇼핑백 적용안','색을 바꿔도 같은 브랜드로 인식되는가?'],
 [5,'향 · 궤도 · 농도','시향하기 어려운 온라인 구매 환경에서 향의 무게를 선의 밀도로 짐작하게 한다.','향을 가벼움부터 묵직함까지 세 단계로 분류한다.','중심은 고정하고 바깥쪽 궤도 사이의 간격을 달리한다.','병 라벨과 상자의 궤도가 나란히 놓일 때 이어지게 한다.','향수 라벨과 단상자','작은 화면에서도 농도별 차이를 구분할 수 있을까?'],
 [3,'골격 · 비례 · 반복','테이블의 다리와 상판이 만나는 각도를 글자의 가로획과 세로획에 옮긴다.','가구의 정면도에서 공통된 수직선과 모서리를 찾는다.','F와 R의 폭을 다르게 두고 글자 사이의 흰 공간을 맞춘다.','한 줄은 간판에, 반복 조합은 포장지에 사용한다.','워드마크와 포장 패턴','간판을 멀리서 볼 때 R과 A가 붙어 보이지 않을까?'],
 [4,'오후 · 채광 · 휴식','창가를 따라 천천히 움직이는 빛을 카페의 시간대별 색으로 기록한다.','창틀 사이로 들어오는 빛을 길쭉한 띠로 나눈다.','띠의 높이를 조금씩 달리해 해가 기우는 흐름을 만든다.','컵을 돌리면 색이 달라지도록 띠를 둘레에 펼친다.','컵 슬리브와 매장 포스터','곡면에 감은 뒤에도 색의 흐름이 이어질까?']
],[
 [8,'쌍둥이 · 탐사 · 당분','낯선 지구에서 당분을 찾는 두 탐사대원의 성격 차이를 실루엣과 행동으로 구분한다.','눌라는 당분을 감지하고 룰라는 표본을 채집한다.','눌라의 처진 귀와 룰라의 각진 나선형 귀를 대비시킨다.','같은 사과를 보고 멈칫하는 동작과 바로 기록하는 동작을 나란히 둔다.','캐릭터 설정과 탐사 장면 구상','대사가 없어도 탐지와 채집 역할이 읽힐까?'],
 [3,'가시 · 쿠션 · 탄성','날카로운 가시의 윤곽에 폭신한 원단을 입혀 반전이 느껴지는 여행용 백팩을 만든다.','공중에서 몸을 접은 자세로 가방이 먼저 보이게 한다.','얼굴 장식을 빼고 가시의 길이와 방향에 차이를 둔다.','부츠 밑창의 둥근 모양을 백팩 볼륨과 연결한다.','백팩 의상과 점프 포즈','가시가 얼굴이나 어깨선과 겹치지 않는가?'],
 [4,'관찰 · 기록 · 일상','스케치북을 끌어안은 자세로 작업을 시작하기 전 잠깐의 집중을 보여준다.','한쪽 다리에 무게를 두고 어깨의 힘을 뺀다.','재킷의 각진 외곽과 느슨하게 묶은 머리를 대비한다.','시선이 닿는 위치에 스케치북과 연필을 모은다.','기본형 전신 포즈','소품을 가려도 같은 인물로 보일까?'],
 [2,'원근 · 무게 · 도약','구두 밑창이 카메라 가까이 들어오는 순간을 골라 인물의 자신감을 강조한다.','바닥에 가까운 시점에서 올려다보는 구도를 잡는다.','뒤쪽 어깨와 앞쪽 구두를 대각선 양 끝에 둔다.','재킷을 쥔 손으로 상체의 균형을 잡는다.','로우앵글 포즈 시안','구두가 가장 커지는 순간에도 눈매가 보일까?'],
 [3,'시선 · 분사 · 거리','관람객 앞에 투명한 유리가 있다고 가정하고 캐릭터가 그 위에 글씨를 쓰는 순간을 잡는다.','무릎을 굽힌 상태에서 위를 보게 한다.','선글라스와 노즐의 각도를 같은 지점으로 향하게 한다.','손을 전경에 두고 얼굴 주변에 글자가 들어갈 공간을 남긴다.','스프레이 액션 포즈','손과 캔이 인물의 표정을 가리지 않는가?']
],[
 [4,'재생 · 박자 · 확장','첫 박자에 눌린 재생 버튼이 화면 전체로 퍼지도록 오프닝의 속도를 설계한다.','버튼이 눌리고 갈라지고 원으로 모이는 세 컷을 잡는다.','첫 타격에서 방사형 조각이 한꺼번에 뻗는다.','마지막 음을 길게 끌며 제목을 읽을 시간을 남긴다.','타이틀 시퀀스 키프레임','소리 없이도 첫 박자의 힘이 느껴질까?'],
 [2,'잔상 · 지연 · 울림','빈 방에서 한 번 울린 소리가 서서히 사라지는 길이를 선의 간격으로 옮긴다.','첫 소리는 화면 한가운데에 놓인 한 줄로 시작한다.','같은 곡선을 두 프레임씩 늦게 출발시킨다.','소리가 잦아들면 바깥쪽 선부터 가늘어지게 한다.','잔향 모션 스타일 프레임','잔상이 많은 구간에서 첫 선을 따라갈 수 있을까?'],
 [3,'순환 · 위상 · 궤적','여러 궤도가 잠깐 하나로 정렬되는 순간을 루프의 시작과 끝으로 삼는다.','중심이 같은 타원 세 개로 회전축을 정한다.','한 주기 동안 각각 한 번, 두 번, 세 번 회전시킨다.','마지막 프레임의 중복을 빼서 시작점으로 연결한다.','반복 영상 기준 프레임','반복 지점에서 속도가 끊겨 보이지 않을까?'],
 [3,'자간 · 정지 · 긴장','단어 사이에 숨을 고르는 시간을 두고 글자가 밀집했다 풀리는 리듬을 만든다.','단어를 여섯 줄로 쌓아 한 줄씩 읽히는 순서를 정한다.','강박에서 자간을 좁히고 한 줄의 색만 바꾼다.','짧은 정적 뒤에 글자가 원래 폭으로 돌아오게 한다.','키네틱 타이포그래피 시안','글자가 가장 좁을 때도 단어가 읽힐까?'],
 [4,'음역 · 파동 · 잔광','낮은 음과 높은 음이 번갈아 나타날 때 막대 높이와 밝기가 서로 다른 속도로 반응한다.','음역별로 막대 묶음을 나눈다.','저음에서는 폭을 넓히고 고음에서는 끝부분을 밝힌다.','마지막 음이 사라진 뒤 잔광만 짧게 남긴다.','뮤직 비주얼 기준 프레임','조용한 구간과 후렴의 대비가 충분한가?']
],[
 [2,'대비 · 균형 · 면적','면적이 같은 두 색 중 어느 쪽이 더 무겁게 보이는지 포스터의 중심을 바꾸며 살펴본다.','같은 면적의 도형을 중심축 주위에 놓는다.','밝은 면은 펼치고 어두운 면은 중심에 모은다.','바깥 여백을 조절해 시선이 가운데로 모이게 한다.','색면 포스터','흑백으로 바꿔도 중심이 한쪽으로 쏠리지 않을까?'],
 [3,'판화 · 어긋남 · 중첩','두 인쇄판이 조금씩 밀리면서 생기는 우연한 선을 화면의 주인공으로 삼는다.','한 가지 곡선을 두 색의 판으로 분리한다.','판마다 회전각을 바꿔 색이 만나는 면적을 조절한다.','겹침이 가장 복잡한 부분을 크게 잘라 연작으로 배치한다.','2도 인쇄 포스터 연작','가는 선이 실제 출력 크기에서도 분리될까?'],
 [4,'밀도 · 호흡 · 편집','빠르게 읽는 페이지와 잠시 머무는 페이지를 선의 밀도 차이로 구분한다.','한 페이지의 기준선을 일정한 간격으로 나눈다.','제목 주변은 촘촘하게, 본문 가장자리는 느슨하게 둔다.','펼침면을 가로질러 이어지는 곡선으로 장을 구분한다.','표지와 본문 펼침면','책의 접지선에서 패턴이 끊기지 않는가?'],
 [2,'활자 · 획 · 여백','문자를 확대했을 때 획 사이의 빈 공간이 별도의 형태로 보이는 순간을 찾는다.','O와 P의 속공간을 기준으로 글자 크기를 정한다.','같은 단어를 위아래로 겹쳐 하나의 덩어리로 만든다.','한 줄의 색을 바꿔 읽기 시작할 위치를 표시한다.','레터링 포스터','사진처럼 멀리서 봐도 단어의 윤곽이 남을까?'],
 [2,'스펙트럼 · 경계 · 잔상','이웃한 색에 따라 같은 색이 다르게 보이는 현상을 세로 띠로 비교한다.','기준색을 정하고 양쪽에 명도가 다른 색을 놓는다.','띠의 높이만 바꾸며 색이 맞닿는 길이를 조절한다.','전체와 확대 부분을 비교해 경계가 뚜렷한 조합을 고른다.','컬러 스터디 패널','작은 모바일 화면에서도 색 사이의 경계가 남는가?']
]]
const fields=[null,
 ['브랜드 전략','비주얼 시스템','브랜드 적용','브랜드 기획 및 그래픽 디자인','Illustrator · Photoshop'],
 ['캐릭터 설정','실루엣과 소품','포즈와 연출','캐릭터 디자인 및 포즈 연출','Illustrator · Blender'],
 ['스토리보드','움직임과 타이밍','사운드와 전환','콘티 및 모션 디자인','After Effects · Premiere Pro'],
 ['기본 조형','레이아웃','매체 적용','그래픽 디자인 및 편집','Illustrator · InDesign']]
// 모션 상세의 가안 영상 플레이어: 재생·일시정지, 위치 이동, 시간, 소리 상태, 크게 보기
function player(name,m,i){
 const real=collection[m][i][4]
 return '<div class="cover player" role="group" aria-label="'+name+' 가안 영상">'+study(m,i,true)+
  '<button class="bigPlay" aria-label="재생">'+icons.play+'</button><span class="flag">'+(real?'영상':'가안 영상 · 무음')+'</span>'+
  '<div class="bar"><button class="pp" aria-label="재생">'+icons.play+'</button>'+
  '<input class="seek" type="range" min="0" max="1000" step="1" value="0" aria-label="재생 위치">'+
  '<span class="time">0:00 / 0:08</span>'+
  (real?'<button class="mute" aria-pressed="true" aria-label="소리 켜기">'+icons.mute+'</button>':'<span class="mute" role="img" aria-label="소리 없는 가안 영상" title="소리 없는 가안 영상">'+icons.mute+'</span>')+
  '<button class="big" aria-label="영상 크게 보기">'+icons.expand+'</button></div></div>'
}
function bindPlayer(box,i){
 const clip=motionClip(box.querySelector('.art'),i),pp=box.querySelector('.pp'),bigPlay=box.querySelector('.bigPlay'),seek=box.querySelector('.seek'),time=box.querySelector('.time')
 const fmt=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
 let frame=0
 function sync(){
  cancelAnimationFrame(frame)
  if(!box.isConnected){clip.stop();return}
  const d=clip.duration,t=clip.time(),on=clip.playing
  seek.value=Math.round(t/d*1000);time.textContent=fmt(t)+' / '+fmt(d)
  box.classList.toggle('playing',on)
  for(const b of [pp,bigPlay]){b.innerHTML=on?icons.pause:icons.play;b.ariaLabel=on?'일시정지':'재생'}
  if(on)frame=requestAnimationFrame(sync)
 }
 const toggle=()=>{clip.playing?clip.pause():clip.play();sync()}
 pp.onclick=bigPlay.onclick=toggle
 seek.oninput=()=>{const was=clip.playing;clip.seek(seek.value/1000*clip.duration);if(was)clip.play();sync()}
 const mute=box.querySelector('button.mute')
 if(clip.video){
  clip.video.addEventListener('loadedmetadata',sync);clip.video.addEventListener('pause',sync);clip.video.addEventListener('play',sync)
  mute.onclick=()=>{const v=clip.video;v.muted=!v.muted;mute.setAttribute('aria-pressed',v.muted);mute.ariaLabel=v.muted?'소리 켜기':'소리 끄기';mute.innerHTML=v.muted?icons.mute:icons.sound}
 }
 box.clip=clip;box.sync=sync;sync()
}
function project(m,i){
 const [name,type,description]=collection[m][i],n=(i+1)%collection[m].length
 const [weeks,keys,idea,...steps]=briefs[m][i],f=fields[m]
 const facts=[['Year','2026'],['Duration',weeks+'주'],['Team','개인 작업'],['Contribution','100%'],['Role',f[3]],['Tools',f[4]]]
 const first=!dialog.open
 const origin=tiles.children[i].getBoundingClientRect()
 dialog.classList.add('project')
 dialog.setAttribute('aria-labelledby','caseName')
 article.innerHTML=`
 <div class="caseBar"><span>${titles[m][0]} Design　/　0${i+1} — 05</span><span lang="ko">가제 · 전체 내용 및 이미지는 가안입니다</span></div>
 <div class="lead">
 ${m===3?player(name,m,i):'<button class="cover" aria-label="작업물 크게 보기">'+study(m,i,true)+'<em>↗</em></button>'}
 <div class="summary">
 <small>${type}</small><h2 id="caseName">${name}</h2>
 <p lang="ko">${description}</p>
 <dl>${facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}</dl>
 </div></div>
 <div class="caseBody">
 <div class="idea"><h3>Design Concept</h3><div lang="ko"><strong>${keys}</strong><p>${idea}</p></div></div>
 <h3>Process</h3>
 <ol lang="ko">${steps.slice(0,3).map((s,j)=>'<li><small>0'+(j+1)+'</small><h4>'+f[j]+'</h4><p>'+s+'</p></li>').join('')}</ol>
 <div class="idea"><h3>Final Output</h3><div lang="ko"><strong>${steps[3]}</strong><p>${m===3?'가안 영상입니다. 실제 영상 파일로 교체하면 같은 플레이어에서 재생됩니다.':'대표 시안의 전체 구도와 세부를 확대해 볼 수 있어요.'}</p><button class="expand">${m===3?'영상':'시안'} 크게 보기 ↗</button></div></div>
 <div class="idea"><h3>Review</h3><div lang="ko"><small>다음 시안에서 확인할 점</small><p>${steps[4]}</p></div></div>
 <div class="caseNav"><button class="return">← Back to work</button><button class="forward"><span><small>Next project</small>${collection[m][n][0]}</span>${study(m,n,'next')}<span>→</span></button></div></div>`
 const close=$('#close')
 article.querySelector('.return').onclick=()=>dialog.close()
 const forward=article.querySelector('.forward')
 if(m===4&&n===0){
  forward.textContent='Contact →'
  forward.onclick=()=>{dialog.close();show(CONTACT)}
 }else forward.onclick=()=>project(m,n)
 const zoom=()=>{
  const viewer=document.createElement('dialog')
  viewer.className='viewer';viewer.setAttribute('aria-label',name+(m===3?' 가안 영상 크게 보기':' 확대 시안'))
  viewer.innerHTML=study(m,i,'zoom')+'<button aria-label="확대 닫기">×</button>'
  document.body.append(viewer)
  viewer.onclick=()=>viewer.close()
  viewer.onclose=()=>{big?.stop();viewer.remove()}
  // 모션은 확대 화면에서 영상을 이어서 재생한다
  const big=m===3?motionClip(viewer.querySelector('.art'),i):null
  if(big){const box=article.querySelector('.player'),t=box.clip.time();box.clip.pause();box.sync();big.seek(t);if(!reduce.matches)big.play()}
  viewer.showModal()
 }
 if(m===3){article.querySelector('.player .big').onclick=zoom;bindPlayer(article.querySelector('.player'),i)}
 else article.querySelector('.cover').onclick=zoom
 article.querySelector('.expand').onclick=zoom
 if(first)dialog.showModal()
 dialog.scrollTop=0;close.focus({preventScroll:true})
 if(!reduce.matches){
  const frame=first?'inset('+Math.max(0,origin.top)+'px '+Math.max(0,innerWidth-origin.right)+'px '+Math.max(0,innerHeight-origin.bottom)+'px '+Math.max(0,origin.left)+'px round 18px)':'inset(0 0 0 20%)'
  dialog.animate([{clipPath:frame,opacity:.7},{clipPath:'inset(0 round 0px)',opacity:1}],{duration:410,easing:'cubic-bezier(.18,.8,.26,1)'})
 }
}
