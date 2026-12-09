set -eu
cat chunk*.txt | tr -d ' \n\r\t' > /tmp/all.b64
base64 -d /tmp/all.b64 > /tmp/z.zip
SZ=$(stat -c%s /tmp/z.zip)
echo "size=$SZ"
test "$SZ" = "3422699"
H=$(sha256sum /tmp/z.zip | cut -d' ' -f1)
echo "sha=$H"
test "$H" = "c53eff22a948de4317d9020ae09a0c6a2c947e9b7c56caa1903c6c1a824223dd"
cp /tmp/z.zip plugin/MO-Plugin-0.2.58.zip
git rm -q --ignore-unmatch plugin/MO-Plugin-0.2.57.zip
python3 - <<'PY2'
import json, io
d = {
"version": "0.2.58",
"notes": "نسخة 0.2.58: إصلاح المسافة الكبيرة اللي كانت بتدفع المحتوى لتحت في البانل — المحتوى بقى يبدأ من أول فوق. وكمان إصلاح ملف جوه البلجن كان بيوقف على الفوتوشوب القديم (2020/2018). التصدير بأكثر من مقاس زي ما هو.",
"zip": "https://mo-madii7.github.io/portfolio/plugin/MO-Plugin-0.2.58.zip",
"setup": "https://mo-madii7.github.io/portfolio/plugin/MO-Install.vbs",
"size": 3422699,
"sha256": "c53eff22a948de4317d9020ae09a0c6a2c947e9b7c56caa1903c6c1a824223dd",
"updated": "2026-12-09"
}
io.open('plugin/version.json', 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
PY2
rm -f chunk*.txt
git rm -q --ignore-unmatch .github/workflows/mo-pub58.yml pub58.sh
git config user.name mo-pub
git config user.email actions@users.noreply.github.com
git add -A
git commit -m "publish MO Plugin 0.2.58"
git push
