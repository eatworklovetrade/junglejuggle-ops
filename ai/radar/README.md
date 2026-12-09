# 쿠글(@coogle.ai) 레이더 — 수집은 Actions, 점수·노션은 Claude 예약 작업

2026-12-08 사용자 지시. 비용 0원 구조: GitHub Actions(무료)가 모으고, Claude 예약 작업(API 크레딧 없음)이 점수화해 노션 '쿠글 후보함'에 넣는다. 08:47 준비 작업은 topics.json에 plan_date 주제가 없을 때 이 후보함의 최근 24시간 '새로' 상위 후보를 먼저 검토하고, 채택하면 상태를 '채택'으로 바꾼다(CLAUDE.md 편성 순서 절).

## 수집 (`.github/workflows/radar.yml` → `scripts/radar.py`)
| KST | 모드 | 결과 |
|---|---|---|
| 05:13 | `coogle` + `news` | `data/radar/coogle/<날짜-시각>.json`, `data/radar/news/<날짜-시각>.json` |
| 14:13 | `coogle` | `data/radar/coogle/<날짜-시각>.json` |
| 04:53 | `payday` | `data/radar/payday/…` (playbook/radar-payday.md) |

- 경쟁 계정 14곳(AI 꿀팁 벤치마크 15곳 중 oaiwan.kr 제외 — 4주째 HTTP 400, 새 아이디 확인 못 함). 공식 Graph API business_discovery만, 계정당 1회 호출(media.limit(50)), 실패한 계정은 `skipped`에 사유와 함께 남기고 나머지는 계속.
- 최근 48시간 새 게시물마다: 형식(릴스 / 캐러셀 N장 / 이미지), 좋아요·댓글, **x_early**(= (좋아요+3×댓글) ÷ (그 계정 24시간 넘은 게시물의 경과시간 보정 중앙값 × f(경과시간))), `hot`(x_early ≥ 3 = '터지는 중'), `low_confidence`(3시간 미만·기준 게시물 5개 미만), 표지 OCR 키워드, 캡션 뼈대(skeleton: 첫 줄 60자·마지막 질문·구조·숫자·해시태그·키워드). 남의 캡션 원문·이미지는 저장하지 않는다.
- AI 뉴스: Anthropic(공식 sitemap의 /news/ — RSS 없음), OpenAI news RSS, Google AI·Gemini 블로그 RSS, Google DeepMind RSS, Hugging Face 블로그 RSS, GitHub 공식 검색 API(최근 7일 생성·별 50개 이상·AI 관련). 제목·링크·날짜·요약 1줄(120자)만. 막힌 원천은 `sources[이름].ok=false`로 남고 나머지는 계속. `seen.json`으로 이미 본 링크는 다시 '새로'로 안 올림.
- 시험: `python3 scripts/test_radar.py`(토큰·네트워크 없이). 수동 실행: Actions → 'Competitor + AI news radar' → Run workflow(mode coogle/payday/news/all).

## 노션
- 쿠글 후보함: https://app.notion.com/p/430980830424817bb537f7b9c067988b (data source `collection://43098083-0424-8136-a8ce-000bd4dcd2ca`, 비공개)
- 칸: 주제(제목), 날짜, 출처(뉴스/경쟁), 계정 또는 매체, 형식(릴스/캐러셀/기사/이미지), x_early, 훅 유형, 우리 각도, 점수(0~10), 링크, 상태(새로/채택/보류)

## 예약 작업 프롬프트 (사용자 검토 후 생성 — 아직 만들지 않음)
권장: 'Coogle 레이더 점수화 · 아침' `CRON_TZ=Asia/Seoul 10 6 * * *`, 'Coogle 레이더 점수화 · 오후' `CRON_TZ=Asia/Seoul 50 14 * * *` (같은 프롬프트, 이 컴퓨터 필요 없음)

```
Coogle(@coogle.ai) 레이더 점수화. 한국어로 일하고 보고한다. 사용자에게 할 일을 넘기지 않는다.

1. 저장소 eatworklovetrade/junglejuggle-ops를 clone한다(세션에 없으면 add_repo로 붙인 뒤 clone). 루트 CLAUDE.md의 리브랜딩·AI 실사용 릴스 절(특히 벤치마크 구조 규칙 ⑨)과 playbook/benchmark/ 안 가장 최근 *-ai.md 주간 회고, ai/topics.json을 읽는다. 남의 캡션 원문·이미지는 저장·복사하지 않는다(뼈대·OCR·수치만).
2. data/radar/coogle/ 에서 가장 최근 파일 1개(지금 기준 3시간 안)와, 지금이 아침 실행(12시 전)이면 data/radar/news/ 의 오늘 파일을 읽는다. 해당 파일이 없거나 3시간보다 오래됐으면 Actions가 아직 안 돌았거나 실패한 것이니 노션에는 아무것도 넣지 않고 '수집 파일 없음(마지막 파일 <이름>)'만 보고하고 끝낸다. 파일의 skipped(실패 계정)와 news sources ok=false는 보고에 한 줄로 적는다.
3. 후보 만들기: 경쟁 게시물(posts)은 x_early 상위 + hot=true를 우선 보고, 뉴스(items)는 전부 본다. 같은 소재(같은 도구·같은 기능)는 하나로 묶는다. 뉴스는 링크를 WebFetch로 열어 무엇이 바뀌었는지 실제로 확인한다(열지 못하면 '사실 확인 가능성' 0점).
4. 점수(0~10, 소수 첫째 자리):
   - 주제 우선순위(CLAUDE.md ⑨) 0~3: 클로드 스킬로 업무 통째로 맡기기·오픈소스/유료 대체·내부자(앤트로픽) 앵글·잠긴/비싼 것이 무료로 풀림 = 3, 일반 활용법 = 1~2, PPT·사진·챗GPT 명령어류 = 0~1.
   - '내 결과물 고치기' 묶음 가산 0~2(W50 회고: 우리 상위 4편이 모두 AI 결과물이 망가지는 문제(글 AI 티·이력서 탈락·화면 AI 티·얼굴 바뀜)를 고쳐 주는 편): 그 각도로 만들 수 있으면 2, 일부면 1.
   - 반응 신호 0~2: 경쟁 게시물 x_early ≥ 5 → 2, 3~5 → 1.5, 2~3 → 1(low_confidence면 0.5 감점). 뉴스는 공식 발표 24시간 안 + 일반 사용자가 바로 써 볼 수 있으면 2, 개발자·연구용이면 0.5.
   - 사실 확인 가능성 0~2: 공식 문서·블로그로 지금 실제로 되는지·무료/유료를 확인했으면 2, 일부 확인 1, 확인 불가 0.
   - 우리 형식 적합 0~1: 30초 안에 실제 작동 화면으로 보여 줄 수 있으면 1.
   - 최근 2주 우리 릴스(ai/reels/ 폴더 이름·topics.json status done)와 같은 소재면 −2, 주식 주제는 −3(W50 결정).
5. 노션 '쿠글 후보함'(data source collection://43098083-0424-8136-a8ce-000bd4dcd2ca)을 fetch해 최근 7일 행의 링크·주제를 확인하고, 같은 링크나 같은 소재는 넣지 않는다(중복 제외). 점수 상위 5~8개(6점 미만은 넣지 않음, 최소 0개 가능)를 행으로 추가한다:
   주제 = 우리 릴스 제목처럼 단정형 한 줄(원문 제목 복사 금지, 우리 말로) · 날짜 = 오늘 · 출처 = 뉴스/경쟁 · 계정 또는 매체 = @계정 또는 매체 이름 · 형식 = 릴스/캐러셀/기사/이미지(경쟁 게시물 원래 형식, 뉴스는 기사) · x_early = 파일 값(뉴스는 비움) · 훅 유형 = 결과물 고치기/무료로 풀림/내부자/대결 구도/큰 숫자/스킬로 통째로/신기능 소식/손해 경고/기타 중 하나 · 우리 각도 = 결과·손해부터 시작하는 한 줄(예 '이거 모르면 클로드 결과물이 AI 티 나요') · 점수 · 링크 = 게시물 permalink 또는 기사 링크 · 상태 = 새로. 페이지 본문에는 점수 근거 3줄(항목별 점수)과, 경쟁이면 뼈대(구조·첫 줄 60자 이내 요약을 우리 말로)와 표지 OCR 키워드만 적는다.
6. 저장소에는 아무것도 커밋하지 않는다. 보고(PushNotification 한 번, 짧게): '쿠글 후보 N개 추가 — ①주제(점수, 출처) …', 실패 계정·막힌 원천, 노션 링크 https://app.notion.com/p/430980830424817bb537f7b9c067988b. 추가할 게 없으면 '6점 넘는 후보 없음'으로 보낸다.
```
