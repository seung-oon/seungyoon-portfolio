# seungyoon-portfolio

김승윤의 포트폴리오 사이트. 빌드 단계 없는 정적 사이트(HTML 두 장)로, Vercel에 그대로 배포한다.

방향은 연구·ML 중심이다. 첫 화면에 SafeDrug 재현 수치와 군집 간 격차를 두고, 연구 → 실험 기록 → 대회 → 엔지니어링 → 활동 이력 순서로 읽힌다.
색과 모양은 Wayvi 디자인 시스템을 따른다. 바탕 `#FAFAFA`, 글자 `#1A1A1A`, 카드는 흰 면에 `#EBEBEB` 테두리, 버튼과 칩은 pill이다. 라임(`#C6FF00`, `#D3FF4D`)은 강조 한 곳씩에만 쓴다. 서체는 Pretendard 한 가족이고 자간은 -2.5%다.

## 구조

| 경로 | 내용 |
| --- | --- |
| `index.html` | 홈. 그림 1(군집별 점 그림)의 위치는 각 점의 `--m`, `--lo`, `--hi` 값으로 정한다(축 0.42~0.58) |
| `research.html` | 의약품 추천 모델 재현성 연구 상세(7개 트랙) |
| `images/projects/` | 프로젝트 그림. 홈은 `runify-course`, `safewalk-radius`를 쓴다 |
| `og.png`, `favicon.svg` | 링크 공유 미리보기 이미지와 파비콘 |
| `styles/site.css` | 두 페이지가 같이 쓰는 스타일 |
| `scripts/site.js` | 그림 1의 점에 마우스를 올렸을 때 값을 보여 주는 스크립트. 없어도 내용은 다 보인다 |
| `tools/figures/` | 이전 디자인의 그래프 생성 스크립트 |

## 내용 고치기

- 수치는 근거 문서와 대조한 값만 쓰고, 어떤 기준의 값인지(Validation, dev, 시드 수) 옆에 적는다.
- 홈의 수치를 바꾸면 GitHub 프로필 README(`seung-oon/seung-oon`)도 같이 고친다.
- HI-DR 트랙은 재현 결과만 싣는다.
- 첫 화면 자기소개만 문장으로 쓰고, 설명은 명사형으로 끝낸다("~하는 서버", "~ 확인").

## 로컬 실행과 배포

```bash
python -m http.server 8000
```

`main`에 올리면 Vercel이 배포한다.
