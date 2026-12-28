# Dae Han Kim — Research Portfolio

정적 HTML/CSS/JS로 만든 개인 연구 포트폴리오 사이트입니다. 빌드 과정 없이 그대로 GitHub Pages에 올릴 수 있습니다.

공개 주소는 [fabiocannavaro.github.io](https://fabiocannavaro.github.io/)입니다. 현재 저장소는 `main` 브랜치에 반영하면 GitHub Pages가 자동으로 배포합니다.

## 구조

```
portfolio-site/
├── index.html                 메인 페이지 (전체 콘텐츠)
├── style.css                  스타일 (색상/폰트는 :root 변수로 관리)
├── script.js                  그림 확대 및 현재 섹션 표시
├── assets/
│   └── img/
│       ├── profile.jpg
│       ├── fig-sensing-1.jpg / fig-sensing-2.jpg
│       ├── fig-wearable.jpg
│       └── fig-semicon-1.jpg / fig-semicon-2.jpg
└── README.md
```

## 로컬에서 미리보기

```bash
cd portfolio-site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

## GitHub Pages로 배포하기

### 방법 A — 개인 프로필 사이트로 배포 (추천)

`https://<GitHub아이디>.github.io` 주소로 바로 쓰고 싶다면:

```bash
cd portfolio-site
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<GitHub아이디>/<GitHub아이디>.github.io.git
git push -u origin main
```

저장소 이름이 정확히 `<GitHub아이디>.github.io`이면, 별도 설정 없이 몇 분 안에
`https://<GitHub아이디>.github.io`에서 바로 접속됩니다.

### 방법 B — 프로젝트 저장소로 배포

아무 이름의 저장소(예: `portfolio`)를 만들고 푸시한 뒤:

1. GitHub 저장소 → **Settings → Pages**
2. **Source**를 `Deploy from a branch`로 설정
3. Branch를 `main`, 폴더를 `/ (root)`로 선택 후 저장

몇 분 후 `https://<GitHub아이디>.github.io/<저장소이름>/`에서 접속할 수 있습니다.

## 커스터마이징 팁

- **색상**: `style.css` 최상단 `:root { ... }`의 `--ink`, `--jade` 값만 바꾸면 전체 톤이 바뀝니다.
- **연구와 논문 추가**: 프로젝트는 `article.project`, 논문은 `article.paper`를 복사하고 프로젝트의 `id`를 고유하게 지정합니다.
- **사진 교체**: `assets/img/profile.jpg`를 같은 파일명으로 덮어쓰면 됩니다.
