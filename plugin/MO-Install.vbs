' MO PLUGIN installer. Double-click it. No admin, no PowerShell, no console window.
' Plain ASCII file: Arabic text is built from character codes so any transfer keeps it intact.
Option Explicit

Const MANIFEST_URL = "https://mo-madii7.github.io/portfolio/plugin/version.json"
Const URL_PREFIX = "https://mo-madii7.github.io/"
Const BUNDLE = "com.madih.panel"
Const MB_INFO = 1572928
Const MB_ERR = 1572880

Dim fso, wsh, gTemp, gStep, gWhy, gVer, gTarget, gOld, gRegWarn

Function Ar(h)
  Dim p, i, s
  p = Split(Trim(h), " ")
  s = ""
  For i = 0 To UBound(p)
    s = s & ChrW(CLng("&H" & p(i)))
  Next
  Ar = s
End Function

Function Bad(stepText, whyText)
  gStep = stepText
  gWhy = whyText
  Bad = False
End Function

Function Pick(text, pat)
  Dim rx, m
  Pick = ""
  On Error Resume Next
  Set rx = New RegExp
  rx.Pattern = pat
  rx.IgnoreCase = True
  Set m = rx.Execute(text)
  If Err.Number = 0 Then
    If m.Count > 0 Then Pick = m(0).SubMatches(0)
  End If
  Err.Clear
End Function

' Returns "" on success, otherwise an Arabic reason. result gets text or bytes.
Function HttpGet(url, wantBinary, ByRef result)
  Dim h, sep
  HttpGet = ""
  On Error Resume Next
  Set h = CreateObject("MSXML2.XMLHTTP")
  If Err.Number <> 0 Then
    HttpGet = Ar("0645 0634 0020 0644 0627 0642 064A 0020 0645 0643 0648 0651 0646 0020 0627 0644 062A 062D 0645 064A 0644 0020 0628 062A") & Ar("0627 0639 0020 0648 064A 0646 062F 0648 0632")
    Exit Function
  End If
  sep = "?"
  If InStr(url, "?") > 0 Then sep = "&"
  h.Open "GET", url & sep & "t=" & CStr(CLng(Timer * 100)) & CStr(Int(Rnd * 100000)), False
  h.setRequestHeader "Cache-Control", "no-cache"
  h.Send
  If Err.Number <> 0 Then
    HttpGet = Ar("0627 0644 0633 064A 0631 0641 0631 0020 0645 0634 0020 0628 064A 0631 062F 0020 0623 0648 0020 0627 0644 0646 062A 0020") & Ar("0645 0642 0637 0648 0639")
    Exit Function
  End If
  If h.Status <> 200 Then
    HttpGet = Ar("0627 0644 0633 064A 0631 0641 0631 0020 0631 062F 0020 0628 0643 0648 062F") & " " & CStr(h.Status)
    Exit Function
  End If
  If wantBinary Then
    result = h.ResponseBody
  Else
    result = h.ResponseText
  End If
  If Err.Number <> 0 Then HttpGet = Ar("0627 0644 0631 062F 0020 0648 0635 0644 0020 0628 0633 0020 0645 0642 062F 0631 062A 0634 0020 0623 0642 0631 0627 0647")
End Function

Function SaveBin(path, bin)
  Dim st
  SaveBin = ""
  On Error Resume Next
  Set st = CreateObject("ADODB.Stream")
  st.Type = 1
  st.Open
  st.Write bin
  st.SaveToFile path, 2
  st.Close
  If Err.Number <> 0 Then SaveBin = Ar("0645 0642 062F 0631 062A 0634 0020 0623 0643 062A 0628 0020 0627 0644 0645 0644 0641 0020 0641 064A 0020 0645 062C 0644") & Ar("062F 0020 0054 0045 004D 0050")
End Function

Function Sha256Of(path)
  Dim outFile, rc, ts, line, parts, t
  Sha256Of = ""
  On Error Resume Next
  outFile = gTemp & "\sha.txt"
  rc = wsh.Run("cmd /c certutil -hashfile """ & path & """ SHA256 > """ & outFile & """ 2>&1", 0, True)
  If Err.Number <> 0 Then Exit Function
  If Not fso.FileExists(outFile) Then Exit Function
  Set ts = fso.OpenTextFile(outFile, 1, False, 0)
  Do While Not ts.AtEndOfStream
    line = ts.ReadLine
    t = LCase(Replace(Trim(line), " ", ""))
    If Len(t) = 64 Then
      If Len(Pick(t, "^([0-9a-f]{64})$")) = 64 Then Sha256Of = t
    End If
  Loop
  ts.Close
  Err.Clear
End Function

Function CountFiles(folder)
  Dim n, sf
  n = folder.Files.Count
  For Each sf In folder.SubFolders
    n = n + CountFiles(sf)
  Next
  CountFiles = n
End Function

Function CountZip(items)
  Dim n, it
  n = 0
  For Each it In items
    If it.IsFolder Then
      n = n + CountZip(it.GetFolder.Items)
    Else
      n = n + 1
    End If
  Next
  CountZip = n
End Function

' Returns "" on success, otherwise an Arabic reason.
Function Extract(zipPath, outDir)
  Dim rc, sh, zf, want, i, cnt, prev, stable
  Extract = ""
  On Error Resume Next
  fso.CreateFolder outDir
  ' first try: tar.exe (built into Windows 10/11), hidden, no dialog
  rc = wsh.Run("cmd /c tar -xf """ & zipPath & """ -C """ & outDir & """ >nul 2>&1", 0, True)
  If Err.Number = 0 Then
    If rc = 0 Then
      If fso.FileExists(outDir & "\CSXS\manifest.xml") Then Exit Function
    End If
  End If
  Err.Clear
  ' fallback: Shell.Application, then wait for the files to appear
  Set sh = CreateObject("Shell.Application")
  If Err.Number <> 0 Then
    Extract = Ar("0645 0634 0020 0644 0627 0642 064A 0020 0623 062F 0627 0629 0020 0641 0643 0020 0627 0644 0636 063A 0637 0020 0628 062A") & Ar("0627 0639 0629 0020 0648 064A 0646 062F 0648 0632")
    Exit Function
  End If
  Set zf = sh.NameSpace(CStr(zipPath))
  If Err.Number <> 0 Then
    Extract = Ar("0648 064A 0646 062F 0648 0632 0020 0645 0642 062F 0631 0634 0020 064A 0641 062A 062D 0020 0645 0644 0641 0020 0627 0644") & Ar("0640 0020 007A 0069 0070")
    Exit Function
  End If
  If zf Is Nothing Then
    Extract = Ar("0648 064A 0646 062F 0648 0632 0020 0645 0642 062F 0631 0634 0020 064A 0641 062A 062D 0020 0645 0644 0641 0020 0627 0644") & Ar("0640 0020 007A 0069 0070")
    Exit Function
  End If
  want = CountZip(zf.Items)
  If want < 1 Then
    Extract = Ar("0645 0644 0641 0020 0627 0644 0640 0020 007A 0069 0070 0020 0641 0627 0636 064A")
    Exit Function
  End If
  sh.NameSpace(CStr(outDir)).CopyHere zf.Items, 1044
  If Err.Number <> 0 Then
    Extract = Ar("0648 064A 0646 062F 0648 0632 0020 0645 0642 062F 0631 0634 0020 064A 0628 062F 0623 0020 0641 0643 0020 0627 0644 0636") & Ar("063A 0637")
    Exit Function
  End If
  prev = -1
  stable = 0
  For i = 1 To 360
    WScript.Sleep 500
    cnt = CountFiles(fso.GetFolder(outDir))
    If cnt >= want And fso.FileExists(outDir & "\CSXS\manifest.xml") Then
      If cnt = prev Then
        stable = stable + 1
      Else
        stable = 0
      End If
      If stable >= 3 Then Exit For
    Else
      stable = 0
    End If
    prev = cnt
  Next
  If stable < 3 Then Extract = Ar("0641 0643 0020 0627 0644 0636 063A 0637 0020 062E 062F 0020 0648 0642 062A 0020 0637 0648 064A 0644 0020 0648 0645 062E") & Ar("0644 0635 0634 0020 0028 0033 0020 062F 0642 0627 064A 0642 0029")
End Function

Sub EnsureFolder(path)
  Dim parent
  If fso.FolderExists(path) Then Exit Sub
  parent = fso.GetParentFolderName(path)
  If parent <> "" Then EnsureFolder parent
  fso.CreateFolder path
End Sub

Function HasBundle(folder)
  Dim mf, ts, txt
  HasBundle = False
  On Error Resume Next
  mf = folder & "\CSXS\manifest.xml"
  If fso.FileExists(mf) Then
    Set ts = fso.OpenTextFile(mf, 1, False, 0)
    txt = ts.ReadAll
    ts.Close
    If InStr(txt, BUNDLE) > 0 Then HasBundle = True
  End If
  Err.Clear
End Function

Sub ScanRoot(root)
  Dim f
  On Error Resume Next
  If root = "" Then Exit Sub
  If InStr(root, "%") > 0 Then Exit Sub
  If Not fso.FolderExists(root) Then Exit Sub
  For Each f In fso.GetFolder(root).SubFolders
    If HasBundle(f.Path) Then gOld = gOld & vbCrLf & f.Path
  Next
  Err.Clear
End Sub

Sub ScanPhotoshopRoots(pf)
  Dim adobe, f
  On Error Resume Next
  If pf = "" Then Exit Sub
  If InStr(pf, "%") > 0 Then Exit Sub
  If Not fso.FolderExists(pf & "\Adobe") Then Exit Sub
  For Each f In fso.GetFolder(pf & "\Adobe").SubFolders
    If InStr(LCase(f.Name), "photoshop") > 0 Then ScanRoot f.Path & "\Required\CEP\extensions"
  Next
  Err.Clear
End Sub

Function Install()
  Dim man, ver, zipUrl, wantSize, wantSha, e, zipPath, bin, gotSha, outDir, root
  Dim appdata, target, backupDir, stamp, mfText, ts, instVer, n, key, bad7
  Install = False
  On Error Resume Next

  ' ---- TEMP folder
  gTemp = fso.GetSpecialFolder(2) & "\mo-" & Replace(fso.GetTempName(), ".tmp", "")
  fso.CreateFolder gTemp
  If Not fso.FolderExists(gTemp) Then
    Install = Bad(Ar("062A 062C 0647 064A 0632 0020 0645 062C 0644 062F 0020 0645 0624 0642 062A"), Ar("0645 0634 0020 0642 0627 062F 0631 0020 0623 0639 0645 0644 0020 0645 062C 0644 062F 0020 0641 064A 0020 0054 0045 004D") & Ar("0050"))
    Exit Function
  End If

  ' ---- 1) version.json
  e = HttpGet(MANIFEST_URL, False, man)
  If e <> "" Then
    Install = Bad(Ar("0642 0631 0627 0621 0629 0020 0645 0644 0641 0020 0627 0644 0625 0635 062F 0627 0631 0020 0028 0076 0065 0072 0073 0069") & Ar("006F 006E 002E 006A 0073 006F 006E 0029 0020 0645 0646 0020 0627 0644 0633 064A 0631 0641 0631"), e)
    Exit Function
  End If
  ver = Pick(man, """version""\s*:\s*""([^""]+)""")
  zipUrl = Pick(man, """zip""\s*:\s*""([^""]+)""")
  wantSize = Pick(man, """size""\s*:\s*([0-9]+)")
  wantSha = LCase(Pick(man, """sha256""\s*:\s*""([0-9a-f]{64})"""))
  If ver = "" Or zipUrl = "" Or wantSize = "" Or wantSha = "" Then
    Install = Bad(Ar("0642 0631 0627 0621 0629 0020 0645 0644 0641 0020 0627 0644 0625 0635 062F 0627 0631 0020 0028 0076 0065 0072 0073 0069") & Ar("006F 006E 002E 006A 0073 006F 006E 0029 0020 0645 0646 0020 0627 0644 0633 064A 0631 0641 0631"), Ar("0627 0644 0645 0644 0641 0020 062C 0647 0020 0646 0627 0642 0635 0020 0623 0648 0020 0634 0643 0644 0647 0020 0645 0634") & _
        Ar("0020 0645 0638 0628 0648 0637"))
    Exit Function
  End If
  If Len(Pick(ver, "^([0-9]+\.[0-9]+\.[0-9]+)$")) = 0 Then
    Install = Bad(Ar("0642 0631 0627 0621 0629 0020 0645 0644 0641 0020 0627 0644 0625 0635 062F 0627 0631 0020 0028 0076 0065 0072 0073 0069") & Ar("006F 006E 002E 006A 0073 006F 006E 0029 0020 0645 0646 0020 0627 0644 0633 064A 0631 0641 0631"), Ar("0631 0642 0645 0020 0627 0644 0625 0635 062F 0627 0631 0020 0634 0643 0644 0647 0020 0645 0634 0020 0645 0638 0628 0648") & Ar("0637"))
    Exit Function
  End If
  If LCase(Left(zipUrl, Len(URL_PREFIX))) <> URL_PREFIX Then
    Install = Bad(Ar("0642 0631 0627 0621 0629 0020 0645 0644 0641 0020 0627 0644 0625 0635 062F 0627 0631 0020 0028 0076 0065 0072 0073 0069") & Ar("006F 006E 002E 006A 0073 006F 006E 0029 0020 0645 0646 0020 0627 0644 0633 064A 0631 0641 0631"), Ar("0644 064A 0646 0643 0020 0627 0644 062A 0646 0632 064A 0644 0020 0645 0634 0020 0639 0644 0649 0020 0645 0648 0642 0639") & _
        Ar("0643 0020 0641 0645 0634 0020 0647 0646 0632 0651 0644 0020 0645 0646 0647"))
    Exit Function
  End If
  gVer = ver

  ' ---- 2) download the zip
  zipPath = gTemp & "\code.zip"
  e = HttpGet(zipUrl, True, bin)
  If e <> "" Then
    Install = Bad(Ar("062A 0646 0632 064A 0644 0020 0645 0644 0641 0020 0627 0644 0628 0644 062C 0646"), e)
    Exit Function
  End If
  e = SaveBin(zipPath, bin)
  If e <> "" Then
    Install = Bad(Ar("062A 0646 0632 064A 0644 0020 0645 0644 0641 0020 0627 0644 0628 0644 062C 0646"), e)
    Exit Function
  End If
  n = fso.GetFile(zipPath).Size
  If CDbl(n) <> CDbl(wantSize) Then
    Install = Bad(Ar("0627 0644 062A 0623 0643 062F 0020 0645 0646 0020 062D 062C 0645 0020 0627 0644 0645 0644 0641"), Ar("0627 0644 062D 062C 0645 0020 0627 0644 0644 064A 0020 0646 0632 0644") & " " & CStr(n) & " " & Ar("0645 0634 0020 0632 064A 0020 0627 0644 0644 064A 0020 0641 064A 0020 0076 0065 0072 0073 0069 006F 006E 002E 006A 0073") & Ar("006F 006E") & " (" & wantSize & ")")
    Exit Function
  End If

  ' ---- 3) sha256 through certutil
  gotSha = Sha256Of(zipPath)
  If gotSha = "" Then
    Install = Bad(Ar("0627 0644 062A 0623 0643 062F 0020 0645 0646 0020 0628 0635 0645 0629 0020 0627 0644 0645 0644 0641 0020 0028 0073 0068") & Ar("0061 0032 0035 0036 0029"), Ar("0645 0642 062F 0631 062A 0634 0020 0623 062D 0633 0628 0020 0627 0644 0628 0635 0645 0629 0020 0628 0623 062F 0627 0629") & _
        Ar("0020 0063 0065 0072 0074 0075 0074 0069 006C 060C 0020 0641 0645 0634 0020 0647 0631 0643 0651 0628 0020 0645 0644 0641") & Ar("0020 0645 0634 0020 0645 062A 0623 0643 062F 0020 0645 0646 0647"))
    Exit Function
  End If
  If gotSha <> wantSha Then
    Install = Bad(Ar("0627 0644 062A 0623 0643 062F 0020 0645 0646 0020 0628 0635 0645 0629 0020 0627 0644 0645 0644 0641 0020 0028 0073 0068") & Ar("0061 0032 0035 0036 0029"), Ar("0627 0644 0628 0635 0645 0629 0020 0645 0634 0020 0632 064A 0020 0627 0644 0644 064A 0020 0641 064A 0020 0076 0065 0072") & _
        Ar("0073 0069 006F 006E 002E 006A 0073 006F 006E 060C 0020 0641 0645 0634 0020 0647 0631 0643 0651 0628 0020 0627 0644 0645") & Ar("0644 0641 0020 062F 0647"))
    Exit Function
  End If

  ' ---- 4) unzip into TEMP
  outDir = gTemp & "\x"
  e = Extract(zipPath, outDir)
  If e <> "" Then
    Install = Bad(Ar("0641 0643 0020 0627 0644 0636 063A 0637"), e)
    Exit Function
  End If
  root = outDir
  If Not fso.FileExists(root & "\CSXS\manifest.xml") Then
    If fso.FileExists(outDir & "\" & BUNDLE & "\CSXS\manifest.xml") Then root = outDir & "\" & BUNDLE
  End If
  If Not HasBundle(root) Then
    Install = Bad(Ar("0641 0643 0020 0627 0644 0636 063A 0637"), Ar("0627 0644 0645 0644 0641 0020 0627 0644 0644 064A 0020 0646 0632 0644 0020 0645 0634 0020 0646 0633 062E 0629 0020 0628") & Ar("0644 0627 062C 0646 0020 0635 0627 0644 062D 0629"))
    Exit Function
  End If

  ' ---- 5) copy into %APPDATA%\Adobe\CEP\extensions\com.madih.panel (merge: other files stay)
  appdata = wsh.ExpandEnvironmentStrings("%APPDATA%")
  If appdata = "" Or InStr(appdata, "%") > 0 Then
    Install = Bad(Ar("0646 0633 062E 0020 0627 0644 0645 0644 0641 0627 062A 0020 0641 064A 0020 0645 062C 0644 062F 0020 0041 0070 0070 0044") & Ar("0061 0074 0061"), Ar("0645 0634 0020 0644 0627 0642 064A 0020 0645 062C 0644 062F 0020 0041 0070 0070 0044 0061 0074 0061"))
    Exit Function
  End If
  target = appdata & "\Adobe\CEP\extensions\" & BUNDLE
  Err.Clear
  EnsureFolder target
  If Err.Number <> 0 Or Not fso.FolderExists(target) Then
    Install = Bad(Ar("0646 0633 062E 0020 0627 0644 0645 0644 0641 0627 062A 0020 0641 064A 0020 0645 062C 0644 062F 0020 0041 0070 0070 0044") & Ar("0061 0074 0061"), Ar("0645 0642 062F 0631 062A 0634 0020 0623 0639 0645 0644 0020 0627 0644 0645 062C 0644 062F") & " " & target)
    Exit Function
  End If
  If fso.FileExists(target & "\CSXS\manifest.xml") Then
    stamp = CStr(Year(Now)) & "-" & CStr(Month(Now)) & "-" & CStr(Day(Now)) & "_" & CStr(Hour(Now)) & CStr(Minute(Now)) & CStr(Second(Now))
    backupDir = appdata & "\Adobe\CEP\mo-plugin-backup-" & stamp
    EnsureFolder backupDir
    fso.CopyFolder target, backupDir & "\" & BUNDLE & "-before", True
    Err.Clear
  End If
  fso.CopyFolder root, target, True
  If Err.Number <> 0 Then
    Install = Bad(Ar("0646 0633 062E 0020 0627 0644 0645 0644 0641 0627 062A 0020 0641 064A 0020 0645 062C 0644 062F 0020 0041 0070 0070 0044") & Ar("0061 0074 0061"), Ar("0645 0642 062F 0631 062A 0634 0020 0623 0643 062A 0628 0020 0627 0644 0645 0644 0641 0627 062A 002E 0020 063A 0627 0644") & _
        Ar("0628 064B 0627 0020 0641 0648 062A 0648 0634 0648 0628 0020 0641 0627 062A 062D 002E 0020 0627 0642 0641 0644 0647 0020") & Ar("0648 0634 063A 0651 0644 0020 0627 0644 0645 0644 0641 0020 062A 0627 0646 064A"))
    Exit Function
  End If
  gTarget = target
  mfText = ""
  If fso.FileExists(target & "\CSXS\manifest.xml") Then
    Set ts = fso.OpenTextFile(target & "\CSXS\manifest.xml", 1, False, 0)
    mfText = ts.ReadAll
    ts.Close
  End If
  Err.Clear
  instVer = Pick(mfText, "ExtensionBundleVersion\s*=\s*""([^""]+)""")
  If instVer <> ver Then
    Install = Bad(Ar("0627 0644 062A 0623 0643 062F 0020 0645 0646 0020 0627 0644 0646 0633 062E 0629 0020 0627 0644 0644 064A 0020 0627 062A") & Ar("0631 0643 0628 062A"), Ar("0627 0644 0646 0633 062E 0629 0020 0627 0644 0644 064A 0020 0627 062A 0643 062A 0628 062A 0020 0641 064A 0020 0627 0644") & Ar("0645 062C 0644 062F") & " (" & instVer & ") " & Ar("0645 0634 0020 0632 064A") & " " & ver)
    Exit Function
  End If

  ' ---- 6) PlayerDebugMode for CSXS 7..14 (HKCU only)
  bad7 = ""
  For n = 7 To 14
    key = "HKCU\Software\Adobe\CSXS." & CStr(n) & "\PlayerDebugMode"
    Err.Clear
    wsh.RegWrite key, "1", "REG_SZ"
    If Err.Number <> 0 Then
      bad7 = bad7 & " " & CStr(n)
    ElseIf CStr(wsh.RegRead(key)) <> "1" Then
      bad7 = bad7 & " " & CStr(n)
    End If
  Next
  Err.Clear
  gRegWarn = bad7

  ' ---- 7) old copies elsewhere: only report
  gOld = ""
  ScanRoot wsh.ExpandEnvironmentStrings("%ProgramData%") & "\Adobe\CEP\extensions"
  ScanRoot wsh.ExpandEnvironmentStrings("%ProgramFiles%") & "\Common Files\Adobe\CEP\extensions"
  ScanRoot wsh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\Common Files\Adobe\CEP\extensions"
  ScanPhotoshopRoots wsh.ExpandEnvironmentStrings("%ProgramFiles%")
  ScanPhotoshopRoots wsh.ExpandEnvironmentStrings("%ProgramFiles(x86)%")
  Err.Clear
  Install = True
End Function

Sub Main()
  Dim ok, msg, flags
  On Error Resume Next
  Set fso = CreateObject("Scripting.FileSystemObject")
  Set wsh = CreateObject("WScript.Shell")
  If Err.Number <> 0 Then
    MsgBox Ar("0648 064A 0646 062F 0648 0632 0020 0639 0646 062F 0643 0020 0645 0627 0646 0639 0020 062A 0634 063A 064A 0644 0020 0627") & Ar("0644 0633 0643 0631 0628 062A 0627 062A 0020 0028 0057 0069 006E 0064 006F 0077 0073 0020 0053 0063 0072 0069 0070 0074") & _
        Ar("0020 0048 006F 0073 0074 0029 002E 0020 0627 0644 0645 0644 0641 0020 0645 0642 062F 0631 0634 0020 064A 0634 062A 063A") & Ar("0644 002E"), MB_ERR, "MO PLUGIN"
    Exit Sub
  End If
  Randomize
  gOld = ""
  gRegWarn = ""
  ok = Install()
  If ok Then
    msg = Ar("062A 0645 0020 062A 0631 0643 064A 0628 0020 0627 0644 0628 0644 062C 0646 0020 0646 0633 062E 0629") & " " & gVer & " " & Ar("0641 064A") & ":" & vbCrLf & gTarget & vbCrLf & vbCrLf & Ar("0627 0642 0641 0644 0020 0641 0648 062A 0648 0634 0648 0628 0020 0648 0627 0641 062A 062D 0647 060C 0020 0648 0628 0639") & _
        Ar("062F 0647 0627 0020 0057 0069 006E 0064 006F 0077 0020 003E 0020 0045 0078 0074 0065 006E 0073 0069 006F 006E 0073 0020") & Ar("003E 0020 004D 004F 0020 0050 004C 0055 0047 0049 004E 002E")
    If gOld <> "" Then
      msg = msg & vbCrLf & vbCrLf & Ar("062A 0646 0628 064A 0647 003A 0020 0644 0642 064A 062A 0020 0646 0633 062E 0629 0020 0642 062F 064A 0645 0629 0020 0645") & Ar("0646 0020 0627 0644 0628 0644 062C 0646 0020 0648 0645 0642 062F 0631 062A 0634 0020 0623 0634 064A 0644 0647 0627 0020") & Ar("0645 0646 0020 063A 064A 0631 0020 0623 062F 0645 0646 003A") & gOld & vbCrLf & _
        Ar("0641 0648 062A 0648 0634 0648 0628 0020 0645 0645 0643 0646 0020 064A 0641 062A 062D 0020 0627 0644 0646 0633 062E 0629") & Ar("0020 0627 0644 0642 062F 064A 0645 0629 0020 062F 064A 0020 0628 062F 0644 0020 0627 0644 062C 062F 064A 062F 0629 002E") & _
        Ar("0020 0644 0648 0020 0638 0647 0631 062A 0020 0646 0633 062E 0629 0020 0642 062F 064A 0645 0629 060C 0020 0627 0645 0633") & Ar("062D 0020 0627 0644 0645 062C 0644 062F 0020 062F 0647 0020 0628 0625 064A 062F 0643 002E")
    End If
    If gRegWarn <> "" Then
      msg = msg & vbCrLf & vbCrLf & Ar("062A 0646 0628 064A 0647 003A 0020 0645 0642 062F 0631 062A 0634 0020 0623 0641 0639 0651 0644 0020 0648 0636 0639 0020") & Ar("0627 0644 062A 0637 0648 064A 0631 0020 0641 064A 0020 0627 0644 0631 064A 062C 0633 062A 0631 064A 0020 0644 0644 0625") & Ar("0635 062F 0627 0631 0627 062A 003A") & gRegWarn & vbCrLf & _
        Ar("0644 0648 0020 0627 0644 0628 0644 062C 0646 0020 0645 0638 0647 0631 0634 0020 0641 064A 0020 0627 0644 0642 0627 064A") & Ar("0645 0629 060C 0020 062F 0647 0020 0627 0644 0633 0628 0628 002E")
    End If
    MsgBox msg, MB_INFO, "MO PLUGIN"
  Else
    msg = Ar("0627 0644 062A 0631 0643 064A 0628 0020 0641 0634 0644 002E") & vbCrLf & Ar("0627 0644 062E 0637 0648 0629 0020 0627 0644 0644 064A 0020 0641 0634 0644 062A 003A") & " " & gStep & vbCrLf & Ar("0627 0644 0633 0628 0628 003A") & " " & gWhy
    MsgBox msg, MB_ERR, "MO PLUGIN"
  End If
  On Error Resume Next
  If gTemp <> "" Then fso.DeleteFolder gTemp, True
End Sub

Main
