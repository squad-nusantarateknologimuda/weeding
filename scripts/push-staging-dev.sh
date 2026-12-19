#!/usr/bin/env bash
set -euo pipefail

CURRENT_BRANCH="$(git branch --show-current)"
if [ "$CURRENT_BRANCH" != "staging" ]; then
  echo "❌ Script ini harus dijalankan di branch 'staging' (branch aktif saat ini: '$CURRENT_BRANCH')."
  exit 1
fi

COMMIT_MSG="${1:-}"
if [ -n "$(git status --porcelain)" ]; then
  if [ -z "$COMMIT_MSG" ]; then
    read -r -p "Masukkan pesan commit: " COMMIT_MSG
  fi
  if [ -z "$COMMIT_MSG" ]; then
    echo "❌ Pesan commit tidak boleh kosong."
    exit 1
  fi
fi

echo "🔍 Mengecek TypeScript (tsc --noEmit)..."
npx tsc --noEmit

echo "📡 Mengambil update terbaru dari origin..."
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

if [ -n "$(git status --porcelain)" ]; then
  echo "📝 Staging & commit perubahan di branch 'staging'..."
  git add -A
  git commit -m "$COMMIT_MSG"
else
  echo "ℹ️ Tidak ada perubahan baru untuk di-commit; melanjutkan sinkronisasi & push."
fi

echo "🔄 Sinkronisasi branch lokal 'dev' ke posisi 'staging' (tanpa pindah branch)..."
git branch -f dev staging

echo "🚀 Push ke origin/dev..."
git push origin staging:dev

echo "🚀 Push ke origin/staging..."
git push origin staging

echo "✅ Selesai! Tetap di branch '$CURRENT_BRANCH'. Commit $(git rev-parse --short HEAD) sudah ter-push ke dev dan staging."
