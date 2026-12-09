# 페이데이랩(@payday.lab) 경쟁 레이더 — 수집은 이 저장소 Actions, 점수·노션은 Claude 예약 작업

2026-12-08 사용자 지시. 페이데이랩 운영 저장소(elwt-ops)는 건드리지 않고, 수집만 이 저장소(junglejuggle-ops)의 IG 토큰으로 한다.

## 수집
- `.github/workflows/radar.yml` 04:53 KST → `python scripts/radar.py payday` → `data/radar/payday/<KST 날짜-시각>.json`.
- 계정 11곳: ekke.now, newneek.official, byte._.bites, careet.official, eyesmag, longblack.co, 3protv.official(기존 7곳) + oneline.money, moneygraphyworld, economy.notes, ianpark.vc(2026-12-08 추가). 비즈니스·크리에이터 계정이 아니면 business_discovery가 거부하므로 `skipped[계정].reason = not_found_or_not_business`로 남고 건너뛴다(첫 실행 결과로 확인).
- 형식·x_early·hot(≥3배)·표지 OCR·캡션 뼈대 저장 방식은 쿠글과 같다(ai/radar/README.md). 기존 05:23 bench_daily(collect.yml)는 그대로 돈다.

## 노션
- 페이데이랩 후보함: https://app.notion.com/p/430980830424810d878fe0c00dbf84d9 (data source `collection://43098083-0424-81e8-8aca-000bdfa32a2e`, 비공개)

## 예약 작업 프롬프트 (사용자 검토 후 생성 — 아직 만들지 않음)
권장: '페이데이랩 경쟁 레이더 점수화' `CRON_TZ=Asia/Seoul 20 6 * * *` (이 컴퓨터 필요 없음)

```
페이데이랩(@payday.lab, 경제 스레드·인스타 계정) 경쟁 레이더 점수화. 한국어로 일하고 보고한다. 사용자에게 할 일을 넘기지 않는다.

1. 저장소 eatworklovetrade/junglejuggle-ops를 clone한다(세션에 없으면 add_repo로 붙인 뒤 clone). 페이데이랩 저장소(elwt-ops)는 읽기만 필요하면 읽고 수정·커밋하지 않는다. 남의 캡션 원문·이미지는 저장·복사하지 않는다(뼈대·OCR·수치만).
2. data/radar/payday/ 의 가장 최근 파일(지금 기준 3시간 안)을 읽는다. 없으면 노션에 아무것도 넣지 않고 '수집 파일 없음(마지막 파일 <이름>)'만 보고하고 끝낸다. skipped 계정(특히 not_found_or_not_business)은 보고에 한 줄로 적는다.
3. 후보: posts 중 x_early 상위와 hot=true 우선. 같은 이슈(같은 기업·정책·숫자)를 여러 계정이 다뤘으면 하나로 묶고 '여러 계정이 다룸'으로 표시한다. 이슈의 사실(숫자·발표 주체)은 WebSearch로 찾은 기사·공식 발표를 WebFetch로 열어 확인한다.
4. 점수(0~10, 소수 첫째 자리):
   - 감정 자극 0~3: 공감(월급·연봉·생활비·직장인 처지) / 분노(가격 인상·불공정·세금·특혜) / 궁금(몰랐던 돈 구조·'왜?') 중 하나가 강하게 걸리면 3, 약하면 1~2.
   - '내 위치 확인' 형식 가산 0~2: 티어표·순위·연봉/자산 구간표·'상위 몇 %'·체크리스트처럼 읽는 사람이 자기 위치를 대 보게 만드는 형식으로 만들 수 있으면 2, 일부면 1.
   - 반응 신호 0~2: x_early ≥ 5 → 2, 3~5 → 1.5, 2~3 → 1(low_confidence면 0.5 감점), 2개 계정 이상이 24시간 안에 다룸 +0.5(최대 2).
   - 사실 확인 가능성 0~2: 두 출처로 숫자 확인 2, 하나 1, 확인 불가 0.
   - 시의성 0~1: 오늘·내일 안에 써야 의미 있는 이슈 1.
   - 투자 권유로만 풀 수 있는 소재(종목 매수·매도)는 0점 처리하고 넣지 않는다.
5. 노션 '페이데이랩 후보함'(data source collection://43098083-0424-81e8-8aca-000bdfa32a2e)을 fetch해 최근 7일 행의 링크·주제를 확인하고 같은 링크·같은 이슈는 넣지 않는다(중복 제외). 점수 상위 5~8개(6점 미만은 넣지 않음)를 행으로 추가한다:
   주제 = 우리 말로 쓴 한 줄(원문 복사 금지) · 날짜 = 오늘 · 출처 = 경쟁(직접 찾은 기사로만 만든 후보는 뉴스) · 계정 또는 매체 = @계정 · 형식 = 원래 게시물 형식(릴스/캐러셀/이미지, 기사면 기사) · x_early = 파일 값 · 훅 유형 = 공감/분노/궁금/내 위치 확인/큰 숫자/손해 경고/기타 중 하나 · 우리 각도 = 스레드 첫 줄처럼 쓰는 한 줄(예 '연봉 4천이면 상위 몇 %일까? 티어표로 봄') · 점수 · 링크 = 게시물 permalink 또는 기사 링크 · 상태 = 새로. 페이지 본문에는 점수 근거(항목별)와 확인한 숫자·출처 링크, 경쟁 게시물 뼈대 요약(우리 말로)만 적는다.
6. 저장소에는 아무것도 커밋하지 않는다. 보고(PushNotification 한 번, 짧게): '페이데이랩 후보 N개 추가 — ①주제(점수, 계정) …', 건너뛴 계정, 노션 링크 https://app.notion.com/p/430980830424810d878fe0c00dbf84d9. 추가할 게 없으면 '6점 넘는 후보 없음'.
```
