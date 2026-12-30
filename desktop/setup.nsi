Unicode true
!include "MUI2.nsh"
!define NAME "Klavando"
!define VER "1.1.0"
!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\de.fidg0.klaviertrainer"
Name "${NAME}"
OutFile "dist\Klavier-Trainer-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\Klavando"
InstallDirRegKey HKCU "Software\Klavier Trainer" "Pfad"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 128
BrandingText "Klavando ${VER}"
VIProductVersion "1.1.0.0"
VIAddVersionKey /LANG=1031 "ProductName" "Klavando"
VIAddVersionKey /LANG=1031 "FileDescription" "Klavando Installation"
VIAddVersionKey /LANG=1031 "FileVersion" "${VER}"
VIAddVersionKey /LANG=1031 "CompanyName" "Marvin"
VIAddVersionKey /LANG=1031 "LegalCopyright" "Marvin"
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\Klavando.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Klavando jetzt starten"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "German"

Section "Installieren"
  ; laufendes Programm vor dem Überschreiben schließen
  nsExec::Exec 'taskkill /F /IM "Klavando.exe"'
  ; bis 30.12.2026 hieß das Programm Klavier Trainer: altes Programm und alte Verknüpfungen ersetzen, Ordner und Daten bleiben
  nsExec::Exec 'taskkill /F /IM "Klavier Trainer.exe"'
  Sleep 500
  SetOutPath "$INSTDIR"
  Delete "$INSTDIR\Klavier Trainer.exe"
  Delete "$DESKTOP\Klavier Trainer.lnk"
  Delete "$SMPROGRAMS\Klavier Trainer.lnk"
  File /r "dist\win-unpacked\*.*"
  File "icon.ico"
  WriteUninstaller "$INSTDIR\Deinstallieren.exe"
  CreateShortCut "$DESKTOP\Klavando.lnk" "$INSTDIR\Klavando.exe" "" "$INSTDIR\icon.ico"
  CreateShortCut "$SMPROGRAMS\Klavando.lnk" "$INSTDIR\Klavando.exe" "" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "Software\Klavier Trainer" "Pfad" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "DisplayName" "Klavando"
  WriteRegStr HKCU "${UNKEY}" "DisplayVersion" "${VER}"
  WriteRegStr HKCU "${UNKEY}" "Publisher" "Marvin"
  WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "${UNKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\Deinstallieren.exe"'
  WriteRegDWORD HKCU "${UNKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNKEY}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM "Klavando.exe"'
  Delete "$DESKTOP\Klavando.lnk"
  Delete "$SMPROGRAMS\Klavando.lnk"
  ; nur eigene Dateien löschen, nie den ganzen Ordner: jemand kann einen Ordner mit eigenen Sachen gewählt haben (Prüferfund 30.12.)
  Delete "$INSTDIR\Klavando.exe"
  Delete "$INSTDIR\LICENSE.electron.txt"
  Delete "$INSTDIR\LICENSES.chromium.html"
  Delete "$INSTDIR\chrome_100_percent.pak"
  Delete "$INSTDIR\chrome_200_percent.pak"
  Delete "$INSTDIR\d3dcompiler_47.dll"
  Delete "$INSTDIR\electron_wer.dll"
  Delete "$INSTDIR\ffmpeg.dll"
  Delete "$INSTDIR\icudtl.dat"
  Delete "$INSTDIR\resources.pak"
  Delete "$INSTDIR\snapshot_blob.bin"
  Delete "$INSTDIR\v8_context_snapshot.bin"
  Delete "$INSTDIR\vk_swiftshader.dll"
  Delete "$INSTDIR\vk_swiftshader_icd.json"
  Delete "$INSTDIR\vulkan-1.dll"
  Delete "$INSTDIR\locales\de.pak"
  Delete "$INSTDIR\locales\en-US.pak"
  Delete "$INSTDIR\resources\app.asar"
  Delete "$INSTDIR\icon.ico"
  Delete "$INSTDIR\Deinstallieren.exe"
  RMDir "$INSTDIR\resources"
  RMDir "$INSTDIR\locales"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${UNKEY}"
  DeleteRegKey HKCU "Software\Klavier Trainer"
SectionEnd
