set -eu
cat chunk*.txt | tr -d ' \n\r\t' > /tmp/all.b64
base64 -d /tmp/all.b64 > /tmp/z.zip
SZ=$(stat -c%s /tmp/z.zip)
echo "size=$SZ"
test "$SZ" = "3910598"
H=$(sha256sum /tmp/z.zip | cut -d' ' -f1)
echo "sha=$H"
test "$H" = "b51444ec25e33147b992900f67dad47b8b2d0076c1c376d4c060e8a186ce9c86"
cp /tmp/z.zip plugin/MO-Plugin-0.2.56.zip
git rm -q --ignore-unmatch plugin/MO-Plugin-0.2.55.zip
python3 - <<'PY'
import json, io
d = {
"version": "0.2.56",
"notes": "نسخة 0.2.56: إصلاح تحميل ملفات التأثيرات جوه فوتوشوب — تأثيرات النص وتأثيرات الصور بقت تتحمّل وتشتغل، ورسالة أي خطأ بقت تقول اسم الملف ورقم السطر، ولو مفيش مستند مفتوح البانل بيقول «افتح مستند الأول».",
"zip": "https://mo-madii7.github.io/portfolio/plugin/MO-Plugin-0.2.56.zip",
"setup": "https://mo-madii7.github.io/portfolio/plugin/MO-Install.vbs",
"size": 3910598,
"sha256": "b51444ec25e33147b992900f67dad47b8b2d0076c1c376d4c060e8a186ce9c86",
"updated": "2026-12-09"
}
io.open('plugin/version.json', 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
PY
rm -f chunk*.txt
git rm -r -q --ignore-unmatch .github/workflows/.github
git rm -q --ignore-unmatch .github/workflows/mo-pub56.yml pub56.sh
git config user.name mo-pub
git config user.email actions@users.noreply.github.com
git add -A
git commit -m "publish MO Plugin 0.2.56"
git push
