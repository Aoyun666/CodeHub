; =====================================================================
;  CodeHub 编程学习 · 安装包脚本（Inno Setup 6.7+）
;  视觉风格与主程序一致：紫蓝渐变 / 圆角卡片 / 浅色+深色自适应
;  编译：ISCC.exe CodeHub.iss
; =====================================================================

#define AppName "CodeHub 编程学习"
#define AppShortName "CodeHub"
#define AppVersion "1.3"
#define AppVersionNum "1.3.0.0"
#define AppExe "CodeHub.exe"
#define AppGuid "{DC1A945B-7E79-44B9-BE66-A6B2103E18E9}"

[Setup]
AppId={{DC1A945B-7E79-44B9-BE66-A6B2103E18E9}
AppName={#AppName}
AppVersion={#AppVersion}
AppVerName={#AppName} {#AppVersion}
AppPublisher=CodeHub
AppComments=离线编程学习桌面应用 · 积分成长
AppCopyright=仅供个人学习使用
VersionInfoVersion={#AppVersionNum}
VersionInfoDescription={#AppName} 安装程序
VersionInfoProductName={#AppName}
VersionInfoProductVersion={#AppVersionNum}
VersionInfoCompany=CodeHub
VersionInfoOriginalFileName=CodeHub-Setup-{#AppVersion}.exe
VersionInfoTextVersion={#AppVersion}

DefaultDirName={autopf}\{#AppShortName}
DefaultGroupName={#AppName}
DisableDirPage=no
DisableProgramGroupPage=no
DisableWelcomePage=no
DisableReadyPage=no
AllowNoIcons=yes
AllowRootDirectory=no
UsePreviousAppDir=yes
UsePreviousGroup=yes
UsePreviousTasks=yes
SetupLogging=yes
DisableStartupPrompt=yes
ShowLanguageDialog=no
LicenseFile=license.rtf
InfoAfterFile=readme.rtf

OutputDir=out
OutputBaseFilename=CodeHub-Setup-{#AppVersion}
SetupIconFile=..\icon.ico
UninstallDisplayIcon={app}\{#AppExe}
UninstallDisplayName={#AppName}
UninstallDisplaySize=21584882

Compression=lzma2/max
SolidCompression=yes
InternalCompressLevel=max
LZMAUseSeparateProcess=yes

ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0
PrivilegesRequired=admin
PrivilegesRequiredOverridesAllowed=dialog commandline
CloseApplications=force
RestartApplications=no

; ---------------- 视觉：与主程序一致的紫蓝渐变 + 动态深浅色 ----------------
WizardStyle=modern dynamic includetitlebar
WizardBackImageFile=assets\back_light_596x432.png,assets\back_light_796x576.png,assets\back_light_994x720.png,assets\back_light_1193x864.png,assets\back_light_1272x922.png,assets\back_light_1471x1066.png,assets\back_light_1630x1148.png
WizardBackImageFileDynamicDark=assets\back_dark_596x432.png,assets\back_dark_796x576.png,assets\back_dark_994x720.png,assets\back_dark_1193x864.png,assets\back_dark_1272x922.png,assets\back_dark_1471x1066.png,assets\back_dark_1630x1148.png
WizardBackColor=#f4f6fb
WizardBackColorDynamicDark=#0d1018
WizardImageFile=assets\left_light_202x386.png,assets\left_light_269x515.png,assets\left_light_336x643.png,assets\left_light_403x772.png,assets\left_light_430x824.png,assets\left_light_534x1022.png
WizardImageFileDynamicDark=assets\left_dark_202x386.png,assets\left_dark_269x515.png,assets\left_dark_336x643.png,assets\left_dark_403x772.png,assets\left_dark_430x824.png,assets\left_dark_534x1022.png
WizardImageBackColor=#f4f6fb
WizardImageBackColorDynamicDark=#0d1018
WizardSmallImageFile=assets\small_58.png,assets\small_77.png,assets\small_97.png,assets\small_116.png,assets\small_124.png,assets\small_143.png,assets\small_159.png
WizardSmallImageFileDynamicDark=assets\small_58.png,assets\small_77.png,assets\small_97.png,assets\small_116.png,assets\small_124.png,assets\small_143.png,assets\small_159.png
WizardSmallImageBackColor=none
WizardSmallImageBackColorDynamicDark=none

[Languages]
Name: "chinese"; MessagesFile: "compiler:Default.isl,ChineseSimplified.isl"

[Messages]
; 欢迎页
WelcomeLabel1=欢迎安装 [name/ver]
WelcomeLabel2=CodeHub 是一款离线可用的编程学习桌面应用，内置 C、C++、C#、Java、Rust 五门编程语言，以及高等数学、线性代数、概率论、数据库、数据结构、操作系统、计算机网络、Linux、Git、Web 开发等 12 门课程，共 17 门课程、115 章、396 道课后习题，另附 13 套主题皮肤与积分商城。%n%n本向导将引导您完成安装：许可协议 → 安装位置 → 组件 → 开始菜单 → 附加任务。
; 目录页
SelectDirDesc=要安装到哪个位置？
SelectDirLabel3=安装程序将把 [name] 安装到以下文件夹。%n%n如需安装到其他位置（例如 D 盘），可点击“浏览”选择自定义路径。
; 组件页
SelectComponentsDesc=要安装哪些内容？
SelectComponentsLabel2=请选择需要安装的内容，然后点击“下一步”继续。
; 任务页
SelectTasksDesc=需要哪些附加任务？
SelectTasksLabel2=请勾选希望安装程序为 [name] 执行的附加任务，然后点击“下一步”继续。
; 开始菜单
SelectStartMenuFolderDesc=要把程序的快捷方式放在开始菜单的哪个位置？
; 完成页
FinishedHeadingLabel=[name] 安装完成
FinishedLabel=安装程序已在您的计算机上完成 [name] 的安装。%n%n学习进度、积分、头像与皮肤设置都保存在本机，卸载时可选择保留。%n%n勾选下方选项，点击“完成”即可立即启动程序开始学习。
; 使用说明页
InfoAfterLabel=安装完成前，请先了解以下使用说明。
ConfirmUninstall=确定要卸载 [name] 吗？%n%n卸载将移除程序本体与所有快捷方式。卸载过程中会询问您是否同时删除学习数据（积分、进度、头像与皮肤设置）。
; BeveledLabel= （隐藏左下角小标签，界面更干净）

[CustomMessages]
CodeHubAutoStart=开机时自动启动 CodeHub（不推荐）
CodeHubOtherTasks=其他任务：
CodeHubDocs=使用说明与许可协议

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Components: main
Name: "autostart"; Description: "{cm:CodeHubAutoStart}"; GroupDescription: "{cm:CodeHubOtherTasks}"; Components: main; Flags: unchecked

[Components]
Name: "main"; Description: "CodeHub 主程序（必需）"; Types: full; Flags: fixed
Name: "docs"; Description: "{cm:CodeHubDocs}"; Types: full

[Files]
#include "rows_files.inc"
Source: "..\dist\{#AppExe}"; DestDir: "{app}"; Flags: ignoreversion; Components: main
Source: "readme.txt"; DestDir: "{app}"; DestName: "使用说明.txt"; Flags: ignoreversion; Components: docs
Source: "license.txt"; DestDir: "{app}"; DestName: "许可协议.txt"; Flags: ignoreversion; Components: docs

[Icons]
Name: "{group}\{#AppName}"; Filename: "{app}\{#AppExe}"; WorkingDir: "{app}"; Comment: "离线编程学习 · 积分成长"; Components: main
Name: "{group}\使用说明"; Filename: "{app}\使用说明.txt"; Components: docs
Name: "{group}\卸载 {#AppName}"; Filename: "{uninstallexe}"; Components: main
Name: "{autodesktop}\{#AppName}"; Filename: "{app}\{#AppExe}"; WorkingDir: "{app}"; Comment: "离线编程学习 · 积分成长"; Tasks: desktopicon; Components: main

[Run]
Filename: "{app}\{#AppExe}"; Description: "立即运行 {#AppName}"; Flags: nowait postinstall skipifsilent

[Registry]
Root: HKA; Subkey: "Software\Microsoft\Windows\CurrentVersion\App Paths\{#AppExe}"; ValueType: string; ValueData: "{app}\{#AppExe}"; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Microsoft\Windows\CurrentVersion\App Paths\{#AppExe}"; ValueType: string; ValueName: "Path"; ValueData: "{app}"
Root: HKA; Subkey: "Software\CodeHub"; ValueType: string; ValueName: "InstallDir"; ValueData: "{app}"; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\CodeHub"; ValueType: string; ValueName: "Version"; ValueData: "{#AppVersion}"
Root: HKA; Subkey: "Software\Microsoft\Windows\CurrentVersion\Run"; ValueType: string; ValueName: "CodeHub"; ValueData: """{app}\{#AppExe}"""; Tasks: autostart; Flags: uninsdeletevalue

[UninstallDelete]
Type: filesandordirs; Name: "{app}"

[Code]
const
  WebView2ClientKey = '{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}';
  { 自绘行的编号 }
  RK_COMP_MAIN      = 0;
  RK_COMP_DOCS      = 1;
  RK_TASK_DESKTOP   = 2;
  RK_TASK_AUTOSTART = 3;
  RK_LIC_YES        = 4;
  RK_LIC_NO         = 5;
  RK_NOICONS        = 6;
  RK_RUN_APP        = 7;
  RK_COUNT          = 8;
  ROW_H             = 44;    { 1x 设计基准行高，与 tools/make_check_assets.py 一致 }

var
  { 每行两个位图：off / on（互斥显示，切换 Visible 即可刷新，避免重载图片不重绘的问题） }
  RowOffImg: array of TBitmapImage;
  RowOnImg: array of TBitmapImage;
  RowOn: array of Boolean;
  RowClickable: array of Boolean;
  RowScale: Integer;
  RowTheme: String;
  DiskCapOn, DiskCapOff: String;
  OldComboChange: TNotifyEvent;
  UiReady: Boolean;

{ ================= 基础工具 ================= }

function ThemeTag(): String;
begin
  if IsDarkInstallMode() then
    Result := 'dark'
  else
    Result := 'light';
end;

{ 取与实际缩放最接近的贴图档位，保证 1:1 显示、不做重采样 }
function NearestScale(): Integer;
var
  pct: Integer;
begin
  pct := ScaleX(100);
  if pct <= 112 then Result := 100
  else if pct <= 137 then Result := 125
  else if pct <= 155 then Result := 150
  else if pct <= 167 then Result := 160
  else if pct <= 187 then Result := 175
  else Result := 200;
end;

{ 1x 设计尺寸 -> 当前档位像素 }
function RowPx(v1x: Integer): Integer;
begin
  Result := (v1x * RowScale + 50) div 100;
end;

function KeyOf(idx: Integer): String;
begin
  case idx of
    RK_COMP_MAIN:      Result := 'comp_main';
    RK_COMP_DOCS:      Result := 'comp_docs';
    RK_TASK_DESKTOP:   Result := 'task_desktop';
    RK_TASK_AUTOSTART: Result := 'task_autostart';
    RK_LIC_YES:        Result := 'lic_yes';
    RK_LIC_NO:         Result := 'lic_no';
    RK_NOICONS:        Result := 'noicons';
    RK_RUN_APP:        Result := 'run_app';
  else
    Result := '';
  end;
end;

function RowFile(idx: Integer; state: String): String;
begin
  Result := ExpandConstant('{tmp}') + '\r_' + RowTheme + '_' + IntToStr(RowScale) +
            '_' + KeyOf(idx) + '_' + state + '.png';
end;

function HdrFile(key: String): String;
begin
  Result := ExpandConstant('{tmp}') + '\h_' + RowTheme + '_' + IntToStr(RowScale) +
            '_' + key + '.png';
end;

{ ================= 自绘控件 ================= }

procedure OnRowClick(Sender: TObject); forward;
function ListChecked(L: TNewCheckListBox; idx: Integer): Boolean; forward;
procedure ListSetChecked(L: TNewCheckListBox; idx: Integer; v: Boolean); forward;

function NewImg(Page: TNewNotebookPage; path: String; x, y: Integer; tag: Integer): TBitmapImage;
var
  img: TBitmapImage;
begin
  img := TBitmapImage.Create(WizardForm);
  img.Parent := Page;
  img.BackColor := clNone;          { 圆角外透明，露出向导渐变背景 }
  img.PngImage.LoadFromFile(path);
  img.SetBounds(x, y, img.PngImage.Width, img.PngImage.Height);
  img.Tag := tag;
  Result := img;
end;

function NewHdr(Page: TNewNotebookPage; key: String; x, y: Integer): TBitmapImage;
var
  img: TBitmapImage;
begin
  img := TBitmapImage.Create(WizardForm);
  img.Parent := Page;
  img.BackColor := clNone;
  img.PngImage.LoadFromFile(HdrFile(key));
  img.SetBounds(x, y, img.PngImage.Width, img.PngImage.Height);
  Result := img;
end;

{ 建一行：两张图重叠摆放，按状态切换 Visible }
procedure MakeRow(Page: TNewNotebookPage; idx: Integer; x, y: Integer; initOn, clickable: Boolean);
var
  w, h: Integer;
begin
  w := RowPx(508);
  if idx = RK_RUN_APP then w := RowPx(355);
  h := RowPx(ROW_H);

  RowOnImg[idx] := NewImg(Page, RowFile(idx, 'on'), x, y, idx);
  RowOffImg[idx] := NewImg(Page, RowFile(idx, 'off'), x, y, idx);
  RowOnImg[idx].SetBounds(x, y, w, h);
  RowOffImg[idx].SetBounds(x, y, w, h);

  RowOn[idx] := initOn;
  RowClickable[idx] := clickable;
  RowOnImg[idx].Visible := initOn;
  RowOffImg[idx].Visible := not initOn;

  if clickable then
  begin
    RowOnImg[idx].Cursor := crHandPoint;
    RowOffImg[idx].Cursor := crHandPoint;
    RowOnImg[idx].OnClick := @OnRowClick;
    RowOffImg[idx].OnClick := @OnRowClick;
  end;
end;

{ 必选行只有一张图（dim 状态），不可点击 }
procedure MakeFixedRow(Page: TNewNotebookPage; idx: Integer; x, y: Integer);
var
  w, h: Integer;
begin
  w := RowPx(508);
  h := RowPx(ROW_H);
  RowOnImg[idx] := NewImg(Page, RowFile(idx, 'dim'), x, y, idx);
  RowOnImg[idx].SetBounds(x, y, w, h);
  RowOffImg[idx] := nil;
  RowOn[idx] := True;
  RowClickable[idx] := False;
end;

{ 刷新一行：切换两张图的可见性 }
procedure ShowRow(idx: Integer);
begin
  if RowOnImg[idx] = nil then Exit;
  RowOnImg[idx].Visible := RowOn[idx];
  if RowOffImg[idx] <> nil then
    RowOffImg[idx].Visible := not RowOn[idx];
  if RowOnImg[idx].Visible then
    RowOnImg[idx].BringToFront
  else if RowOffImg[idx] <> nil then
    RowOffImg[idx].BringToFront;
end;

{ 把自绘状态写回原生控件（真正决定安装行为的仍是原生控件） }
procedure SyncNative(idx: Integer);
begin
  case idx of
    RK_COMP_DOCS:
      ListSetChecked(WizardForm.ComponentsList, 1, RowOn[idx]);
    RK_TASK_DESKTOP:
      ListSetChecked(WizardForm.TasksList, 1, RowOn[idx]);
    RK_TASK_AUTOSTART:
      ListSetChecked(WizardForm.TasksList, 3, RowOn[idx]);
    RK_NOICONS:
      WizardForm.NoIconsCheck.Checked := RowOn[idx];
    RK_RUN_APP:
      ListSetChecked(WizardForm.RunList, 0, RowOn[idx]);
  end;
end;

{ 磁盘空间提示：按「使用说明与许可协议」是否勾选做 0.1 MB 的加减 }
function AdjustDiskCaption(const cap: String; deltaTenths: Integer): String;
var
  i, n, j, v: Integer;
  num, digits, newNum: String;
  hasDot: Boolean;
begin
  Result := cap;
  n := Length(cap);
  num := '';
  i := 1;
  while i <= n do
  begin
    if (cap[i] >= '0') and (cap[i] <= '9') then
    begin
      hasDot := False;
      while i <= n do
      begin
        if (cap[i] >= '0') and (cap[i] <= '9') then
        begin
          num := num + cap[i];
          i := i + 1;
        end
        else if (cap[i] = '.') and (not hasDot) then
        begin
          hasDot := True;
          num := num + '.';
          i := i + 1;
        end
        else
          Break;
      end;
      Break;
    end;
    i := i + 1;
  end;
  if num = '' then Exit;

  digits := '';
  for j := 1 to Length(num) do
    if num[j] <> '.' then digits := digits + num[j];
  if digits = '' then Exit;

  v := StrToInt(digits);
  if Pos('.', num) = 0 then v := v * 10;
  v := v + deltaTenths;
  if v < 0 then v := 0;
  newNum := IntToStr(v div 10) + '.' + IntToStr(v mod 10);

  StringChangeEx(Result, num, newNum, True);
end;

procedure UpdateDiskLabel();
begin
  if DiskCapOn = '' then Exit;
  if RowOn[RK_COMP_DOCS] then
    WizardForm.ComponentsDiskSpaceLabel.Caption := DiskCapOn
  else
    WizardForm.ComponentsDiskSpaceLabel.Caption := DiskCapOff;
end;

{ 点击整行：翻转状态、换图、同步原生控件 }
procedure OnRowClick(Sender: TObject);
var
  idx: Integer;
begin
  idx := TComponent(Sender).Tag;
  if (idx < 0) or (idx >= RK_COUNT) then Exit;
  if not RowClickable[idx] then Exit;

  { 许可页：两行互斥单选 }
  if (idx = RK_LIC_YES) or (idx = RK_LIC_NO) then
  begin
    RowOn[RK_LIC_YES] := (idx = RK_LIC_YES);
    RowOn[RK_LIC_NO]  := (idx = RK_LIC_NO);
    ShowRow(RK_LIC_YES);
    ShowRow(RK_LIC_NO);
    { 原生单选框被隐藏，但 Next 按钮的可用性仍取决于它，这里同步过去 }
    if RowOn[RK_LIC_YES] then
      WizardForm.LicenseAcceptedRadio.Checked := True
    else
      WizardForm.LicenseNotAcceptedRadio.Checked := True;
    Exit;
  end;

  RowOn[idx] := not RowOn[idx];
  ShowRow(idx);
  SyncNative(idx);
  if idx = RK_COMP_DOCS then
    UpdateDiskLabel();
end;

{ ================= 各页自绘布局 ================= }

procedure BuildComponentsPage();
var
  page: TNewNotebookPage;
  x, y, gap, h: Integer;
begin
  page := WizardForm.SelectComponentsPage;
  x := WizardForm.ComponentsList.Left;
  y := WizardForm.ComponentsList.Top;
  gap := ScaleY(8);
  h := RowPx(ROW_H);

  MakeFixedRow(page, RK_COMP_MAIN, x, y);
  y := y + h + gap;
  MakeRow(page, RK_COMP_DOCS, x, y, True, True);

  { 磁盘提示跟在卡片下方，别掉到页面底部孤零零的 }
  WizardForm.ComponentsDiskSpaceLabel.Top := y + h + ScaleY(14);
  WizardForm.ComponentsList.Visible := False;
end;

procedure BuildTasksPage();
var
  page: TNewNotebookPage;
  x, y, gap, h, hh: Integer;
begin
  page := WizardForm.SelectTasksPage;
  x := WizardForm.TasksList.Left;
  y := WizardForm.TasksList.Top;
  gap := ScaleY(8);
  h := RowPx(ROW_H);
  hh := RowPx(26);

  NewHdr(page, 'shortcuts', x, y);
  y := y + hh + ScaleY(4);
  MakeRow(page, RK_TASK_DESKTOP, x, y, True, True);

  y := y + h + gap;
  NewHdr(page, 'other', x, y);
  y := y + hh + ScaleY(4);
  MakeRow(page, RK_TASK_AUTOSTART, x, y, False, True);

  WizardForm.TasksList.Visible := False;
end;

procedure BuildLicensePage();
var
  page: TNewNotebookPage;
  x, y, gap, h, need: Integer;
begin
  page := WizardForm.LicensePage;
  x := WizardForm.LicenseAcceptedRadio.Left;
  gap := ScaleY(8);
  h := RowPx(ROW_H);
  need := h * 2 + gap;

  { 压缩协议正文框，为下方两行圆形单选让出位置 }
  WizardForm.LicenseMemo.Height := WizardForm.LicenseMemo.Height - need - ScaleY(6);
  y := WizardForm.LicenseMemo.Top + WizardForm.LicenseMemo.Height + ScaleY(10);

  MakeRow(page, RK_LIC_YES, x, y, False, True);
  y := y + h + gap;
  MakeRow(page, RK_LIC_NO, x, y, True, True);

  WizardForm.LicenseAcceptedRadio.Visible := False;
  WizardForm.LicenseNotAcceptedRadio.Visible := False;
end;

procedure BuildGroupPage();
var
  page: TNewNotebookPage;
  x, y, h, bottom: Integer;
begin
  page := WizardForm.SelectProgramGroupPage;
  h := RowPx(ROW_H);
  x := WizardForm.NoIconsCheck.Left;
  bottom := WizardForm.NoIconsCheck.Top + WizardForm.NoIconsCheck.Height;
  y := bottom - h;
  if y < 0 then y := 0;

  MakeRow(page, RK_NOICONS, x, y, False, True);
  WizardForm.NoIconsCheck.Visible := False;
end;

procedure BuildFinishedPage();
var
  page: TNewNotebookPage;
  x, y: Integer;
begin
  page := WizardForm.FinishedPage;
  x := WizardForm.RunList.Left;
  y := WizardForm.RunList.Top;

  MakeRow(page, RK_RUN_APP, x, y, True, True);
  WizardForm.RunList.Visible := False;
end;

{ 重新摆放一行（尺寸保持不变） }
procedure PlaceRow(idx: Integer; x, y: Integer);
var
  w, h: Integer;
begin
  if RowOnImg[idx] = nil then Exit;
  w := RowPx(508);
  if idx = RK_RUN_APP then w := RowPx(355);
  h := RowPx(ROW_H);
  RowOnImg[idx].SetBounds(x, y, w, h);
  if RowOffImg[idx] <> nil then
    RowOffImg[idx].SetBounds(x, y, w, h);
end;

{ 完成页勾选行定位：
   Inno 在 InitializeWizard 阶段还没有按实际文字量排版说明文字，当时取到的 RunList.Top
   偏上，勾选行会紧贴说明文字（只剩几像素），而下方留出大片空白，看起来「过于靠上」。
   进入完成页时，把勾选行放到「说明文字底边 ~ 页面底边」之间的正中位置，
   上下留白相等，不再头重脚轻。 }
procedure LayoutFinishedRow();
var
  labelBottom, pageBottom, rowH, top: Integer;
begin
  if RowOnImg[RK_RUN_APP] = nil then Exit;

  labelBottom := WizardForm.FinishedLabel.Top + WizardForm.FinishedLabel.Height;
  pageBottom := WizardForm.FinishedPage.Top + WizardForm.FinishedPage.Height;
  rowH := RowPx(ROW_H);

  top := labelBottom + (pageBottom - labelBottom - rowH) div 2;
  { 保底：离说明文字至少留一行间距，页面特别矮时也不贴字 }
  if top < labelBottom + ScaleY(16) then
    top := labelBottom + ScaleY(16);

  PlaceRow(RK_RUN_APP, WizardForm.RunList.Left, top);
end;

{ 安装类型下拉框切换后，原生列表被改，自绘行要跟着刷新 }
{ 安全读取原生列表第 idx 项：静默安装时部分列表可能为空，避免 List index out of bounds }
function ListChecked(L: TNewCheckListBox; idx: Integer): Boolean;
begin
  Result := False;
  if (L <> nil) and (idx >= 0) and (idx < L.Items.Count) then
    Result := L.Checked[idx];
end;

{ 安全写入原生列表第 idx 项：同上，空列表时直接忽略 }
procedure ListSetChecked(L: TNewCheckListBox; idx: Integer; v: Boolean);
begin
  if (L <> nil) and (idx >= 0) and (idx < L.Items.Count) then
    L.Checked[idx] := v;
end;

procedure OnTypesChange(Sender: TObject);
begin
  if OldComboChange <> nil then
    OldComboChange(Sender);
  if not UiReady then Exit;
  RowOn[RK_COMP_DOCS] := ListChecked(WizardForm.ComponentsList, 1);
  ShowRow(RK_COMP_DOCS);
  UpdateDiskLabel();
end;

{ ================= Inno 事件 ================= }

{ 检测 Microsoft Edge WebView2 Runtime 是否已安装 }
function HasWebView2(): Boolean;
var
  v: String;
begin
  Result := True;
  if RegQueryStringValue(HKEY_LOCAL_MACHINE, 'SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\' + WebView2ClientKey, 'pv', v) then
    if (v <> '') and (v <> '0.0.0.0') then Exit;
  if RegQueryStringValue(HKEY_LOCAL_MACHINE, 'SOFTWARE\Microsoft\EdgeUpdate\Clients\' + WebView2ClientKey, 'pv', v) then
    if (v <> '') and (v <> '0.0.0.0') then Exit;
  if RegQueryStringValue(HKEY_CURRENT_USER, 'Software\Microsoft\EdgeUpdate\Clients\' + WebView2ClientKey, 'pv', v) then
    if (v <> '') and (v <> '0.0.0.0') then Exit;
  Result := False;
end;

{ 初始化：把右上角品牌小图的垂直中心下移到窗口高度的 1/6 处（原来贴着顶边，显得头重脚轻） }
procedure InitializeWizard();
var
  formH, borderW, clientTop, cy, top, delta: Integer;
begin
  formH := WizardForm.Height;
  { 客户区顶端相对窗口顶端的偏移 = 总高度差 - 下边框厚度（下边框厚度 = 左右边框厚度） }
  borderW := (WizardForm.Width - WizardForm.ClientWidth) div 2;
  clientTop := (formH - WizardForm.ClientHeight) - borderW;
  { 目标：小图中心落在窗口高度 1/6 处，换算到客户区坐标再减半个图高 }
  cy := (formH div 6) - clientTop;
  top := cy - (WizardForm.WizardSmallBitmapImage.Height div 2);
  if top < 0 then
    top := 0;
  delta := top - WizardForm.WizardSmallBitmapImage.Top;
  if delta > 0 then
  begin
    { 小图下移后超出标题面板，面板与下方内容整体让出同样的高度，避免被裁切 }
    WizardForm.WizardSmallBitmapImage.Top := top;
    WizardForm.MainPanel.Height := WizardForm.MainPanel.Height + delta;
    WizardForm.Bevel1.Top := WizardForm.Bevel1.Top + delta;
    WizardForm.InnerNotebook.Top := WizardForm.InnerNotebook.Top + delta;
    WizardForm.InnerNotebook.Height := WizardForm.InnerNotebook.Height - delta;
  end;

  { ---- 自绘圆形勾选行 ---- }
  UiReady := False;
  RowScale := NearestScale();
  RowTheme := ThemeTag();
  SetArrayLength(RowOffImg, RK_COUNT);
  SetArrayLength(RowOnImg, RK_COUNT);
  SetArrayLength(RowOn, RK_COUNT);
  SetArrayLength(RowClickable, RK_COUNT);

  { 磁盘提示的基准文案延迟到首次进入组件页时再取（此处的标签尚未按当前选择刷新） }
  DiskCapOn := '';
  DiskCapOff := '';

  ExtractTemporaryFiles('*.png');

  BuildComponentsPage();
  BuildTasksPage();
  BuildLicensePage();
  BuildGroupPage();
  BuildFinishedPage();

  OldComboChange := WizardForm.TypesCombo.OnChange;
  WizardForm.TypesCombo.OnChange := @OnTypesChange;
  UiReady := True;
end;

{ 换页时把原生控件的真实状态同步回自绘行（安装类型切换、返回上一页等场景）。
  注意：Inno 每次进入页面都会把原生列表重新显示出来，所以这里必须再隐藏一次。 }
procedure CurPageChanged(CurPageID: Integer);
begin
  if not UiReady then Exit;

  if CurPageID = wpSelectComponents then
  begin
    WizardForm.ComponentsList.Visible := False;
    RowOn[RK_COMP_DOCS] := ListChecked(WizardForm.ComponentsList, 1);
    { 基准文案要在首次进入本页时取：InitializeWizard 阶段标签还没按当前选择刷新 }
    if (DiskCapOn = '') and RowOn[RK_COMP_DOCS] then
    begin
      DiskCapOn := WizardForm.ComponentsDiskSpaceLabel.Caption;
      DiskCapOff := AdjustDiskCaption(DiskCapOn, -1);
    end;
    ShowRow(RK_COMP_DOCS);
    UpdateDiskLabel();
  end
  else if CurPageID = wpSelectTasks then
  begin
    WizardForm.TasksList.Visible := False;
    RowOn[RK_TASK_DESKTOP] := ListChecked(WizardForm.TasksList, 1);
    RowOn[RK_TASK_AUTOSTART] := ListChecked(WizardForm.TasksList, 3);
    ShowRow(RK_TASK_DESKTOP);
    ShowRow(RK_TASK_AUTOSTART);
  end
  else if CurPageID = wpLicense then
  begin
    WizardForm.LicenseAcceptedRadio.Visible := False;
    WizardForm.LicenseNotAcceptedRadio.Visible := False;
    RowOn[RK_LIC_YES] := WizardForm.LicenseAcceptedRadio.Checked;
    RowOn[RK_LIC_NO] := WizardForm.LicenseNotAcceptedRadio.Checked;
    ShowRow(RK_LIC_YES);
    ShowRow(RK_LIC_NO);
  end
  else if CurPageID = wpSelectProgramGroup then
  begin
    WizardForm.NoIconsCheck.Visible := False;
    RowOn[RK_NOICONS] := WizardForm.NoIconsCheck.Checked;
    ShowRow(RK_NOICONS);
  end
  else if CurPageID = wpFinished then
  begin
    WizardForm.RunList.Visible := False;
    LayoutFinishedRow();
    RowOn[RK_RUN_APP] := ListChecked(WizardForm.RunList, 0);
    ShowRow(RK_RUN_APP);
  end;
end;

function NextButtonClick(CurPageID: Integer): Boolean;
var
  dir: String;
begin
  Result := True;

  { 许可页：把自绘单选的结果同步给原生单选框（Next 是否可用取决于它） }
  if CurPageID = wpLicense then
  begin
    if RowOn[RK_LIC_YES] then
      WizardForm.LicenseAcceptedRadio.Checked := True
    else
      WizardForm.LicenseNotAcceptedRadio.Checked := True;
  end;

  { 目录页：不允许直接装到磁盘根目录，并给出建议路径 }
  if CurPageID = wpSelectDir then
  begin
    dir := WizardDirValue;
    if CompareText(dir, AddBackslash(ExtractFileDrive(dir))) = 0 then
    begin
      MsgBox('请不要直接安装到磁盘根目录。' + #13#10 + #13#10 +
             '建议使用类似 D:\Programs\CodeHub 的路径，然后点击“下一步”。', mbError, MB_OK);
      Result := False;
      Exit;
    end;
    if Length(dir) > 120 then
    begin
      MsgBox('安装路径过长，请选择更短的路径（建议不超过 120 个字符）。', mbError, MB_OK);
      Result := False;
      Exit;
    end;
  end;

  { 准备安装页：运行环境检查（WebView2），用户可选择继续 }
  if CurPageID = wpReady then
  begin
    if (not WizardSilent) and (not HasWebView2()) then
    begin
      if MsgBox('未检测到 Microsoft Edge WebView2 Runtime。' + #13#10 + #13#10 +
                'CodeHub 需要该运行环境才能显示界面。Windows 11 通常已内置；' + #13#10 +
                '若安装后无法启动，请先安装 Microsoft Edge WebView2 Runtime。' + #13#10 + #13#10 +
                '是否仍要继续安装？', mbConfirmation, MB_YESNO) = IDNO then
      begin
        Result := False;
        Exit;
      end;
    end;
  end;
end;

{ 准备安装页摘要：加一句品牌抬头与说明。
  Memo*Info 各段自身已带结尾换行，直接拼接即可；段与段之间补一个空行更透气。 }
function UpdateReadyMemo(Space, NewLine, MemoUserInfoInfo, MemoDirInfo, MemoTypeInfo,
  MemoComponentsInfo, MemoGroupInfo, MemoTasksInfo: String): String;
begin
  Result := 'CodeHub 编程学习 {#AppVersion} · 安装摘要' + NewLine + NewLine;
  if MemoDirInfo <> '' then
    Result := Result + MemoDirInfo + NewLine;
  if MemoTypeInfo <> '' then
    Result := Result + MemoTypeInfo + NewLine;
  if MemoComponentsInfo <> '' then
    Result := Result + MemoComponentsInfo + NewLine;
  if MemoGroupInfo <> '' then
    Result := Result + MemoGroupInfo + NewLine;
  if MemoTasksInfo <> '' then
    Result := Result + MemoTasksInfo + NewLine;
  Result := Result + '点击“立即安装”开始复制文件，通常只需几秒钟。';
end;

{ 卸载：询问是否保留学习数据（默认保留，静默卸载时自动保留） }
procedure CurUninstallStepChanged(CurUninstallStep: TUninstallStep);
var
  dataDir: String;
begin
  if CurUninstallStep = usUninstall then
  begin
    dataDir := ExpandConstant('{userappdata}\CodeHub');
    if DirExists(dataDir) then
    begin
      if SuppressibleMsgBox('是否同时删除 CodeHub 的学习数据？' + #13#10 + #13#10 +
                            '选择“是”：删除本机全部学习进度、积分、头像与皮肤设置（不可恢复）。' + #13#10 +
                            '选择“否”：保留这些数据，重新安装后可继续使用。',
                            mbConfirmation, MB_YESNO, IDNO) = IDYES then
        DelTree(dataDir, True, True, True);
    end;
  end;
end;
