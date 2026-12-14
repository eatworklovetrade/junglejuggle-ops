# 12/14 사진 폴더 정리 · v2-duo (쿠글·냥 실사, 2026-12-14 15:12 사용자 지시)
- 유형 1(실사). 냥 = 뚱뚱한 크림·살구 아기 고양이(파란 나비넥타이), 쿠글 = 공 모양 햄스터(노란 목도리).
- 기준 그림 2장(러다이트 이미지: 냥 asset 3c46e932-…, 쿠글 547b6869-…)을 세션에 role=identity로 붙이고 컷마다 reference_ids로 지정 → 컷 사이 모습이 유지됨.
- 입모양: 러다이트 영상이 대사를 직접 말하게 함(프롬프트에 한국어 대사 + 목소리 묘사, audio_policy 생략). 무음 영상에 목소리를 따로 얹지 않는다.
- Voice Studio 낭독은 계정 무료 3회가 끝나 못 씀(결제 안 함).
- 세션 9be3d80e-c6ae-4c71-b48b-9e87be2da83a, 8컷(5~7초, 9:16, native_high, upscale=false).
- 조립: shots.json(컷별 말 구간 sa/sb는 스펙트로그램으로 확인) → build3.py plan/video/mix, 오버레이 overlay2.html + render2.js.
- 배경음: 러다이트 Music Studio 연주곡 'Coogle and Nyang'(피치카토·우쿨렐레·마림바), -26 LUFS 덕킹, 최종 -14 LUFS.
- 확인 못 한 것: 소리(대사 발음·목소리 톤)는 귀로 확인하지 못함. 스펙트로그램으로 말소리 구간만 확인.
