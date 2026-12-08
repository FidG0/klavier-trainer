Unicode true
!include "MUI2.nsh"
!define NAME "Klavier Trainer"
!define VER "1.0.0"
!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\de.fidg0.klaviertrainer"
Name "${NAME}"
OutFile "dist\Klavier-Trainer-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\Klavier Trainer"
InstallDirRegKey HKCU "Software\Klavier Trainer" "Pfad"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 128
BrandingText "Klavier Trainer ${VER}"
VIProductVersion "1.0.0.0"
VIAddVersionKey /LANG=1031 "ProductName" "Klavier Trainer"
VIAddVersionKey /LANG=1031 "FileDescription" "Klavier Trainer Installation"
VIAddVersionKey /LANG=1031 "FileVersion" "${VER}"
VIAddVersionKey /LANG=1031 "CompanyName" "Marvin"
VIAddVersionKey /LANG=1031 "LegalCopyright" "Marvin"
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\Klavier Trainer.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Klavier Trainer jetzt starten"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "German"

Section "Installieren"
  ; laufendes Programm vor dem Überschreiben schließen
  nsExec::Exec 'taskkill /F /IM "Klavier Trainer.exe"'
  SetOutPath "$INSTDIR"
  File /r "dist\win-unpacked\*.*"
  File "icon.ico"
  WriteUninstaller "$INSTDIR\Deinstallieren.exe"
  CreateShortCut "$DESKTOP\Klavier Trainer.lnk" "$INSTDIR\Klavier Trainer.exe" "" "$INSTDIR\icon.ico"
  CreateShortCut "$SMPROGRAMS\Klavier Trainer.lnk" "$INSTDIR\Klavier Trainer.exe" "" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "Software\Klavier Trainer" "Pfad" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "DisplayName" "Klavier Trainer"
  WriteRegStr HKCU "${UNKEY}" "DisplayVersion" "${VER}"
  WriteRegStr HKCU "${UNKEY}" "Publisher" "Marvin"
  WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "${UNKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\Deinstallieren.exe"'
  WriteRegDWORD HKCU "${UNKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNKEY}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM "Klavier Trainer.exe"'
  Delete "$DESKTOP\Klavier Trainer.lnk"
  Delete "$SMPROGRAMS\Klavier Trainer.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${UNKEY}"
  DeleteRegKey HKCU "Software\Klavier Trainer"
SectionEnd
