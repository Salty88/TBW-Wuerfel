(function () {
  'use strict';
  const D=globalThis.TBW, $=id=>document.getElementById(id), STORE='tbw-wuerfel-v1', LEGACY='aufgaben-wuerfel-erledigt';
  const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const SAYINGS = [
    'Der Würfel hat entschieden. Der Lösungsweg gehört dir.',
    'Rechenweg vor Ergebnis. Die Punkte zählen mit.',
    'Erst den Auftrag lesen, dann den Taschenrechner wecken.',
    'Der Würfel hat geliefert. Jetzt bist du dran.',
    'Einmal tief durchatmen. Dann die gegebenen Werte sortieren.',
    'Dein Taschenrechner freut sich über klare Anweisungen.',
    'Heute Übung, morgen Routine.',
    'Einheiten im Blick behalten. Die retten manchmal den ganzen Ansatz.',
    'Wenn der Anfang hakt, skizziere erst den Lösungsweg.',
    'Der Würfel hat gewählt. Dein erster Schritt reicht fürs Anfangen.',
    'Auch kleine Rechenschritte bringen dich ans Ziel.',
    'Plan, Rechnung, Plausibilitätscheck. Los geht’s.'
  ];
  const CASES = {
    'fabrikhalle': [
      ['Industrie', 'Losgröße wählen', 'Eine Fabrik produziert auf Lager. Wie wirken sich größere Lose auf Rüstkosten und Lagerbestand aus?', 'Die Maschine ist gerüstet. Dein Lösungsweg hoffentlich auch.'],
      ['Industrie', 'Eigenfertigung oder Zukauf', 'Ein Zulieferer bietet ein Bauteil günstiger an. Welche Kosten und Risiken gehören in den Vergleich?', 'Das Angebot sieht gut aus. Der Haken hat sich nur noch nicht vorgestellt.']
    ],
    'kaufhaus': [
      ['Konsumgüter · Verkauf', 'Saisonware abverkaufen', 'Der Sommer ist vorbei, das Lager ist voll. Wie würdest du Preisnachlass und Marge abwägen?', 'Der Sommer ist vorbei. Die Restbestände haben den Kalender offenbar ignoriert.'],
      ['Angebot und Nachfrage', 'Knappes Angebot', 'Ein Lieferausfall verknappt ein beliebtes Produkt. Was passiert bei gleichbleibender Nachfrage mit Preis und Absatzmenge?', 'Das Regal ist leer. Die Begründung sollte es nicht sein.']
    ],
    'servicetheke': [
      ['Dienstleistung', 'Wartezeit senken', 'Ein Reparaturservice hat montags zu viele Aufträge. Wie würdest du Kapazitäten und Termine besser abstimmen?', 'Die Warteschlange hat Geduld bewiesen. Jetzt darfst du sie verkürzen.'],
      ['Dienstleistung · Verkauf', 'Servicepaket kalkulieren', 'Ein Betrieb will eine Wartungspauschale anbieten. Welche Kosten und welches Leistungsversprechen gehören in das Angebot?', '„Wird schon passen“ ist noch kein Preismodell.']
    ],
    'marktstand': [
      ['Konsumgüter · Angebot und Nachfrage', 'Nachfrage abschätzen', 'Ein Händler erhöht den Preis. Welche Informationen brauchst du, um die Wirkung auf Absatz und Umsatz abzuschätzen?', 'Der Preis ist gestiegen. Ob der Umsatz mitkommt, darfst du begründen.'],
      ['Verkauf · Marktrealisierung', 'Testverkauf auswerten', 'Ein neuer Snack wird vier Wochen in zwei Filialen getestet. Welche Ergebnisse würden für einen breiteren Vertrieb sprechen?', 'Zwei Filialen sind ein Test. Die Weltherrschaft kommt später.']
    ],
    'smarte-fabrik': [
      ['Industrie · Dienstleistung', 'Wartung vorausschauend planen', 'Sensoren melden ein erhöhtes Ausfallrisiko. Wann lohnt sich eine geplante Wartung gegenüber einem möglichen Stillstand?', 'Die Sensoren haben ihren Teil erledigt. Delegieren wird jetzt schwierig.'],
      ['Industrie · Marktrealisierung', 'Automatisierung im Pilotbetrieb', 'Eine flexible Fertigung soll Kleinserien wirtschaftlich machen. Mit welchen Kriterien bewertest du den Pilotbetrieb?', 'Der Roboter kann vieles. Den Business Case hat er dir überlassen.']
    ],
    'kreislaufmarkt': [
      ['Konsumgüter · Marktrealisierung', 'Mehrwegsystem testen', 'Ein Hersteller plant wiederbefüllbare Verpackungen. Wie würdest du Rücklauf, Nachfrage und Wirtschaftlichkeit testen?', 'Die Verpackung kommt vielleicht zurück. Deine Ausrede hoffentlich nicht.'],
      ['Verkauf · Angebot und Nachfrage', 'Gebrauchtmarkt einschätzen', 'Ein Anbieter verkauft aufgearbeitete Geräte. Wie könnten Preis, Garantie und Vertrauen die Nachfrage beeinflussen?', 'Das Produkt bekommt eine zweite Chance. Dein erster Ansatz darf ruhig gut sein.']
    ]
  };
  const VIEW_KEY = "tbw-view";
  const DEFAULT_VIEW = "servicetheke";
  let lastCase = {};
  let lastSaying = null;
  let state, storageBlocked=false, manage=false, current=null, last={tasks:null,exams:null}, rolling=null, pendingImport=null, confirmAction=null;
  const copy=s=>JSON.parse(JSON.stringify(s));
  const c=()=>state.collections[state.mode];
  const isExam=()=>state.mode==='exams';
  const noun=()=>isExam()?'Prüfung':'Aufgabe';
  const groupNoun=()=>isExam()?'Fach':'Themenfeld';
  function el(tag,text,className) { const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(className)node.className=className;return node; }
  function button(text,action,className='btn') {const b=el('button',text,className);b.type='button';b.onclick=action;return b;}
  function errorAt(id,error) {$(id).textContent=error.message||String(error);$(id).hidden=false;}
  function notify(text) {$('message').textContent=text;$('message').hidden=false;}
  function storageError(text) {$('storageWarning').textContent=text;$('storageWarning').hidden=false;document.querySelector('.local-badge').textContent='! Nicht dauerhaft gespeichert';}
  function save() {
    if(storageBlocked)return;
    try {localStorage.setItem(STORE,D.exportState(state));$('storageWarning').hidden=true;document.querySelector('.local-badge').textContent='● Lokal gespeichert';}
    catch {storageError('Deine Änderungen sind nur für diese Sitzung verfügbar: Der Browser konnte sie nicht speichern. Bitte exportiere jetzt eine Sicherung.');}
  }
  function load() {
    try {
      const groupDraftKey = 'tbw-group-draft-v1';
      const groupDraft = localStorage.getItem(groupDraftKey);
      if (groupDraft !== null) {
        try {
          state = D.validateState(JSON.parse(groupDraft).state);
        } catch {
          notify('Der frühere Gruppenentwurf konnte nicht gelesen werden. Der lokale Lernstand wird geladen.');
        }
        if (state) {
          try {
            localStorage.setItem(STORE, D.exportState(state));
            localStorage.removeItem(groupDraftKey);
          } catch {
            storageError('Der Browser konnte den früheren Gruppenentwurf nicht dauerhaft übernehmen. Bitte exportiere eine Sicherung.');
          }
          return;
        }
      }
      const raw=localStorage.getItem(STORE);
      if(raw!==null) {state=D.importState(raw);return;}
      let legacy=[];const old=localStorage.getItem(LEGACY);
      if(old!==null) {try {legacy=JSON.parse(old);} catch {notify('Der alte Erledigt-Status konnte nicht gelesen werden. Die ursprünglichen Daten bleiben erhalten.');}}
      state=D.createInitialState(legacy);save();
    } catch {
      state=D.createInitialState();storageBlocked=true;
      storageError('Gespeicherte Daten konnten nicht gelesen werden. Sie werden nicht überschrieben. Angezeigt wird ein vorläufiger Ausgangsstand; Änderungen bleiben nur in dieser Sitzung. Importiere eine gültige Sicherung zur Wiederherstellung.');
    }
  }
  function cancelRoll() {if(rolling!==null){clearInterval(rolling);rolling=null;}$('die').classList.remove('rolling');}
  function commit(next,{keepResult=false,replaceStorage=false}={}) {
    D.validateState(next);cancelRoll();state=next;
    if(!keepResult)current=null;
    if(replaceStorage)storageBlocked=false;
    save();render();
  }
  function update(action) {const next=copy(state);action(next.collections[next.mode]);commit(next);}
  function showDialog(id) {if(!$(id).open)$(id).showModal();}
  function closeDialog(id) {$(id).close();}
  function confirm(title,text,action) { $('confirmTitle').textContent=title;$('confirmText').textContent=text;confirmAction=action;showDialog('confirmDialog');$('confirmCancel').focus(); }
  function eyes(n) {[...$('die').children].forEach((p,i)=>p.classList.toggle('on',PIPS[n].includes(i)));}
  function resetResult() {
    $('casePrompt').hidden = true;
    $('resultGroup').textContent='';$('resultTitle').textContent='Bereit für die nächste Runde?';
    $('resultHint').textContent=!c().groups.length?`Lege zuerst ein ${groupNoun()} und eine ${noun()} an.`:
      !c().selected.length?'Wähle mindestens ein Themenfeld oder Fach aus.':
      !D.getCandidates(state,state.mode).length?'Keine offenen Einträge verfügbar. Passe die Auswahl an oder schließe Erledigte ein.':'Dein nächster Lernschritt ist nur einen Wurf entfernt.';
    $('markDone').hidden=true;
    $('doneAndNext').hidden=true;
  }
  function renderGroups() {
    const collection=c(),selected=new Set(collection.selected),done=new Set(collection.done),container=$('groups');container.replaceChildren();
    if(!collection.groups.length)container.append(el('p',isExam()?'Noch keine Fächer. Lege z. B. VWL an.':'Noch keine Themenfelder.','empty'));
    for(const g of collection.groups) {
      const entries=collection.entries.filter(e=>e.groupId===g.id),count=entries.filter(e=>done.has(e.id)).length;
      const label=el('label',undefined,'group-option'),input=el('input');input.type='checkbox';input.checked=selected.has(g.id);
      input.onchange=()=>{const focusId=g.id;update(c=>{c.selected=input.checked?[...c.selected,g.id]:c.selected.filter(id=>id!==g.id);});[...container.querySelectorAll('input')].find(i=>i.dataset.group===focusId)?.focus();};input.dataset.group=g.id;
      const name=el('span',g.name,'group-name'),numbers=el('span',`${count}/${entries.length}`,'group-count');numbers.title='Erledigt / insgesamt';label.append(input,name,numbers);container.append(label);
    }
    $('selectionCount').textContent=`${selected.size} / ${collection.groups.length}`;
  }
  function renderList() {
    const collection=c(),selected=new Set(collection.selected),done=new Set(collection.done);
    const visible=manage?collection.entries:collection.entries.filter(e=>selected.has(e.groupId));
    $('list').replaceChildren();
    for(const entry of visible) {
      const li=el('li',undefined,done.has(entry.id)?'done':''),label=el('label',undefined,'entry-label'),check=el('input');
      check.type='checkbox';check.checked=done.has(entry.id);check.setAttribute('aria-label',`${D.entryLabel(state,state.mode,entry)} erledigt`);
      check.onchange=()=>{const id=entry.id;commit(D.setDone(state,state.mode,id,check.checked),{keepResult:true});$('list').querySelector(`[data-entry="${CSS.escape(id)}"] input`)?.focus();};li.dataset.entry=entry.id;
      const text=el('span',undefined,'entry-copy');text.append(el('span',D.entryLabel(state,state.mode,entry),'entry-title'));
      if(!isExam())text.append(el('span',collection.groups.find(g=>g.id===entry.groupId).name,'entry-meta'));
      label.append(check,text);li.append(label);
      if(manage) {
        const actions=el('div',undefined,'row-actions');const edit=button('Bearbeiten',()=>openEntry(entry));edit.dataset.action='edit';edit.setAttribute('aria-label',`${D.entryLabel(state,state.mode,entry)} bearbeiten`);
        const remove=button('Löschen',()=>confirm(`${noun()} löschen?`,`${D.entryLabel(state,state.mode,entry)} wird mit dem zugehörigen Erledigt-Status entfernt.`,()=>{commit(D.removeEntry(state,state.mode,entry.id));notify('Eintrag gelöscht.');}),'btn danger');
        remove.setAttribute('aria-label',`${D.entryLabel(state,state.mode,entry)} löschen`);actions.append(edit,remove);li.append(actions);
      }
      $('list').append(li);
    }
    if(!visible.length)$('list').append(el('li',manage?`Keine ${isExam()?'Prüfungen':'Aufgaben'} vorhanden. Füge deinen ersten Eintrag hinzu.`:!collection.selected.length?'Keine Themen oder Fächer ausgewählt.':`Keine ${isExam()?'Prüfungen':'Aufgaben'} in deiner Auswahl vorhanden.`,'empty'));
    const n=visible.filter(e=>done.has(e.id)).length;
    $('progress').textContent=`${n} / ${visible.length} erledigt`;$('totalCount').textContent=`${collection.entries.length} insgesamt`;
    $('progressBar').max=visible.length||1;$('progressBar').value=n;
    $('reset').disabled=!collection.done.length;
  }
  function render() {
    $('modeTasks').setAttribute('aria-pressed',String(!isExam()));$('modeExams').setAttribute('aria-pressed',String(isExam()));
    $('selectionTitle').textContent=isExam()?'Deine Prüfungsfächer':'Deine Themenfelder';$('manageGroups').textContent=isExam()?'Fächer verwalten':'Themen verwalten';
    $('stageMode').textContent=isExam()?'DEINE NÄCHSTE PRÜFUNG':'DEINE NÄCHSTE AUFGABE';
    $('listTitle').textContent=isExam()?'Deine Prüfungen':'Deine Aufgaben';$('addEntry').textContent=`+ ${noun()} hinzufügen`;
    $('manageToggle').textContent=manage?'Bearbeitung beenden':'Liste bearbeiten';$('manageToggle').setAttribute('aria-pressed',String(manage));
    $('listHint').textContent=manage?'Alle Einträge – unabhängig von deiner Würfelauswahl.':'Einträge aus deinen ausgewählten Themenfeldern oder Fächern.';
    $('skipDone').checked=c().skipDone;
    const count=D.getCandidates(state,state.mode).length;
    const selected = new Set(c().selected);
    const done = new Set(c().done);
    const open = c().entries.filter(entry => selected.has(entry.groupId) && !done.has(entry.id)).length;
    $('poolCount').textContent = c().skipDone ? `${open} offen` : `${open} offen · ${count} im Würfeltopf`;
    $('rollCase').disabled = rolling !== null;
    $('casePrompt').hidden = true;
    $('roll').disabled=count===0||rolling!==null;$('addEntry').disabled=c().groups.length===0;
    $('selectAll').disabled=!c().groups.length;$('selectNone').disabled=!c().groups.length;
    renderGroups();renderList();
    if(current) {
      const entry=c().entries.find(e=>e.id===current);
      if(entry) {$('resultTitle').textContent=D.entryLabel(state,state.mode,entry);$('resultGroup').textContent=c().groups.find(g=>g.id===entry.groupId).name;$('markDone').hidden=c().done.includes(entry.id);$('doneAndNext').hidden=$('markDone').hidden || open<2;}
      else {current=null;resetResult();}
    } else resetResult();
  }
  function roll({focusNext = false, practiceCase = false} = {}) {
    const mode = state.mode;
    const candidates = D.getCandidates(state,mode);
    const done = new Set(c().done);
    const pool = focusNext ? candidates.filter(entry => !done.has(entry.id)) : candidates;
    const view = $('viewSelect').value;
    const cases = CASES[view];
    const caseIndex = lastCase[view] === undefined ? Math.floor(Math.random()*cases.length) : (lastCase[view]+1)%cases.length;
    const target = practiceCase ? cases[caseIndex] : D.choose(pool,last[mode]);
    if (!target || rolling !== null) return;
    current=null;$('markDone').hidden=true;$('doneAndNext').hidden=true;$('roll').disabled=true;$('die').classList.add('rolling');
    $('rollCase').disabled = true;
    $('casePrompt').hidden = true;
    $('resultGroup').textContent='Das Los entscheidet …';$('resultTitle').textContent='';$('resultHint').textContent='';
    const finish=()=>{
      cancelRoll();
      eyes(1+Math.floor(Math.random()*6));
      if (practiceCase) {
        lastCase[view] = caseIndex;
        render();
        $('stageMode').textContent = 'FALLAUFGABE';
        const [topic,title,task,line] = target;
        $('resultGroup').textContent = topic;
        $('resultTitle').textContent = title;
        $('casePrompt').textContent = task;
        $('casePrompt').hidden = false;
        $('resultHint').textContent = line;
        if (document.activeElement === document.body) $('rollCase').focus();
        return;
      }
      current=target.id;last[mode]=target.id;
      render();
      const sayings = SAYINGS.filter(saying => saying !== lastSaying);
      lastSaying = sayings[Math.floor(Math.random()*sayings.length)];
      $('resultHint').textContent = lastSaying;
      if (focusNext && document.activeElement === document.body) ($('doneAndNext').hidden ? $('roll') : $('doneAndNext')).focus();
    };
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return;}
    const start=Date.now();rolling=setInterval(()=>{eyes(1+Math.floor(Math.random()*6));if(Date.now()-start>=1100)finish();},80);
  }
  function resetGroupForm() {$('groupForm').reset();$('groupId').value='';$('groupNameLabel').textContent=isExam()?'Neues Prüfungsfach':'Neues Themenfeld';$('saveGroup').textContent='Hinzufügen';$('cancelGroupEdit').hidden=true;$('groupError').hidden=true;}
  function renderGroupManager() {
    $('groupList').replaceChildren();$('groupsDialogTitle').textContent=isExam()?'Prüfungsfächer verwalten':'Themen verwalten';
    for(const group of c().groups) {
      const li=el('li'),text=el('span',group.name),actions=el('div',undefined,'row-actions');
      const rename=button('Umbenennen',()=>{$('groupId').value=group.id;$('groupName').value=group.name;$('groupNameLabel').textContent=`${groupNoun()} umbenennen`;$('saveGroup').textContent='Speichern';$('cancelGroupEdit').hidden=false;$('groupError').hidden=true;$('groupName').focus();});rename.setAttribute('aria-label',`${group.name} umbenennen`);
      const remove=button('Löschen',()=>confirm(`${groupNoun()} löschen?`,`${group.name} wird entfernt.`,()=>{try{commit(D.removeGroup(state,state.mode,group.id));resetGroupForm();renderGroupManager();}catch(e){errorAt('groupError',e);}}),'btn danger');
      const used=c().entries.some(e=>e.groupId===group.id);remove.disabled=used;remove.title=used?'Enthält noch Einträge. Diese zuerst löschen oder einem anderen Bereich zuordnen.':'Leeren Bereich löschen';remove.setAttribute('aria-label',`${group.name} löschen`);
      actions.append(rename,remove);li.append(text,actions);$('groupList').append(li);
    }
    if(!c().groups.length)$('groupList').append(el('li','Noch keine Fächer vorhanden.','empty'));
  }
  function openEntry(entry=null) {
    const exam=isExam();$('entryForm').reset();$('entryError').hidden=true;$('entryId').value=entry?.id||'';
    $('entryDialogTitle').textContent=`${noun()} ${entry?'bearbeiten':'hinzufügen'}`;$('entryGroupLabel').textContent=groupNoun();
    $('taskFields').hidden=exam;$('examFields').hidden=!exam;$('entryTitle').required=!exam;$('entryTitle').disabled=exam;
    for(const id of ['entryTerm','entryYear','entryNote'])$(id).disabled=!exam;
    $('entryTerm').required=exam;$('entryYear').required=exam;
    $('entryGroup').replaceChildren();for(const g of c().groups){const opt=el('option',g.name);opt.value=g.id;$('entryGroup').append(opt);}
    $('entryGroup').value=entry?.groupId||c().selected[0]||c().groups[0]?.id||'';
    if(entry) {if(exam){$('entryTerm').value=entry.term;$('entryYear').value=entry.year;$('entryNote').value=entry.note;}else $('entryTitle').value=entry.title;}
    previewExam();showDialog('entryDialog');(exam?$('entryTerm'):$('entryTitle')).focus();
  }
  function previewExam() {
    const group=c().groups.find(g=>g.id===$('entryGroup').value);
    $('examPreview').textContent=`Vorschau: ${group?.name||'Fach'} – ${$('entryTerm').value||'Termin'} ${$('entryYear').value||'Jahr'}${$('entryNote').value?' · '+$('entryNote').value:''}`;
  }
  function id() {return 'id-'+crypto.randomUUID();}
  function download(content,filename) {
    const url=URL.createObjectURL(new Blob([content],{type:'application/json'})),a=el('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function exportData() {
    try {const now=new Date();const date=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');download(D.exportState(state),`tbw-wuerfel-${date}.json`);notify('Sicherungsdatei zum Herunterladen erstellt. Bewahre sie an einem sicheren Ort auf.');}
    catch(e){notify(e.message);}
  }
  async function readImport(file) {
    if(!file)return;
    try {
      if(file.size>5*1024*1024)throw Error('Die Datei ist zu groß (maximal 5 MB).');
      const candidate=D.importState(await file.text());pendingImport=candidate;
      const t=candidate.collections.tasks,x=candidate.collections.exams;
      $('importSummary').textContent=`${file.name}: ${t.entries.length} Aufgaben in ${t.groups.length} Themenfeldern und ${x.entries.length} Prüfungen in ${x.groups.length} Fächern. ${t.done.length+x.done.length} Einträge erledigt.`;
      $('importConsent').checked=false;$('confirmImport').disabled=true;$('importError').hidden=true;showDialog('importDialog');
    }catch(e){pendingImport=null;notify(`Import abgelehnt: ${e.message} Dein aktueller Datenbestand bleibt unverändert.`);}
    finally{$('importFile').value='';}
  }
  for(let i=0;i<9;i++)$('die').append(el('div',undefined,'pip'));eyes(5);
  for(const mode of ['tasks','exams'])$(mode==='tasks'?'modeTasks':'modeExams').onclick=()=>{
    if(state.mode===mode)return;const next=copy(state);next.mode=mode;manage=false;commit(next);
  };
  $('selectAll').onclick=()=>update(c=>{c.selected=c.groups.map(g=>g.id);});$('selectNone').onclick=()=>update(c=>{c.selected=[];});
  $('skipDone').onchange=e=>update(c=>{c.skipDone=e.target.checked;});$('roll').onclick=()=>roll();
  $('markDone').onclick=()=>{if(current){commit(D.setDone(state,state.mode,current,true),{keepResult:true});notify('Erledigt! Ein Lernschritt mehr geschafft.');}};
  $('doneAndNext').onclick = () => {
    if (!current || $('doneAndNext').hidden) return;
    commit(D.setDone(state,state.mode,current,true));
    roll({focusNext:true});
  };
  $('manageToggle').onclick=()=>{manage=!manage;renderList();render();};$('addEntry').onclick=()=>openEntry();
  $('manageGroups').onclick=()=>{resetGroupForm();renderGroupManager();showDialog('groupsDialog');};
  $('cancelGroupEdit').onclick=resetGroupForm;
  $('groupForm').onsubmit=e=>{e.preventDefault();try{commit(D.editGroup(state,state.mode,{id:$('groupId').value||id(),name:$('groupName').value}));resetGroupForm();renderGroupManager();$('groupName').focus();}catch(error){errorAt('groupError',error);}};
  $('entryForm').onsubmit=e=>{
    e.preventDefault();const entry={id:$('entryId').value||id(),groupId:$('entryGroup').value};
    if(isExam())Object.assign(entry,{term:$('entryTerm').value,year:$('entryYear').value,note:$('entryNote').value});else entry.title=$('entryTitle').value;
    try{commit(D.editEntry(state,state.mode,entry));closeDialog('entryDialog');notify(`${noun()} gespeichert.`);}catch(error){errorAt('entryError',error);}
  };
  for(const field of ['entryGroup','entryTerm','entryYear','entryNote'])$(field).addEventListener('input',previewExam);
  $('reset').onclick=()=>confirm('Fortschritt zurücksetzen?',`Alle ${isExam()?'Prüfungen':'Übungsaufgaben'} dieses Modus werden wieder offen markiert – auch außerhalb der aktuellen Auswahl. Inhalte bleiben erhalten.`,()=>{update(c=>{c.done=[];});notify('Fortschritt dieses Modus zurückgesetzt.');});
  $('confirmCancel').onclick=()=>closeDialog('confirmDialog');$('confirmOk').onclick=()=>{const action=confirmAction;confirmAction=null;closeDialog('confirmDialog');action?.();};
  $('export').onclick=exportData;$('backupBeforeImport').onclick=exportData;$('import').onclick=()=>$('importFile').click();$('importFile').onchange=e=>readImport(e.target.files[0]);
  $('importConsent').onchange=()=>$('confirmImport').disabled=!$('importConsent').checked;
  $('confirmImport').onclick=()=>{if(!pendingImport||!$('importConsent').checked)return;try{last={tasks:null,exams:null};manage=false;commit(pendingImport,{replaceStorage:true});pendingImport=null;closeDialog('importDialog');notify('Sicherung übernommen. Inhalte, Auswahl und Lernfortschritt wurden wiederhergestellt.');}catch(error){errorAt('importError',error);}};
  // A queued close event from an earlier dialog must not discard a newly opened import.
  $('importDialog').addEventListener('close',()=>{if(!$('importDialog').open)pendingImport=null;});
  for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>closeDialog(b.dataset.close);
  window.addEventListener('beforeunload',()=>cancelRoll());
  const viewSelect = $('viewSelect');
  function applyView(view) {
    viewSelect.value = view;
    document.documentElement.dataset.view = view;
  }
  let savedView;
  try { savedView = localStorage.getItem(VIEW_KEY); } catch {}
  applyView(Object.hasOwn(CASES,savedView) ? savedView : DEFAULT_VIEW);
  viewSelect.onchange = () => {
    applyView(viewSelect.value);
    try { localStorage.setItem(VIEW_KEY,viewSelect.value); } catch {}
    if (rolling !== null) cancelRoll();
    if (!$('casePrompt').hidden || $('rollCase').disabled) render();
  };
  $('rollCase').onclick = () => roll({practiceCase:true});
  load();render();
})();
