# Coogle(@coogle.ai) 인수인계서 — 다른 Claude가 그대로 이어서 진행하기

작성: 2026-12-07 11:4x KST, 13:2x 갱신(12/7 DM live). 이 문서 하나와 운영 저장소만 있으면 지금 하던 일을 이어서 할 수 있게 정리했어요.
**새 Claude는 이 문서를 먼저 읽고, 그다음 저장소 루트 `CLAUDE.md` 맨 위 '리브랜딩: @coogle.ai' 절을 읽어요(모든 규칙의 원본).**

비밀번호·토큰·API 키는 이 문서에 넣지 않았어요. 로그인은 각 서비스에 사용자가 직접 해 둔 상태를 그대로 써요.

---

## 0. 새 Claude가 처음 할 일 (체크리스트)

1. 운영 저장소 연결: GitHub `eatworklovetrade/junglejuggle-ops` (push 권한). `git clone https://github.com/eatworklovetrade/junglejuggle-ops`.
2. `CLAUDE.md`(맨 위 '리브랜딩: @coogle.ai' 절이 최우선) → 이 문서 → `docs/handoff/hook_rules.md`(대본·후킹 규칙집) → `ai/topics.json` → 최근 릴스 폴더 `ai/reels/2026-12-06-claude-wifi-doctor/v2-final/` 순서로 읽기.
3. 커넥터 연결 확인(아래 2절): Ludyte, Notion, Zorcha, Claude in Chrome(집 Chrome), Higgsfield(선택), Claude Docs.
4. 예약 작업 3개 다시 만들기(같은 계정이면 이미 있음, 새 계정이면 `docs/handoff/scheduled_tasks.md` 원문으로 다시 생성).
5. 사용자에게 매 답변 끝에 '다음 지시 추천 모델·노력 수준' 한 줄 붙이기(사용자 고정 요청).

---

## 1. 계정·브랜드 기본 정보

| 항목 | 값 |
|---|---|
| 인스타 운영 계정 | **@coogle.ai** (2026-11-22 @jungle.gcc → 변경, 그 전 @junglejuggle). 이름 칸 'Coogle \| 클로드·챗GPT AI 꿀팁' |
| 소개 3줄 | '🔍 구글링 말고 쿠글링 / 클로드·챗GPT 직접 써 보고 진짜 되는 것만 / 🎁 놓치면 안될 AI 꿀팁 및 트렌드' |
| 프로필 사진 | 검정 배경 흰 'Coogle' C안 — `brand/coogle/pfp_C.png`, 로고 코드 `brand/coogle/logo_snippet.html`(Inter Display 800, 'C + 테두리 원 + 꽉 찬 원 + gle', 다른 글꼴 금지) |
| 둘러보기용 개인 인스타 | @wig_glwiggl (운영 계정으로 남의 게시물 둘러보지 않음) |
| 브라우저 | 집 Chrome만(monkeywarr12345 gmail 로그인). Claude in Chrome에 여러 대 있으면 이름이 'Browser 1'인 것(Windows)만 쓴다 — deviceId는 다시 연결하면 바뀌니 이름으로 고른다(2026-12-10 확인 값 51cff24e-dda8-48dc-8baf-08492b506fe5). 'Browser 2'는 쓰지 않음. 회사 노트북 브라우저 금지 |
| 게시 | **사용자가 인스타 앱에서 직접** 올림(자동 게시 꺼짐, `pause.json` until 2099). Claude는 영상·표지·캡션·노션·DM까지 |
| 편성 | 화요일만 쉬고 월·수·목·금·토·일 **18:00** 게시 |
| 말투 | 화면·캡션·DM 모두 해요체. 대사는 '친구한테 말하듯' 사람 말(가운뎃점 나열·명사 끝맺음 금지) |

---

## 2. 연결된 서비스(커넥터)·외부 계정

| 서비스 | 용도 | 연결 정보 / 고정 ID |
|---|---|---|
| **GitHub** | 운영 저장소(모든 파일·영상·기록) | `eatworklovetrade/junglejuggle-ops` (public). 옛 자료실 `junglegcc/junglegcc.github.io`(노션 표지 배너 올릴 때만) |
| **Ludyte** (러다이트) | 흑백 카툰 캐릭터 이미지·5초 클립, 음악(Music Studio), 캐릭터 교체(스턴트) | 커스텀 커넥터 `https://mcp.ludyte.com/mcp`. Pro 구독. 계약 버전 `ludyte.task-agent` 1.22.0. **이미지·업스케일(1080p) 하루 한도 → 09:00 KST 리셋** |
| **Notion** | 릴스별 자료 페이지(DM 링크 대상) | DB '정글 GCC 자료' `collection://41898083-0424-81f2-ab2d-000b924bd01a`. 공개 주소 형식 `https://observant-kiwi-cfe.notion.site/<id(하이픈 없이)>` (app.notion.com 주소는 쓰지 않음). 행 속성: 상태 '공개', 게시일, 도구, 키워드, **목록 표시 체크 금지**. 기준 페이지 41898083-0424-8114-ae85-dd3d286cdf88 · 41898083-0424-819d-8be1-d60c884c062a |
| **Zorcha** | 댓글 → DM 자동화 | 커넥터 `https://zorcha.com/mcp`(무료 플랜이라 MCP 생성은 막힘) → **집 Chrome으로** `https://zorcha.com` 먼저 연 뒤 `https://zorcha.com/app/6af6631a8643761109c34a37/automations`. ⚠ WhatsApp 번호 입력 팝업이 뜨면 번호 넣지 말고 X로 닫기 |
| **Claude in Chrome** | 집 Chrome 조작(Zorcha, 러다이트 결과 받기) | 위 Browser 1 |
| **Higgsfield** | (예전) 진행자·TTS. 지금은 거의 안 씀 | `https://mcp.higgsfield.ai/mcp`. 잔액 0.18 크레딧 — **크레딧 사용은 사용자 허락 필수, 결제·충전 금지** |
| **ElevenLabs** | 사용자 본인 목소리 녹음 | 사용자가 직접 만들어서 mp3를 대화에 보냄(파일명 `ElevenLabs_…_30대_한국_남성_개발자_크리에이터_ivc_s50_sim75_v4.mp3`) |
| **Claude Docs** | 규칙 문서 | 'Coogle 릴스 대본·후킹 규칙집' https://claude.ai/artifact/V4byzW5R1iEedaWEBrM6FS — 저장소 사본 `docs/handoff/hook_rules.md`(문서에 접근 못 하는 Claude는 이걸 읽기) |
| Instagram API | (옛 자동 게시·인사이트 수집) | GitHub Actions(collect.yml). 게시는 멈춤 |

---

## 3. 예약 작업(현재 켜져 있는 3개)

원문 프롬프트 전체는 `docs/handoff/scheduled_tasks.md`. 같은 claude.ai 계정이면 그대로 돌고 있어요.

| 이름 | 시각(KST) | 하는 일 | 필요 |
|---|---|---|---|
| Coogle 릴스 대본·스토리보드 준비 (`trig_0171pFFTL8ad7FkoQMy2isfa`) | 월 빼고 매일 08:47 | 내일 게시분 주제 선점 → 사실 확인 → 대본 → 러다이트 캐릭터 이미지·클립 4개 생성 요청 → 스토리보드 13컷·표지·캡션·노션·dm.json → 팩트체크·그로스 검토 → 알림(녹음 요청) | 클라우드 |
| jungle.gcc Zorcha 릴스별 DM 설정 · 집 Chrome (`trig_019RVFaiqpp2rFHEPbnsbubg`) | 월·수·금·토·일 12:37 | 오늘 dm.json 보고 Zorcha 자동화 복제 → Live → dm.json `"zorcha":"live"` | **이 컴퓨터(집 Chrome)** |
| jungle.gcc 주간 회고·벤치마크 (`trig_01MJu3aEuEiJP4mccDLFjeZY`) | 월 02:47 | 벤치마크 15계정·우리 인사이트 → topics.json 순서·playbook 갱신 | 클라우드 |

⚠ 알아 둘 점: 12/7 12:37 실행은 DM을 걸지 못해(pending 유지) 13:2x에 대화에서 직접 걸었어요. 12:37 작업이 안 걸었으면 dm.json `zorcha`가 pending인지 보고 직접 거세요. 또 12:37 Zorcha 작업은 일·월·수·금·토에만 돌아요. 편성상 **목요일도 게시**하므로 목요일 DM은 사용자가 'DM 예약해줘'라고 하면 대화에서 직접 걸어요(또는 이 작업 요일에 목(4)을 추가).
⚠ 예약 작업 프롬프트 일부엔 옛 이름(@jungle.gcc)·'음악 없는 버전' 같은 예전 표현이 남아 있어요. 충돌하면 CLAUDE.md '리브랜딩: @coogle.ai' 절을 따라요.

---

## 4. 지금 진행 상황 (2026-12-07 13:20 기준)

| 날짜 | 주제(키워드) | 상태 |
|---|---|---|
| 12/5 토 | 클로드 스킬로 국장 분석(국장) | 게시·DM live |
| 12/6 일 | 클로드 코드 와이파이 진단(진단) | 완성본 `media/ai/2026-12-06-claude-wifi-doctor/reel_coogle.mp4`, DM live |
| **12/7 월** | EBS AI이솦 AI 5개 무료(공짜) | 완성본 `media/ai/2026-12-07-free-ai-unlocked/reel_coogle.mp4`·`cover_coogle.jpg` 전달 완료. **DM live**(Zorcha '12.07 EBS AI이솦 AI 5개 0원 · 공짜 → 노션', id 6b1632dab2e01b53a19a8b00, Next Post or Reel — 18:00 사용자 게시 대기). 이 인수인계 시점까지 끝난 마지막 작업 |
| 12/8 화 | 쉼 | — |
| 12/9 수 | n=32 고수 — 클로드 코드 만든 사람의 사용법 3가지 | **다음 할 일.** 12/8(화) 08:47 준비 작업이 대본·보드·노션을 만들고 녹음을 요청함 → 녹음 받으면 5절 흐름대로 완성 |
| 12/10 목 | n=31 한도 — 오후 한도 끝나는 사람 2배 오래 쓰기 | 예정 |
| 12/11 금 | n=37 프사 | 예정 |
| 12/12 토 | n=38 면접 | 예정 |
| 12/13 일 | n=39 기억 | 예정 |
| 예비 | n=18 무료(오픈소스 갈아타기), n=40 앨범, n=41 혜택 | ready/todo |

12/7 노션: https://observant-kiwi-cfe.notion.site/42e980830424815994f8e8f287234a3c (러다이트 세션 54793e2d-f271-43cc-9b18-035cdf08acce)

**번외(쿠글과 무관)**: Classys 볼뉴머 × 볼푸 광고 영상 — `clients/classys/volfu/`, 최종 v11. 쿠글 규칙·편성과 섞지 않음(사용자 지시 2026-12-06).

---

## 5. 매일 제작 흐름 (사용자가 녹음 보낸 뒤)

기준 틀: **`ai/reels/2026-12-06-claude-wifi-doctor/v2-final/`** 또는 `2026-12-07-free-ai-unlocked/v2-final/` (둘이 가장 최신·검증됨).

1. **대사 주기**: '대사 줘' → `ai/reels/<D>-*/script.txt`의 녹음 줄만 코드 블록으로. (주석 `#` 줄 제외)
2. **녹음 받기**: mp3를 `ai/reels/<D>-*/voice/vo.mp3`로 복사. `silencedetect=n=-38dB:d=0.18`로 문장 덩어리 시작·끝 측정(줄 안 끊김은 `-34dB:d=0.06`).
3. **쉼 줄이기**: `tight.py`의 `S`(말 구간), `INTRA`(같은 줄 안 쉼 index), `TEMPO`(1.00~1.07) 수정 → `v_fit.wav`, `starts.json`. 목표 28~33초(정보 많으면 33~34초 허용, 대사 빼기 전에 쉼·속도로 먼저 맞춤).
4. **보드 → 최종**: `v1-board/{index.html,main.js,faces.js}`를 `v2-final/`로 복사. main.js의 `CAPS` 시작 시각(=starts−0.05), `SC` 장면 시작, `DUR`(목소리 끝+0.7~0.8초) 교체. s1 카드의 `rotate(-2deg)` 제거(영상 구멍과 어긋남). index.html `<style>` 앞에 `html.tr .cc{background:transparent!important}html.tr .cc .tag,html.tr .cc .ph{display:none!important}` 추가.
5. **러다이트 클립 받기**(샌드박스는 러다이트·R2 주소에 직접 못 감 → Chrome 중계):
   - `get_session`으로 runs → `get_runs`로 child run → 결과 R2 주소.
   - 집 Chrome에서 `https://github.com/eatworklovetrade/junglejuggle-ops/upload/main/xfer/<폴더>` 열기 → JS로 빨간 XFER 버튼 추가(`window.open(R2주소,'_blank')`, 창 옵션 없이 — 그래야 탭 그룹에 들어감) → find로 버튼 ref 찾아 클릭 → 새 탭에서 fetch로 blob 받아 `window.opener.postMessage({xfer:[{n,b}]},'https://github.com')` → 원래 탭에서 DataTransfer로 file input에 넣고 'Commit changes' 클릭 → `git pull` → `git mv xfer/<폴더>/*.mp4 …/v2-final/lud/`.
   - **흑백 카툰인지 꼭 확인**: 가끔 회색 3D 그림체·애플 로고가 나옴(12/7 C·D). 그러면 같은 세션에 "EXACT art style… flat 2D ink line art, pure white background, NO shading/gradients/3D, laptop lid plain no logo"를 넣어 다시 생성(reference_ids에 first_frame 첨부 id).
6. **clips.json**: 카드 구멍 `rect`(index.html의 `.cc` left/top/width/height), `t0`=장면 시작+data-a, `dur`=다음 장면까지, `ss`(클립 안 시작점), `crop`(1080 기준 정사각형에서 카드 비율로).
7. **효과음**: `sfx.py`의 `SCS=[…]`(장면 시작)와 장면별 pop/thump/key/ding/boing 큐 수정, `D=`길이.
8. **렌더·합성**: `node renderall.js fr 0 <D*30>` → `compose.py`의 `D=` 맞추고 `python3 compose.py out.mp4`. 배경음악 `/home/claude/work/g23/bgmPop.wav`(-26 LUFS 로파이 팝, 없으면 러다이트 Music Studio로 새로).
9. **검사(필수)**: ffprobe 오디오 패킷 틈 0.05초 이상 없음, 끝 = D, `ebur128` I ≈ -14 LUFS, 장면 경계·클립 등장 프레임 타일로 눈 확인, 숫자·고유명사 오타.
10. **전달**: `media/ai/<id>/reel_coogle.mp4`, `cover_coogle.jpg` → 커밋·push → SendUserFile + 캡션 전문(코드 블록) + 노션 주소 + DM 상태. `topics.json` note 갱신.
11. **DM 예약**('DM 예약해줘'): ① 새 탭 `https://zorcha.com` → `…/automations` ② WhatsApp 번호 팝업은 번호 없이 X로 닫기 ③ 최근 'MM.DD … → 노션' 행 Duplicate → 이름 입력칸에 JS value setter로 dm.json `automation_name` → Duplicate ④ 편집 화면에서 'Next Post or Reel' 타일 클릭(Any post or reel 꺼짐) ⑤ Any keyword 켜짐 확인 ⑥ DM textarea에 JS value setter+input 이벤트로 dm.json `dm_text`(한글 누락 방지) ⑦ '자료 열기' 연필 → URL 입력칸에 노션 공개 주소 → Save Link → 다시 열어 값 확인 ⑧ get_page_text로 공개 답글 3개·Opening Message·Ask to follow·'0 Errors' 확인 ⑨ find로 'Go Live' ref 클릭 → 목록에서 Live 확인 ⑩ dm.json `zorcha:"live"`, `zorcha_auto`, `zorcha_id`(편집 화면 URL 끝 id) 기록·push, 탭 닫기.

---

## 6. 꼭 지킬 규칙 (요약 — 원본은 CLAUDE.md)

- **룩**: 블랙앤화이트 카툰. 순백 #FFFFFF 배경+옅은 도트, 굵은 검정 외곽선·하드 섀도 카드, 강조=검정 박스 흰 글자. 다른 색은 의미 있을 때만 점처럼(빨간 펜 동그라미·도장 #FF4B3E). 밈(GIPHY) 금지.
- **러다이트 클립**: 흑백 카툰 캐릭터 1장 → first_frame으로 5초 1:1 클립 3~4개, 카드 안에. 글자·숫자·로고는 전부 우리 오버레이(러다이트에 '글자 없음' 명시). first_frame은 send_message `reference_ids`에 첨부 id를 꼭 넣어야 적용됨.
- **캡션**: 첫 줄에 댓글 키워드, 해시태그 **정확히 5개**, 프롬프트 원문 금지(DM 자료로만), AI 사용 안내 문구 쓰지 않음(실사 사람이 나올 때만 인스타 'AI 정보' 라벨 안내).
- **마지막 장면·대사**: '팔로우하고 댓글에 ○○ 남기면 … 보내 드려요'. Zorcha는 Any keyword(아무 댓글이나 DM) — 이 사실은 공개하지 않음.
- **자막**: 대사 그대로, 문장 덩어리 단위로 음성 시작점에 맞춤, 최대 2줄.
- **오디오**: 비디오 먼저 렌더 → 오디오 따로 믹스 → `-c:v copy`로 합치기(한 명령에 넣으면 오디오가 끊김). 덕킹 키에 apad, 믹스 후 `apad=whole_dur=D,atrim=0:D`로 길이 맞추기.
- **사실 확인**: 기능·메뉴·요금·숫자는 공식 문서로, 확인 못 한 숫자는 빼기.
- **안전**: 결제·충전 금지, Higgsfield 크레딧은 허락 받고, 권한 승인 창 대신 누르지 않기, **fable 모델 절대 쓰지 않기**, 비밀번호 입력 안 함, 남의 캐릭터·사칭·가짜 후기 금지.
- **보고**: 한국어 해요체, 매 답변 끝에 '다음 지시 추천 모델: ○○ · 노력 수준 ○○'.

---

## 7. 자주 막히는 곳과 해결

| 증상 | 해결 |
|---|---|
| 러다이트 `revision_conflict` | `error.current_revision`으로 새 idempotency_key 붙여 한 번 재시도 |
| 러다이트 이미지/업스케일 한도 초과 | 09:00 KST 리셋. 급하면 `upscale:false`로 먼저 만들고 다음 날 교체 |
| 스턴트(캐릭터 교체) `recast_options_unsupported` | `composer_surface:"stunt"` + `video_count:1` + `audio_policy:"prompt_only"` + aspect·duration 명시 |
| XFER 버튼 클릭해도 새 탭 안 열림 | 좌표 대신 `find`로 버튼 ref 찾아 ref 클릭 |
| 슬로모션한 클립이 중간에 끊겨 흰 화면 | `-t`를 입력 옵션(`-i` 앞)에 둬야 함 — 출력에 두면 결과가 잘림 |
| 오버레이 PNG가 RGB로 저장돼 영상이 끊김 | fixrgba.py로 RGBA 통일 |
| 샌드박스에서 mcp.ludyte.com·R2 접근 불가 | Chrome 탭(mcp.ludyte.com 오리진)에서 PUT/fetch, GitHub raw로 파일 공급 |

---

## 8. 주요 경로

- 규칙: `CLAUDE.md`, `ai/README.md`(옛 정글 v7 가이드 — 쿠글 절과 충돌하면 쿠글 우선)
- 주제표: `ai/topics.json` (`plan_date`가 '내일'인 주제 우선)
- 릴스 폴더: `ai/reels/<YYYY-MM-DD>-<slug>/` — `script.txt` `caption.txt` `dm.json` `lud/ludyte.md` `v1-board/`(보드·표지) `v2-final/`(최종 합성) `voice/`
- 완성본: `media/ai/<id>/reel_coogle.mp4`, `cover_coogle.jpg`
- 기록: `playbook/log/<날짜>.md`, `playbook/predictions/ai-reels.md`, `playbook/benchmark/`
- 번외: `clients/classys/volfu/`

---

## 9. 작업 환경 준비 (새 샌드박스)

- 필요한 도구: ffmpeg/ffprobe, Python3(+numpy, Pillow), Node + **playwright(chromium)**. 오버레이 렌더(`renderall.js`)가 playwright를 씀 — 지금 샌드박스는 `node_modules`를 작업 폴더에 심볼릭 링크로 걸어 썼어요. 새 환경에선 `npm i playwright && npx playwright install chromium`(네트워크 허용 필요).
- 배경음악: `brand/coogle/music/bgmPop.wav`(저장소에 포함). 최신 compose.py 두 개는 이 경로를 씀.
- 글꼴: Pretendard·Inter Display는 `index.html`이 불러오는 방식 그대로(오프라인이면 로컬 설치 필요).
- 러다이트 세션 하나를 릴스마다 새로 만들고 `lud/ludyte.md`에 세션 id·run id 기록.
