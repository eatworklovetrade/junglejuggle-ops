# 12/14 사진 폴더 정리 · v2-duo (쿠글·냥 실사, 2026-12-14 15:12 사용자 지시)
- 유형 1(실사). 냥 = 뚱뚱한 크림·살구 아기 고양이(파란 나비넥타이), 쿠글 = 공 모양 햄스터(노란 목도리).
- 기준 그림 2장(러다이트 이미지: 냥 asset 3c46e932-…, 쿠글 547b6869-…)을 세션에 role=identity로 붙이고 컷마다 reference_ids로 지정 → 컷 사이 모습이 유지됨.
- 입모양: 러다이트 영상이 대사를 직접 말하게 함(프롬프트에 한국어 대사 + 목소리 묘사, audio_policy 생략). 무음 영상에 목소리를 따로 얹지 않는다.
- Voice Studio 낭독은 계정 무료 3회가 끝나 못 씀(결제 안 함).
- 세션 9be3d80e-c6ae-4c71-b48b-9e87be2da83a, 8컷(5~7초, 9:16, native_high, upscale=false).
- 조립: shots.json(컷별 말 구간 sa/sb는 스펙트로그램으로 확인) → build3.py plan/video/mix, 오버레이 overlay2.html + render2.js.
- 배경음: 러다이트 Music Studio 연주곡 'Coogle and Nyang 2'(토이 피아노·오르골·삑삑이 장난감 소리·카주, 120BPM, 16:46 사용자 요청으로 교체), -26 LUFS 덕킹, 최종 -14 LUFS.
- 확인 못 한 것: 소리(대사 발음·목소리 톤)는 귀로 확인하지 못함. 스펙트로그램으로 말소리 구간만 확인.

## v2 목소리 수정(2026-12-14 15:56 사용자 지적: 쿠글 목소리가 컷마다 다름, 냥 목소리가 너무 남성적 → 짱구 느낌)
- 쿠글: 첫 컷(S1) 대사 음성을 잘라 voice_timbre로 올리고(vref/coogle_voice.wav), 쿠글 컷 S3·S4·S6을 그 목소리로 다시 뽑음(C3·C4·C6). 음높이 중앙값 S1 533Hz → 새 컷 516Hz(이전 254~372Hz).
- 냥: '장난스러운 다섯 살 꼬마, 살짝 쉰 코맹맹이, 느릿한 놀리는 말투, 어른 남자 아님'으로 N2를 먼저 뽑고(131Hz → 302Hz), 그 음성을 voice_timbre(vref/nyang_voice.wav)로 올려 N5·N7·N8을 같은 목소리로 맞춤(286~302Hz).
- 업로드는 Chrome에서 mcp.ludyte.com 페이지를 열고 raw.githubusercontent 파일을 받아 upload_url로 PUT(샌드박스는 그 호스트가 막혀 있음).

## 다음 릴스에서 재사용할 러다이트 자산
- 쿠글 기준 그림 asset 547b6869-e9fd-4078-970b-33d187e881a6, 냥 기준 그림 asset 3c46e932-1d67-4b87-b317-0f16c6b7e6de (새 세션에 attach_session_asset role=identity)
- 목소리 기준: 쿠글 asset 10f57175-bcfc-4cdc-a3f3-01d7293d54a6, 냥 asset a2097216-b863-4d9d-883a-4eaab2fd9538 (role=voice_timbre로 붙이고 프롬프트에 'use EXACTLY the same voice as the attached voice reference audio'). 새 세션에 안 붙으면 vref/*.wav를 create_session_upload로 다시 올린다(Chrome에서 mcp.ludyte.com 페이지 → raw.githubusercontent에서 받아 PUT).
- 샷 요청: duration 5~7, 9:16, native_high, upscale=false, audio_policy 생략(대사 소리 필요), 한국어 대사를 따옴표로 넣고 'mouth in sync', 'Only X speaks'.
- 배경음 src/bgm_animals2.m4a(Coogle and Nyang 2).
