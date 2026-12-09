# 12/10 컬러 만화 상황극 — 러다이트 기록 (2026-12-10 01:00~ 대화)
- 세션 579c233e-9330-4f50-b944-610e40d7d507 (Task https://ludyte.com/tasks/34ef8ce7-7222-5dc0-8ffa-c1cdda8fe4d7)
- 요청 설정(샷마다 1개): composer_mode direct · requested_medium video · aspect_ratio 9:16 · duration_seconds 5 · audio_policy no_audio · resolution_profile native_high · upscale true · upscale_target 1080p. 결과 1080x1920, 24fps, 샷당 약 5분(한 번에 1개씩 처리됨).
- **스타일 문구가 약하면 실사·3D로 나온다**(첫 시도 A1 실사 인물, A2 3D 괴물). 아래 문구를 프롬프트 맨 앞에 그대로 넣으면 2D 웹툰풍으로 나옴:
  `EXACT ART STYLE: 2D hand-drawn cartoon animation in Korean gag-webtoon style. Flat, bright, saturated candy colors, thick black ink outlines around every shape, simple two-tone cel shading, big expressive cartoon eyes, exaggerated comedic expressions, simplified cartoon faces and hands. This is a drawn cartoon: NOT photorealistic, NOT live action, NOT a 3D render, no realistic skin texture. Vertical shot, bright colorful cartoon office with a pastel teal wall. Main character: <주인공 묘사 — 모든 샷에 똑같이>. SCENE: <장면>. Fast, energetic, exaggerated cartoon motion from the very first frame. Keep the top third of the frame simple (plain pastel wall). ABSOLUTELY NO text, no letters, no numbers, no logos, no watermarks, no subtitles anywhere; papers and screens are blank.`
- 이미지 생성(generate_image)은 이번에도 대기열(RECEIVED)에서 멈춤 → 텍스트만으로 영상 생성. 이미지 크기는 16의 배수여야 함(1080 불가, 1088).
- send_message의 expected_revision은 결과가 도착할 때마다 올라감 → revision_conflict가 나면 error.current_revision과 새 idempotency_key로 다시 보냄.
- 샷 프롬프트 전문: 이 폴더의 A1.txt A2.txt B2.txt C1.txt C2.txt D1.txt D2.txt E.txt (B1은 종이비행기를 하나씩 던지는 장면, run 53b5e405 → child c144e938).
- 샷 배치: A1 0~2.45(비명) · A2 2.45~6.25(게이지 먹는 괴물) · B1 6.25~9.16 · B2 9.16~13.1(묶어서 한 번에) · C1 13.1~16.64(서류 탑) · C2 16.64~19.97(서랍 상자) · D1 19.97~22.9(두루마리) · D2 22.9~27.05(가위로 자르고 새 화면) · E 27.05~29.26(엄지척) + 29.26~34.2 흐리게 깔고 CTA.
- 받기: Chrome XFER → https://github.com/eatworklovetrade/junglejuggle-ops/upload/main/xfer/<폴더>
