# GitHub에 올리기 (처음 한 번만)

아래 명령은 **터미널**에서 프로젝트 폴더로 이동한 뒤 실행합니다.

```bash
cd /Users/jowonheung/Desktop/votewell
```

## 1. GitHub 저장소 주소 확인

GitHub에서 만든 저장소 페이지 → 초록색 **Code** 버튼 → HTTPS 주소 복사

예시:

```
https://github.com/koreahyrax/mayormaker.git
```

## 2. GitHub에 연결하고 올리기

```bash
git remote add origin https://github.com/koreahyrax/mayormaker.git
git push -u origin main
```

- 로그인 창이 뜨면 GitHub 계정으로 로그인
- 비밀번호 대신 **Personal Access Token** 을 쓰라고 나올 수 있습니다  
  → GitHub → Settings → Developer settings → Personal access tokens

## 3. GitHub Pages 켜기

1. GitHub 저장소 페이지
2. **Settings** → 왼쪽 **Pages**
3. **Build and deployment** → Source: **Deploy from a branch**
4. Branch: **main**, Folder: **/ (root)**
5. **Save**

## 4. 사이트 주소

몇 분 후 아래 형식으로 접속됩니다.

```
https://koreahyrax.github.io/mayormaker/
```

(저장소 이름이 `votewell` 이 아니면 그 이름으로 바뀝니다.)

## 이미 `remote` 가 있다고 나올 때

```bash
git remote set-url origin https://github.com/koreahyrax/mayormaker.git
git push -u origin main
```

## 브랜치 (업데이트 작업용)

| 브랜치 | 용도 |
|--------|------|
| `main` | **공개 사이트** (GitHub Pages). 안정 버전만 |
| `develop` | 큰 수정·실험 작업 |

일상적인 수정은 **`develop`에서** 하고, 배포할 때만 `main`에 반영합니다.

```bash
# develop에서 작업 중 (기본)
git checkout develop
git add .
git commit -m "수정 내용"
git push

# 배포: GitHub에서 develop → main Pull Request 머지
# 또는 터미널:
git checkout main
git pull
git merge develop
git push origin main
```

첫 공개 버전 태그: `v1.0.0` (롤백용 북마크)

## 코드 수정 후 다시 올리기 (`main`에 직접 올릴 때)

```bash
cd /Users/jowonheung/Desktop/votewell
git add .
git commit -m "수정 내용 설명"
git push
```
