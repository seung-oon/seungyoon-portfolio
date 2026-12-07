# seungyoon-portfolio

김승윤의 포트폴리오 사이트. 빌드 단계 없는 정적 사이트(HTML 두 장)로, Vercel에 그대로 배포한다.

방향은 연구·ML 중심이다. 홈은 화면 단위로 나뉜다. 인사말 화면, 작업 목록(연구, 수상, 프로젝트 8개), 프로젝트별 상세, 소개(이력과 기술), 연락 순서다.

홈의 구성은 [itssharl.ee](https://itssharl.ee/)를 참고했고 색과 도형은 따로 정했다. 바탕 `#1F2428`, 글자 `#EEF1EE`, 강조 민트 `#9FE0C5`. 라이트 테마는 바탕 `#F1F3EF`, 글자 `#3F5A52`. 구분은 2px 선, 큰 패널 모서리는 48px. 영문 제목은 Unbounded, 본문은 Sora, 한글은 Pretendard. 프로젝트마다 패널 색이 하나씩 있다.

`research.html`은 이전 디자인(Wayvi 디자인 시스템: 바탕 `#FAFAFA`, 라임 강조, Pretendard) 그대로다.

## 구조

| 경로 | 내용 |
| --- | --- |
| `index.html` | 홈. 스타일과 스크립트가 파일 안에 들어 있다. 화면은 주소의 `#home`, `#work`, `#about`, `#contact`, `#work-<id>`로 바뀐다. 프로젝트 글과 수치, 패널 색은 스크립트의 `W` 배열에 있다 |
| `research.html` | 의약품 추천 모델 재현성 연구 상세(7개 트랙) |
| `images/projects/` | 프로젝트 그림. 홈은 Runify, Safe-walk 상세 화면에서 `runify-course`, `safewalk-radius`를 쓴다 |
| `og.png`, `favicon.svg` | 링크 공유 미리보기 이미지와 파비콘 |
| `styles/site.css` | `research.html`이 쓰는 스타일 |
| `scripts/site.js` | 이전 홈의 점 그림용 스크립트. 지금 홈은 쓰지 않는다 |
| `tools/figures/` | 이전 디자인의 그래프 생성 스크립트 |

## 내용 고치기

- 수치는 근거 문서와 대조한 값만 쓰고, 어떤 기준의 값인지(Validation, dev, 시드 수) 옆에 적는다.
- 홈의 수치를 바꾸면 GitHub 프로필 README(`seung-oon/seung-oon`)도 같이 고친다.
- HI-DR 트랙은 재현 결과만 싣는다.
- 소개 화면의 자기소개만 문장으로 쓰고, 설명은 명사형으로 끝낸다("~하는 서버", "~ 확인").
- 프로젝트를 더하거나 고칠 때는 `index.html`의 `W` 배열 한 항목만 고치면 목록과 상세 화면에 같이 반영된다.

## 로컬 실행과 배포

```bash
python -m http.server 8000
```

`main`에 올리면 Vercel이 배포한다.
