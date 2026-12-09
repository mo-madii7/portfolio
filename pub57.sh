set -eu
cat chunk*.txt | tr -d ' \n\r\t' > /tmp/all.b64
base64 -d /tmp/all.b64 > /tmp/z.zip
SZ=$(stat -c%s /tmp/z.zip)
echo "size=$SZ"
test "$SZ" = "3422662"
H=$(sha256sum /tmp/z.zip | cut -d' ' -f1)
echo "sha=$H"
test "$H" = "06f626afcbcea6823023884bd3684cbeb3fae33e7c71d07cd38838746ffcd494"
cp /tmp/z.zip plugin/MO-Plugin-0.2.57.zip
git rm -q --ignore-unmatch plugin/MO-Plugin-0.2.56.zip
python3 - <<'PY'
import json, io
d = {
"version": "0.2.57",
"notes": "نسخة 0.2.57: شيلنا مكتبة تأثيرات النص وتأثيرات الصور، والتصدير بأكثر من مقاس زي ما هو. وكمان إصلاح إن تابين كانوا بيظهروا فوق بعض أول ما البانل يفتح، وشريط بيوري أي خطأ في الصفحة بنصه.",
"zip": "https://mo-madii7.github.io/portfolio/plugin/MO-Plugin-0.2.57.zip",
"setup": "https://mo-madii7.github.io/portfolio/plugin/MO-Install.vbs",
"size": 3422662,
"sha256": "06f626afcbcea6823023884bd3684cbeb3fae33e7c71d07cd38838746ffcd494",
"updated": "2026-12-09"
}
io.open('plugin/version.json', 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
PY
rm -f chunk*.txt
git rm -q --ignore-unmatch .github/workflows/mo-pub57.yml pub57.sh
git config user.name mo-pub
git config user.email actions@users.noreply.github.com
git add -A
git commit -m "publish MO Plugin 0.2.57"
git push
