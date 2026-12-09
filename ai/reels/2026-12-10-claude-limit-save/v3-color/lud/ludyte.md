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

## 추가 기록 (2026-12-10 01:50~04:20)
- **업스케일 한도**: 1080p 하루 10회가 02시쯤 소진(09:00 KST 리셋) → 사용자 지시로 2k(1440x2560, 하루 10회 별도)로 진행. 샷당 2k 6~7분, 업스케일 없이(native_high 756x1344) 2분. 한 릴스 9샷 + 다시 뽑기까지 하면 한 종류 한도(10회)를 넘으므로 1080p와 2k를 나눠 쓰고, 그래도 모자라면 upscale=false로 만들어 ffmpeg lanczos로 키운다(평면 만화라 차이가 작음).
- **대기열**: 개인 대기열은 4개쯤에서 queue_full → 앞 작업이 끝난 뒤 같은 요청을 다시 보냄.
- **다시 뽑기는 새 그림**: 2k로 다시 요청하면 같은 프롬프트라도 다른 장면이 나온다. C1 첫 2k는 긴 머리로, D1 첫 2k는 벽 포스터에 깨진 글자가 나와 버림 → 프롬프트에 'completely bare pastel teal wall (no posters, no frames, no notes)'와 'SHORT chin-length bob (never long)'를 넣어 다시 뽑아 해결. 앞으로는 처음부터 이 두 문구를 넣는다.
- **최종 사용 컷**: A1·A2(1080p) · B1k·B2k·C1k2·C2k·D1k2·D2k·E2k(2k). 안 쓴 컷(B1, B2n, C1n, C1k, C2n, D1n, D1k, D2n)은 참고용으로 둠.
- **합성(segs.json)**: z(확대)+dx/dy(자르는 위치), down(위에 벽색 띠를 붙여 인물을 아래로 내림 — 제목에 얼굴이 가리지 않게), blur(CTA 배경). 팁 제목은 한 줄 106px, 훅 제목만 두 줄.
- **GitHub 올리기**: 한 번에 2파일(약 25MB)까지는 됨. 7파일 31MB는 실패. 커밋 누른 뒤 'Processing your files…'가 1~2분 걸림. 받기 전에 로컬 변경을 먼저 커밋해야 pull이 됨.
