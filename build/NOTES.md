# B2 segment: how to continue

Source of the word bank: CEFR-J vocabulary profile 1.5 (cefrj-vocabulary-profile-1.5.csv,
github.com/openlanguageprofiles/olp-en-cefrj). A1 1164 / A2 1411 / B1 2446 / B2 2778 rows
(+ Octanove C1 1111 / C2 1025) = 9,935, the same bank the PDF and lessons 1-87 came from.

Plan: B2 = 2,778 words, 75 per lesson, lessons 88-124, same shape as B1
(s0 Arabic map + 3 group steps + 8-question quiz), same gen.js makeLesson format.

## Working copy
Sparse clone without audio (audio is 513 MB):
  git clone --filter=blob:none --no-checkout https://github.com/osamaalrayes2020-ctrl/english-curriculum.git ec
  cd ec && git sparse-checkout init --no-cone && printf '/*\n!/audio/\n' > .git/info/sparse-checkout && git checkout main
Push with the saved GitHub token (workspace box, mode 0600):
  TOK="$(cat /home/sandbox/.vault/github-token-2ddc96/password)"
  git push "https://x-access-token:${TOK}@github.com/osamaalrayes2020-ctrl/english-curriculum.git" HEAD:main

## Per lesson
1. Write build/content/lNN.json (id, sec, title, en, groups[title,desc,words[[en,ar,ex]]], pick[[q,correct,wrong,wrong]]).
2. python3 build/mklesson.py build/content/lNN.json  -> lessonNN.js + build/clipsNN.json
3. Send the batch's clips (one .txt per clip, name = "file") to main as one zip; main returns Leda mp3s (48kbps mono).
4. Extract mp3s to audio/, then:
   python3 build/integrate.py register 88 89 90
   python3 build/integrate.py sw cur-vNN   (bumps the precache list, keeps existing entries)
   commit + push, then check the live page.
