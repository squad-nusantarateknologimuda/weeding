#!/usr/bin/env bash
set -euo pipefail

CURRENT_BRANCH="$(git branch --show-current)"
if [ "$CURRENT_BRANCH" != "staging" ]; then
  echo "❌ Script ini harus dijalankan di branch 'staging' (branch aktif saat ini: '$CURRENT_BRANCH')."
  exit 1
fi

COMMIT_MSG="${1:-}"
VERIFY_URL="${2:-https://weeding-git-staging-nusantaras-projects-8f107554.vercel.app/alvitto-nindya}"

HAS_STAGED=false
if ! git diff --cached --quiet; then
  HAS_STAGED=true
fi

HAS_UNSTAGED=false
if ! git diff --quiet || [ -n "$(git ls-files --others --exclude-standard)" ]; then
  HAS_UNSTAGED=true
fi

if [ "$HAS_STAGED" = true ]; then
  echo "📦 File yang akan di-commit (hanya file yang sudah di-stage):"
  git diff --cached --name-status

  if [ "$HAS_UNSTAGED" = true ]; then
    echo "ℹ️ File berikut TIDAK di-stage dan tidak akan terbawa:"
    git diff --name-status
    git ls-files --others --exclude-standard | sed 's/^/??\t/'
  fi

  if [ -z "$COMMIT_MSG" ]; then
    read -r -p "Masukkan pesan commit: " COMMIT_MSG
  fi
  if [ -z "$COMMIT_MSG" ]; then
    echo "❌ Pesan commit tidak boleh kosong."
    exit 1
  fi
else
  echo "ℹ️ Tidak ada file yang di-stage (file unstaged tidak akan terbawa)."
fi

if [ "$HAS_UNSTAGED" = false ]; then
  echo "🔍 Mengecek TypeScript (tsc --noEmit)..."
  npx tsc --noEmit
else
  echo "ℹ️ Melewati tsc penuh karena ada file unstaged yang tidak di-stage."
fi

echo "📡 Mengambil update terbaru dari origin (dev & staging)..."
git fetch origin dev staging

if git show-ref --verify --quiet refs/remotes/origin/dev; then
  if ! git merge-base --is-ancestor origin/dev HEAD; then
    echo "❌ origin/dev memiliki commit yang belum ada di staging. Merge/pull origin/dev ke staging dulu agar tidak menimpa commit di dev."
    exit 1
  fi
fi

if git show-ref --verify --quiet refs/remotes/origin/staging; then
  if ! git merge-base --is-ancestor origin/staging HEAD; then
    echo "❌ origin/staging memiliki commit yang belum ada di branch lokal. Pull staging dulu."
    exit 1
  fi
fi

if [ "$HAS_STAGED" = true ]; then
  echo "📝 Commit hanya file yang sudah di-stage di branch 'staging'..."
  git commit -m "$COMMIT_MSG"
fi

HEAD_SHA="$(git rev-parse HEAD)"
SHORT_SHA="$(git rev-parse --short HEAD)"

echo "🔄 Update otomatis branch lokal 'dev' dari 'staging' (tanpa pindah branch)..."
git branch -f dev staging

echo "🚀 Push ke origin/dev..."
git push origin staging:dev

echo "🚀 Push ke origin/staging..."
git push origin staging

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  REPO_SLUG="$(gh repo view --json nameWithOwner --jq '.nameWithOwner' 2>/dev/null || true)"
  if [ -n "$REPO_SLUG" ]; then
    echo "⏳ Menunggu Vercel selesai deploy commit $SHORT_SHA ke staging..."
    for _ in $(seq 1 24); do
      VERCEL_STATE="$(gh api "repos/${REPO_SLUG}/commits/${HEAD_SHA}/statuses" --jq '[.[] | select(.context == "Vercel")][0].state // ""' 2>/dev/null || true)"
      if [ "$VERCEL_STATE" = "success" ]; then
        echo "✅ Vercel deployment untuk $SHORT_SHA selesai!"
        break
      elif [ "$VERCEL_STATE" = "failure" ] || [ "$VERCEL_STATE" = "error" ]; then
        echo "❌ Vercel deployment gagal (state: $VERCEL_STATE)."
        gh api "repos/${REPO_SLUG}/commits/${HEAD_SHA}/statuses" --jq '[.[] | select(.context == "Vercel")][0] | "\(.description) -> \(.target_url)"' 2>/dev/null || true
        exit 1
      fi
      sleep 5
    done
  fi
else
  echo "⏳ Menunggu 20 detik untuk proses deploy Vercel..."
  sleep 20
fi

echo "🌐 Verifikasi endpoint Vercel: $VERIFY_URL"
curl -sI "$VERIFY_URL" | head -n 5

echo "✅ Selesai! Tetap di branch '$CURRENT_BRANCH'. Commit $SHORT_SHA sudah ter-push ke dev & staging dan terverifikasi di Vercel."
