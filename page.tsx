
:root{
  --ink:#111111;
  --muted:#7b7772;
  --line:#e8e4df;
  --canvas:#faf9f7;
  --surface:#ffffff;
  --sand:#efe4d6;
  --sand-2:#f7efe6;
  --stone:#ddd9d5;
  --amber:#f0c66f;
  --danger:#a64a3d;
  --success:#3f7c45;
  --shadow:0 12px 34px rgba(35,28,22,.045);
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:var(--canvas);color:var(--ink)}
body{font-family:Arial,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
button,input,select{font:inherit}
button,a{cursor:pointer}
a{text-decoration:none;color:inherit}
.appShell{display:grid;grid-template-columns:220px minmax(0,1fr);min-height:100vh;direction:ltr}
.sidebar{direction:rtl;background:#fff;border-right:1px solid var(--line);padding:24px 14px 18px;display:flex;flex-direction:column;justify-content:space-between;position:sticky;top:0;height:100vh}
.logoBlock{display:flex;align-items:flex-start;gap:12px;padding:0 10px 30px}
.abitaLogo{font-size:43px;font-weight:900;letter-spacing:-.08em;line-height:.85}
.logoHebrew{font-weight:800;font-size:13px;line-height:1.2}
.mainNav{display:grid;gap:6px}
.navItem{display:flex;align-items:center;gap:14px;padding:14px 15px;border-radius:8px;font-weight:700;direction:ltr}
.navItem.active{background:#f1e8df}
.profileCard{display:grid;grid-template-columns:45px 1fr auto;align-items:center;gap:10px;padding:12px 8px;border-top:1px solid var(--line)}
.avatar{width:45px;height:45px;border-radius:50%;background:#20201f;color:#fff;display:grid;place-items:center;font-weight:900}
.profileCard strong,.profileCard span{display:block}
.profileCard span{font-size:11px;color:var(--muted);margin-top:3px}
.chevron{font-size:17px!important;color:#111!important}
.contentShell{direction:rtl;min-width:0}
.topBar{height:72px;display:flex;align-items:center;justify-content:space-between;padding:0 34px;background:rgba(250,249,247,.94);position:sticky;top:0;z-index:20;backdrop-filter:blur(16px)}
.topActions{display:flex;align-items:center;gap:22px}
.topAction{display:flex;align-items:center;gap:7px;border:0;background:transparent;color:#282624;position:relative}
.notification .badge{position:absolute;top:-9px;right:-6px;background:#111;color:#fff;border-radius:99px;font-size:9px;padding:2px 5px}
.page{padding:14px 34px 46px;max-width:1500px;margin:auto}
.pageTitleRow{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:22px}
.pageTitleRow h1{font-size:34px;margin:0 0 7px;letter-spacing:-.035em}
.pageTitleRow p{margin:0;color:var(--muted);font-size:13px}
.versionLabel{display:block;font-size:10px;letter-spacing:.13em;color:#9b7658;font-weight:900;margin-bottom:8px}
.surface{background:#fff;border:1px solid var(--line);border-radius:8px;box-shadow:var(--shadow)}
.blackButton,.outlineButton,.ghostButton{border-radius:5px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:800}
.blackButton{border:0;background:#111;color:#fff;padding:10px 14px}
.blackButton.large{padding:13px 17px}
.blackButton.full{width:100%}
.outlineButton,.ghostButton{background:#fff;border:1px solid var(--line);padding:10px 13px}
.kpiGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.kpiCard{background:#fff;border:1px solid var(--line);border-radius:8px;padding:16px;min-height:160px}
.iconCircle{width:40px;height:40px;border-radius:50%;background:var(--sand);display:grid;place-items:center}
.kpiCard strong{display:block;font-size:28px;margin:14px 0 5px}
.kpiCard>span{font-weight:700;font-size:13px}
.kpiCard small{margin-top:22px;display:flex;align-items:center;gap:5px;color:#5f5a55}
.dashboardColumns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.sectionHeader{display:flex;justify-content:space-between;align-items:center;padding:15px;border-bottom:1px solid var(--line)}
.sectionHeader h2{margin:0;font-size:17px}
.sectionHeader a{font-size:12px;display:flex;gap:5px;align-items:center}
.recommendationRow,.scheduleRow{display:grid;align-items:center;border-bottom:1px solid var(--line);padding:12px 15px}
.recommendationRow{grid-template-columns:40px 1fr auto;gap:10px}
.miniIcon{width:38px;height:38px;background:#f3eee8;border-radius:5px;display:grid;place-items:center}
.recommendationRow strong,.recommendationRow span,.scheduleRow strong,.scheduleRow span{display:block}
.recommendationRow div>span,.scheduleRow div>span{font-size:11px;color:var(--muted);margin-top:4px}
.scheduleRow{grid-template-columns:55px 1fr auto;gap:12px}
.timeBox{background:#f4f2ef;border-radius:4px;padding:8px;text-align:center;font-weight:900}
.teamTag{background:#f0e8df;border-radius:4px;padding:6px 8px;font-size:11px}
.dashboardJobs{margin-top:10px}
.compactJobGrid{display:grid;grid-template-columns:repeat(4,1fr)}
.compactJob{position:relative;display:flex;justify-content:space-between;gap:10px;padding:13px;border-left:1px solid var(--line)}
.compactJob>div span,.compactJob small{display:block;color:var(--muted);font-size:10px;margin-top:3px}
.compactJob .statusChip{margin-top:6px}
.teamLine{display:block;width:3px;min-height:36px;border-radius:5px}
.team-sand{background:#d7b785}.team-stone{background:#aaa39d}.team-amber{background:#e3a72f}
.jobsToolbar{display:grid;grid-template-columns:minmax(300px,1fr) 190px 240px 155px;gap:9px;margin-bottom:12px}
.searchField,.selectField{height:45px;background:#fff;border:1px solid var(--line);border-radius:6px;display:flex;align-items:center;gap:9px;padding:0 12px;color:var(--muted)}
.searchField input{border:0;outline:0;background:transparent;width:100%}
.selectField select{border:0;outline:0;background:transparent;width:100%;appearance:none;color:#262321}
.ghostButton{height:45px}
.jobsLayout{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:start}
.jobsLayout.drawerVisible{grid-template-columns:minmax(0,1fr) 330px}
.jobsTableSurface{overflow:hidden}
.tableMeta{height:62px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}
.tableMeta strong,.tableMeta span{display:block}
.tableMeta span{font-size:11px;color:var(--muted);margin-top:4px}
.iconOnly{border:0;background:transparent;width:34px;height:34px;display:grid;place-items:center}
.jobsTableHeader,.jobsTableRow{display:grid;grid-template-columns:1.55fr .8fr 1fr .7fr .75fr 22px;gap:12px;align-items:center}
.jobsTableHeader{padding:12px 16px;background:#faf9f7;color:#8a857f;font-size:11px;font-weight:800}
.jobsTableRow{width:100%;border:0;border-top:1px solid var(--line);background:#fff;padding:15px 16px;text-align:right}
.jobsTableRow:hover,.jobsTableRow.selected{background:#fbf6f0}
.jobsTableRow.selected{box-shadow:inset -3px 0 0 #111}
.customerCell,.locationCell,.teamCell{display:flex;align-items:center;gap:10px}
.customerCell strong,.customerCell span,.dateCell strong,.dateCell span,.locationCell strong,.locationCell span{display:block}
.customerCell>div span,.dateCell span,.locationCell span{font-size:10px;color:var(--muted);margin-top:4px}
.customerCell .teamLine{min-height:41px}
.teamDot{width:8px;height:8px;border-radius:50%}
.teamCell{font-size:12px}
.statusChip{display:inline-flex;justify-self:start;border-radius:4px;padding:6px 8px;font-size:10px;font-weight:900;white-space:nowrap}
.status-משובצת{background:#efe7dc;color:#5b4838}
.status-בדרך{background:#e8eef3;color:#4b6478}
.status-בביצוע{background:#eee3d4;color:#6d5034}
.status-ממתינה{background:#f5efdc;color:#806924}
.status-הושלמה{background:#e7f1e8;color:#47704c}
.status-דורשת\\ טיפול{background:#f6e5e1;color:#934b40}
.rowChevron{font-size:22px}
.emptyState{padding:70px 20px;display:grid;place-items:center;gap:8px;color:var(--muted)}
.jobDetailsPanel{padding:17px;position:sticky;top:84px}
.drawerHeader{display:flex;justify-content:space-between;align-items:flex-start}
.eyebrow{font-size:10px;color:#8e8173;font-weight:900}
.drawerHeader h2{font-size:25px;margin:5px 0 4px}
.drawerHeader p{margin:0;color:var(--muted);font-size:12px}
.drawerStatusRow{display:flex;justify-content:space-between;align-items:center;margin:15px 0;padding-bottom:15px;border-bottom:1px solid var(--line)}
.drawerStatusRow>span:last-child{font-size:11px;color:var(--muted)}
.detailGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.detailGrid>div{background:#faf9f7;border-radius:6px;padding:11px}
.detailGrid .full{grid-column:1/-1}
.detailGrid span,.detailGrid strong,.detailGrid small{display:block}
.detailGrid span{font-size:10px;color:var(--muted);margin-bottom:5px}
.detailGrid strong{font-size:12px}
.detailGrid strong svg{vertical-align:-3px;margin-left:5px}
.detailGrid small{font-size:10px;color:var(--muted);margin-top:4px}
.notesCard{margin-top:10px;border:1px solid var(--line);border-radius:6px;padding:12px}
.notesCard span{font-size:10px;color:var(--muted)}
.notesCard p{font-size:12px;line-height:1.55;margin:7px 0 0}
.filesBlock{margin-top:15px}
.blockTitle{display:flex;justify-content:space-between;margin-bottom:6px}
.blockTitle span{font-weight:800;font-size:12px}.blockTitle small{color:var(--muted)}
.fileRow{width:100%;display:grid;grid-template-columns:22px 1fr auto 12px;align-items:center;gap:7px;border:0;border-top:1px solid var(--line);background:#fff;padding:11px 2px;text-align:right}
.fileRow strong{font-size:11px}.fileRow i{font-style:normal;font-size:19px}
.drawerButtons{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}
.drawerButtons .full{grid-column:1/-1}
@media(max-width:1100px){
  .appShell{grid-template-columns:185px minmax(0,1fr)}
  .jobsToolbar{grid-template-columns:1fr 170px 200px}
  .jobsToolbar .ghostButton{display:none}
  .jobsLayout.drawerVisible{grid-template-columns:1fr}
  .jobDetailsPanel{position:static}
  .jobsTableHeader,.jobsTableRow{grid-template-columns:1.4fr .8fr 1fr .75fr 22px}
  .teamCell{display:none}
}
@media(max-width:760px){
  .appShell{display:block}
  .sidebar{display:none}
  .topBar{height:58px;padding:0 16px}
  .page{padding:10px 15px 35px}
  .jobsTitleRow{align-items:flex-start}
  .kpiGrid{grid-template-columns:1fr 1fr}
  .dashboardColumns{grid-template-columns:1fr}
  .compactJobGrid{grid-template-columns:1fr 1fr}
  .jobsToolbar{grid-template-columns:1fr 1fr}
  .searchField{grid-column:1/-1}
  .selectField.wide{display:none}
  .jobsTableHeader{display:none}
  .jobsTableRow{grid-template-columns:1fr auto;gap:10px}
  .jobsTableRow .dateCell,.jobsTableRow .locationCell,.jobsTableRow .teamCell,.jobsTableRow .rowChevron{display:none}
  .pageTitleRow h1{font-size:29px}
}
.team-muted{background:#d8d4cf}.jobsToolbarFinal{grid-template-columns:minmax(320px,1fr) 190px 190px 220px}.jobsTableHeader.final,.jobsTableRow.final{grid-template-columns:.7fr 1.15fr .8fr .75fr .8fr 1.25fr .85fr}.jobsTableRow.final{color:inherit}.jobsTableRow.final>span,.jobsTableRow.final>strong{font-size:12px}.locationSimple{display:flex;align-items:center;gap:6px}.workBadge{justify-self:start;border-radius:5px;padding:6px 9px;font-size:10px;font-weight:900}.type-התקנה{background:#efe7dc}.type-שירות{background:#e8eef3}.type-המשך-עבודה{background:#f2e9f4}.type-מדידה{background:#e7f1e8}.teamCell i{display:block;flex:0 0 auto}.formPage{max-width:1100px}.backLink{display:inline-flex;align-items:center;gap:6px;color:var(--muted);font-size:12px;margin-bottom:12px}.formLayout{display:grid;gap:12px}.formCard{padding:20px}.formCard h2,.detailSection h2{margin:0 0 16px;font-size:17px}.typeSelector{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.typeSelector button{border:1px solid var(--line);background:#fff;border-radius:7px;padding:14px;font-weight:800}.typeSelector button.active{background:#111;color:#fff;border-color:#111}.formGrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.formGrid label{display:grid;gap:7px;font-size:11px;font-weight:800;color:#5f5a55}.formGrid .full{grid-column:1/-1}.formGrid input,.formGrid select,.formGrid textarea{border:1px solid var(--line);border-radius:6px;background:#fff;padding:12px;outline:none}.uploadZone{width:100%;min-height:110px;border:1px dashed #cfc6bc;background:#faf8f5;border-radius:8px;display:flex;align-items:center;justify-content:center;gap:9px;font-weight:800}.formActions{display:flex;justify-content:flex-end;gap:8px}.jobHero{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:18px}.jobHero h1{font-size:34px;margin:5px 0}.jobHero p{display:flex;align-items:center;gap:6px;margin:0;color:var(--muted)}.heroActions{display:flex;align-items:center;gap:8px}.jobTabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-bottom:12px;overflow:auto}.jobTabs button{border:0;background:transparent;padding:13px 15px;font-weight:800;color:var(--muted);white-space:nowrap}.jobTabs button.active{color:#111;border-bottom:2px solid #111}.jobDetailsGrid{display:grid;grid-template-columns:1.2fr .8fr;gap:12px}.detailSection{padding:20px}.infoGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.infoGrid>div{background:#faf9f7;border-radius:6px;padding:12px}.infoGrid span,.infoGrid strong,.infoGrid small{display:block}.infoGrid span{font-size:10px;color:var(--muted);margin-bottom:5px}.infoGrid strong{font-size:12px}.infoGrid strong svg{vertical-align:-3px;margin-left:5px}.infoGrid small{font-size:10px;color:var(--muted);margin-top:4px}.sectionTitleRow{display:flex;justify-content:space-between}.sectionTitleRow p{font-size:11px;color:var(--muted);margin:4px 0 0}.reportReady,.reportPending{padding:18px;border-radius:8px;background:#f3f7f3;display:grid;gap:5px}.reportPending{background:#f7f4ef}.reportReady span,.reportPending span{font-size:11px;color:var(--muted)}.reportActions{display:flex;gap:8px;margin-top:12px}.docStats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.docStats div{background:#faf9f7;border-radius:7px;padding:14px;text-align:center}.docStats strong,.docStats span{display:block}.docStats strong{font-size:22px}.docStats span{font-size:10px;color:var(--muted);margin-top:5px}.followupSection p{font-size:12px;color:var(--muted);line-height:1.6}.followupSection>div{display:flex;gap:8px}.followupSection small{display:block;margin-top:14px;color:var(--muted)}
.status-ממתינה\ לשיבוץ{background:#f5efdc;color:#806924}
@media(max-width:1000px){.jobsToolbarFinal{grid-template-columns:1fr 1fr}.searchField{grid-column:1/-1}.jobsTableHeader.final,.jobsTableRow.final{grid-template-columns:.8fr 1.2fr .8fr .8fr 1.2fr .8fr}.jobsTableHeader.final span:nth-child(5),.jobsTableRow.final>span:nth-child(5){display:none}.jobDetailsGrid{grid-template-columns:1fr}}
@media(max-width:760px){.typeSelector{grid-template-columns:1fr 1fr}.formGrid{grid-template-columns:1fr}.formGrid .full{grid-column:auto}.jobsTableRow.final{grid-template-columns:1fr auto}.jobsTableRow.final>*:not(:nth-child(2)):not(:last-child){display:none}.jobHero{align-items:flex-start;gap:15px}.heroActions .outlineButton{display:none}.docStats{grid-template-columns:1fr 1fr}}
