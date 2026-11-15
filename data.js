/* Pure data model; deliberately usable without a server or module loader. */
(function () {
  'use strict';
  const MODES = ['tasks', 'exams'];
  const MAX_BYTES = 5 * 1024 * 1024;
  function byteLength(value) {
    let size=0;
    for(const char of value) {const point=char.codePointAt(0);size+=point>0xffff?4:point>0x7ff?3:point>0x7f?2:1;}
    return size;
  }
  const START_CATALOG = {
    "tasks": {
      "groups": [
        {
          "id": "topic-DBR",
          "name": "Deckungsbeitragsrechnung"
        },
        {
          "id": "topic-PKR",
          "name": "Plankostenrechnung"
        },
        {
          "id": "topic-GKZ",
          "name": "Gemeinkostenzuschlagsrechnung"
        },
        {
          "id": "topic-MSZ",
          "name": "Maschinenstundensatzrechnung"
        },
        {
          "id": "topic-BilAn",
          "name": "Bilanzansatz"
        },
        {
          "id": "topic-MBLBR",
          "name": "Lagerbestandsrechnung"
        },
        {
          "id": "topic-BR",
          "name": "Bedarfsrechnung"
        },
        {
          "id": "topic-KW",
          "name": "Kapazitätswirtschaft"
        },
        {
          "id": "topic-AF",
          "name": "Außenfinanzierung"
        },
        {
          "id": "topic-KVR",
          "name": "Kostenvergleichsrechnung"
        },
        {
          "id": "topic-DIR",
          "name": "Dynamische Investitionsrechnung"
        },
        {
          "id": "id-490983d5-11a6-425c-bf75-d65fd688c143",
          "name": "Liste der Schande"
        }
      ],
      "entries": [
        {
          "id": "task-DBR-1",
          "groupId": "topic-DBR",
          "title": "DBR-1"
        },
        {
          "id": "task-DBR-2",
          "groupId": "topic-DBR",
          "title": "DBR-2"
        },
        {
          "id": "task-DBR-3",
          "groupId": "topic-DBR",
          "title": "DBR-3"
        },
        {
          "id": "task-DBR-4",
          "groupId": "topic-DBR",
          "title": "DBR-4"
        },
        {
          "id": "task-DBR-5",
          "groupId": "topic-DBR",
          "title": "DBR-5"
        },
        {
          "id": "task-DBR-6",
          "groupId": "topic-DBR",
          "title": "DBR-6"
        },
        {
          "id": "task-DBR-7",
          "groupId": "topic-DBR",
          "title": "DBR-7"
        },
        {
          "id": "task-DBR-8",
          "groupId": "topic-DBR",
          "title": "DBR-8"
        },
        {
          "id": "task-DBR-9",
          "groupId": "topic-DBR",
          "title": "DBR-9"
        },
        {
          "id": "task-DBR-10",
          "groupId": "topic-DBR",
          "title": "DBR-10"
        },
        {
          "id": "task-PKR-1",
          "groupId": "topic-PKR",
          "title": "PKR-1"
        },
        {
          "id": "task-PKR-2",
          "groupId": "topic-PKR",
          "title": "PKR-2"
        },
        {
          "id": "task-PKR-3",
          "groupId": "topic-PKR",
          "title": "PKR-3"
        },
        {
          "id": "task-PKR-4",
          "groupId": "topic-PKR",
          "title": "PKR-4"
        },
        {
          "id": "task-PKR-5",
          "groupId": "topic-PKR",
          "title": "PKR-5"
        },
        {
          "id": "task-PKR-6",
          "groupId": "topic-PKR",
          "title": "PKR-6"
        },
        {
          "id": "task-PKR-7",
          "groupId": "topic-PKR",
          "title": "PKR-7"
        },
        {
          "id": "task-PKR-8",
          "groupId": "topic-PKR",
          "title": "PKR-8"
        },
        {
          "id": "task-PKR-9",
          "groupId": "topic-PKR",
          "title": "PKR-9"
        },
        {
          "id": "task-PKR-10",
          "groupId": "topic-PKR",
          "title": "PKR-10"
        },
        {
          "id": "task-GKZ-1",
          "groupId": "topic-GKZ",
          "title": "GKZ-1"
        },
        {
          "id": "task-GKZ-2",
          "groupId": "topic-GKZ",
          "title": "GKZ-2"
        },
        {
          "id": "task-GKZ-3",
          "groupId": "topic-GKZ",
          "title": "GKZ-3"
        },
        {
          "id": "task-GKZ-4",
          "groupId": "topic-GKZ",
          "title": "GKZ-4"
        },
        {
          "id": "task-GKZ-5",
          "groupId": "topic-GKZ",
          "title": "GKZ-5"
        },
        {
          "id": "task-GKZ-6",
          "groupId": "topic-GKZ",
          "title": "GKZ-6"
        },
        {
          "id": "task-MSZ-1",
          "groupId": "topic-MSZ",
          "title": "MSZ-1"
        },
        {
          "id": "task-MSZ-2",
          "groupId": "topic-MSZ",
          "title": "MSZ-2"
        },
        {
          "id": "task-MSZ-3",
          "groupId": "topic-MSZ",
          "title": "MSZ-3"
        },
        {
          "id": "task-MSZ-4",
          "groupId": "topic-MSZ",
          "title": "MSZ-4"
        },
        {
          "id": "task-MSZ-5",
          "groupId": "topic-MSZ",
          "title": "MSZ-5"
        },
        {
          "id": "task-MSZ-6",
          "groupId": "topic-MSZ",
          "title": "MSZ-6"
        },
        {
          "id": "task-MSZ-7",
          "groupId": "topic-MSZ",
          "title": "MSZ-7"
        },
        {
          "id": "task-MSZ-8",
          "groupId": "topic-MSZ",
          "title": "MSZ-8"
        },
        {
          "id": "task-MSZ-9",
          "groupId": "topic-MSZ",
          "title": "MSZ-9"
        },
        {
          "id": "task-MSZ-10",
          "groupId": "topic-MSZ",
          "title": "MSZ-10"
        },
        {
          "id": "task-BilAn-1",
          "groupId": "topic-BilAn",
          "title": "BilAn-1"
        },
        {
          "id": "task-BilAn-2",
          "groupId": "topic-BilAn",
          "title": "BilAn-2"
        },
        {
          "id": "task-BilAn-3",
          "groupId": "topic-BilAn",
          "title": "BilAn-3"
        },
        {
          "id": "task-MBLBR-1",
          "groupId": "topic-MBLBR",
          "title": "MBLBR-1"
        },
        {
          "id": "task-MBLBR-2",
          "groupId": "topic-MBLBR",
          "title": "MBLBR-2"
        },
        {
          "id": "task-MBLBR-3",
          "groupId": "topic-MBLBR",
          "title": "MBLBR-3"
        },
        {
          "id": "task-MBLBR-4",
          "groupId": "topic-MBLBR",
          "title": "MBLBR-4"
        },
        {
          "id": "task-MBLBR-5",
          "groupId": "topic-MBLBR",
          "title": "MBLBR-5"
        },
        {
          "id": "task-MBLBR-6",
          "groupId": "topic-MBLBR",
          "title": "MBLBR-6"
        },
        {
          "id": "task-MBLBR-7",
          "groupId": "topic-MBLBR",
          "title": "MBLBR-7"
        },
        {
          "id": "task-BR-1",
          "groupId": "topic-BR",
          "title": "BR-1"
        },
        {
          "id": "task-BR-2",
          "groupId": "topic-BR",
          "title": "BR-2"
        },
        {
          "id": "task-BR-3",
          "groupId": "topic-BR",
          "title": "BR-3"
        },
        {
          "id": "task-KW-1",
          "groupId": "topic-KW",
          "title": "KW-1"
        },
        {
          "id": "task-KW-2",
          "groupId": "topic-KW",
          "title": "KW-2"
        },
        {
          "id": "task-KW-3",
          "groupId": "topic-KW",
          "title": "KW-3"
        },
        {
          "id": "task-AF-1",
          "groupId": "topic-AF",
          "title": "AF-1"
        },
        {
          "id": "task-AF-2",
          "groupId": "topic-AF",
          "title": "AF-2"
        },
        {
          "id": "task-AF-3",
          "groupId": "topic-AF",
          "title": "AF-3"
        },
        {
          "id": "task-AF-4",
          "groupId": "topic-AF",
          "title": "AF-4"
        },
        {
          "id": "task-AF-5",
          "groupId": "topic-AF",
          "title": "AF-5"
        },
        {
          "id": "task-KVR-1",
          "groupId": "topic-KVR",
          "title": "KVR-1"
        },
        {
          "id": "task-KVR-2",
          "groupId": "topic-KVR",
          "title": "KVR-2"
        },
        {
          "id": "task-KVR-3",
          "groupId": "topic-KVR",
          "title": "KVR-3"
        },
        {
          "id": "task-KVR-4",
          "groupId": "topic-KVR",
          "title": "KVR-4"
        },
        {
          "id": "task-KVR-5",
          "groupId": "topic-KVR",
          "title": "KVR-5"
        },
        {
          "id": "task-DIR-1",
          "groupId": "topic-DIR",
          "title": "DIR-1"
        },
        {
          "id": "task-DIR-2",
          "groupId": "topic-DIR",
          "title": "DIR-2"
        },
        {
          "id": "task-DIR-3",
          "groupId": "topic-DIR",
          "title": "DIR-3"
        },
        {
          "id": "task-DIR-4",
          "groupId": "topic-DIR",
          "title": "DIR-4"
        },
        {
          "id": "task-DIR-5",
          "groupId": "topic-DIR",
          "title": "DIR-5"
        },
        {
          "id": "task-DIR-6",
          "groupId": "topic-DIR",
          "title": "DIR-6"
        },
        {
          "id": "task-DIR-7",
          "groupId": "topic-DIR",
          "title": "DIR-7"
        },
        {
          "id": "task-DIR-8",
          "groupId": "topic-DIR",
          "title": "DIR-8"
        },
        {
          "id": "id-9f2620f1-3f2a-4291-8d41-9496bee18a33",
          "groupId": "topic-DBR",
          "title": "DBR-11"
        },
        {
          "id": "id-632432fa-7dc2-42c2-9d3b-d31233507f6a",
          "groupId": "topic-DBR",
          "title": "DBR-12"
        },
        {
          "id": "id-eb2f0756-ed54-4348-8788-d9d366ee9ad3",
          "groupId": "topic-DBR",
          "title": "DBR-13"
        },
        {
          "id": "id-2ecf40d2-f1f5-4e04-901c-238f42e7273d",
          "groupId": "topic-DBR",
          "title": "DBR-14"
        },
        {
          "id": "id-9030bf82-6fdc-45f7-bc05-4a6fabb11199",
          "groupId": "topic-DBR",
          "title": "DBR-15"
        },
        {
          "id": "id-d38de6ab-79f2-4fe0-a6d4-6772772de9f8",
          "groupId": "topic-DBR",
          "title": "DBR-16"
        },
        {
          "id": "id-bcd8db94-a2b7-4f54-80b0-6286188af2b5",
          "groupId": "topic-DBR",
          "title": "DBR-17"
        },
        {
          "id": "id-0ad1fff2-1dc8-48ff-8e4e-00bbd7867e23",
          "groupId": "topic-DBR",
          "title": "DBR-18"
        },
        {
          "id": "id-fcab6374-9e74-4c8b-9b7e-7db462d38f6d",
          "groupId": "topic-PKR",
          "title": "PKR-11"
        },
        {
          "id": "id-525fb0d7-17e9-4ed0-883b-4a9e992cf945",
          "groupId": "topic-PKR",
          "title": "PKR-12"
        },
        {
          "id": "id-dbf7d33d-3e6c-49a9-8d32-55a77bed5787",
          "groupId": "topic-PKR",
          "title": "PKR 13"
        },
        {
          "id": "id-87ed7cd6-ca5e-4091-b9f3-ae2d41d1086b",
          "groupId": "topic-PKR",
          "title": "PKR-14"
        },
        {
          "id": "id-c5a3d786-02d8-4eec-89d1-2085084587ef",
          "groupId": "topic-PKR",
          "title": "PKR-15"
        },
        {
          "id": "id-54c3292d-47f7-4513-b07c-a23778ccad23",
          "groupId": "topic-PKR",
          "title": "PKR-16"
        },
        {
          "id": "id-39804d15-b029-442c-838e-8d97fd1cee87",
          "groupId": "topic-PKR",
          "title": "PKR-17"
        },
        {
          "id": "id-0e0d8590-57ff-4139-880a-4fd0641dc97e",
          "groupId": "topic-PKR",
          "title": "PKR-18"
        },
        {
          "id": "id-0d61bf7c-5e95-43f8-b5b1-f0b8076f6d00",
          "groupId": "topic-GKZ",
          "title": "GKZ-7"
        },
        {
          "id": "id-ca9ded47-a9c6-4aa0-a345-8c7b2a7fb443",
          "groupId": "topic-GKZ",
          "title": "GKZ-8"
        },
        {
          "id": "id-21aeb1df-f4af-42ef-b0f4-803e76dda4a3",
          "groupId": "topic-GKZ",
          "title": "GKZ-9"
        },
        {
          "id": "id-cd6a0376-7e22-40e8-a09a-69523819eadc",
          "groupId": "topic-GKZ",
          "title": "GKZ-10"
        },
        {
          "id": "id-94e34767-ddb9-43e6-9403-a98e3afdf8d7",
          "groupId": "topic-AF",
          "title": "AF-6"
        },
        {
          "id": "id-541c9074-ce5b-411c-ad58-63556602fe5f",
          "groupId": "topic-AF",
          "title": "AF-7"
        },
        {
          "id": "id-d0f4dfb5-1862-4a69-b1f2-b318ab151fa3",
          "groupId": "topic-AF",
          "title": "AF-8"
        },
        {
          "id": "id-8eaefe74-82f1-4f4a-be8d-09c5dc43c4ca",
          "groupId": "topic-AF",
          "title": "AF-9"
        },
        {
          "id": "id-cac143ef-a66b-497e-8b0e-b0df1b0e2bc3",
          "groupId": "topic-AF",
          "title": "AF-10"
        },
        {
          "id": "id-13059999-5b92-4a5a-a8df-c8504dfae912",
          "groupId": "topic-AF",
          "title": "AF-11"
        },
        {
          "id": "id-7cf393d2-b4c1-4770-9ec7-451d75df43c1",
          "groupId": "topic-AF",
          "title": "AF-12"
        },
        {
          "id": "id-47b8b4bb-cf3d-4d21-92c0-5b9e33e20266",
          "groupId": "topic-AF",
          "title": "AF-13"
        },
        {
          "id": "id-4eb50faf-8566-4dc7-a6f7-29d14cb60100",
          "groupId": "topic-AF",
          "title": "AF-14"
        },
        {
          "id": "id-fd2d9aca-648e-4954-a13e-c85fb836dc4c",
          "groupId": "topic-AF",
          "title": "AF-15"
        },
        {
          "id": "id-0ad41f9e-7ce2-4880-a1b3-13335d7f2c62",
          "groupId": "topic-AF",
          "title": "AF-16"
        },
        {
          "id": "id-a82682df-9af1-4cef-a2ee-6543ecb8b023",
          "groupId": "topic-AF",
          "title": "AF-17"
        },
        {
          "id": "id-75328650-dc59-45b5-83f4-376b65340ac6",
          "groupId": "topic-AF",
          "title": "AF-18"
        },
        {
          "id": "id-cfdd7d31-6b3f-41ee-ac8a-5ef69f02884b",
          "groupId": "topic-AF",
          "title": "AF-19"
        },
        {
          "id": "id-c7548c3e-366d-497c-9199-3ba928ed27e7",
          "groupId": "topic-AF",
          "title": "AF-20"
        }
      ]
    },
    "exams": {
      "groups": [],
      "entries": []
    }
  };
  const fail = message => { throw new Error(message); };
  const clone = value => JSON.parse(JSON.stringify(value));
  const normalized = value => value.trim().toLocaleLowerCase('de');
  function object(value, fields, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) fail(`${label}: Objekt erwartet.`);
    if (Object.keys(value).length !== fields.length || fields.some(f => !Object.hasOwn(value,f))) fail(`${label}: Felder fehlen oder sind unbekannt.`);
  }
  function text(value, label, max = 250, optional = false) {
    if (typeof value !== 'string' || value.length > max || (!optional && !value.trim())) fail(`${label}: gültigen Text mit höchstens ${max} Zeichen eingeben.`);
  }
  function array(value, label, max = 10000) {
    if (!Array.isArray(value) || value.length > max) fail(`${label}: Liste mit höchstens ${max} Einträgen erwartet.`);
  }
  function validateState(s) {
    object(s,['format','version','mode','collections'],'Sicherung');
    if (s.format !== 'tbw-wuerfel' || s.version !== 1) fail('Unbekanntes Dateiformat oder nicht unterstützte Version.');
    if (!MODES.includes(s.mode)) fail('Ungültiger Würfelmodus.');
    object(s.collections, MODES, 'Bereiche');
    const ids = new Set();
    const id = value => { text(value,'ID',120); if (ids.has(value)) fail('Doppelte ID in der Sicherung.'); ids.add(value); };
    for (const mode of MODES) {
      const c = s.collections[mode];
      object(c,['groups','entries','selected','done','skipDone'],mode);
      for (const field of ['groups','entries','selected','done']) array(c[field],field);
      if (typeof c.skipDone !== 'boolean') fail('Ungültige Einstellung für erledigte Einträge.');
      const groupIds = new Set(), entryIds = new Set(), groupNames = new Set(), entryNames = new Set();
      for (const g of c.groups) {
        object(g,['id','name'],'Fach/Thema'); id(g.id); text(g.name,'Fach/Thema');
        const name = normalized(g.name); if (groupNames.has(name)) fail('Dieses Fach/Thema gibt es bereits.');
        groupNames.add(name); groupIds.add(g.id);
      }
      for (const e of c.entries) {
        object(e,mode === 'tasks' ? ['id','groupId','title'] : ['id','groupId','term','year','note'],'Eintrag');
        id(e.id); if (!groupIds.has(e.groupId)) fail('Ein Eintrag verweist auf ein unbekanntes Fach/Thema.');
        if (mode === 'tasks') text(e.title,'Aufgabenbezeichnung');
        else {
          text(e.term,'Prüfungstermin',80); text(e.note,'Zusatz',500,true);
          if (typeof e.year !== 'string' || !/^[1-9][0-9]{3}$/.test(e.year)) fail('Das Prüfungsjahr muss vierstellig sein (1000–9999).');
        }
        const name = JSON.stringify(mode === 'tasks' ? [e.groupId,normalized(e.title)] : [e.groupId,normalized(e.term),e.year,normalized(e.note)]);
        if (entryNames.has(name)) fail('Diesen Eintrag gibt es in diesem Fach/Thema bereits.');
        entryNames.add(name); entryIds.add(e.id);
      }
      for (const [field,allowed] of [['selected',groupIds],['done',entryIds]]) {
        const seen = new Set();
        for (const ref of c[field]) {
          if (!allowed.has(ref) || seen.has(ref)) fail(`Ungültige oder doppelte Referenz: ${field}.`);
          seen.add(ref);
        }
      }
    }
    // Bound the canonical export, not just the input file. Every accepted state
    // must also remain reloadable and restorable after JSON formatting.
    const canonical=JSON.stringify(s,null,2);
    if(canonical.length>MAX_BYTES || byteLength(canonical)>MAX_BYTES) fail('Der Datenbestand ist zu groß für eine wiederherstellbare Sicherung (maximal 5 MB). Bitte weniger Einträge oder kürzere Texte verwenden.');
    return s;
  }
  function createInitialState(legacyDone = []) {
    const empty = () => ({groups:[],entries:[],selected:[],done:[],skipDone:true});
    const s = {format:'tbw-wuerfel',version:1,mode:'tasks',collections:{tasks:empty(),exams:empty()}};
    const old = new Set(Array.isArray(legacyDone) ? legacyDone.filter(x=>typeof x==='string') : []);
    for (const mode of MODES) {
      const {groups, entries} = clone(START_CATALOG[mode]);
      const names = new Map(groups.map(group => [group.id, group.name]));
      s.collections[mode] = {
        groups,
        entries,
        selected: groups.map(group => group.id),
        done: mode === 'tasks' ? entries.filter(entry => old.has(names.get(entry.groupId) + '|' + entry.title)).map(entry => entry.id) : [],
        skipDone: true
      };
    }
    return validateState(s);
  }
  function collection(s, mode) { if (!MODES.includes(mode)) fail('Ungültiger Modus.'); return s.collections[mode]; }
  function change(s, mode, action) { const next = clone(s); action(collection(next,mode)); return validateState(next); }
  function getCandidates(s, mode) {
    const c=collection(s,mode), selected=new Set(c.selected), done=new Set(c.done);
    return c.entries.filter(e=>selected.has(e.groupId) && (!c.skipDone || !done.has(e.id)));
  }
  function editGroup(s,mode,group) {
    return change(s,mode,c=>{
      const value={id:group.id,name:typeof group.name==='string'?group.name.trim():group.name};
      const index=c.groups.findIndex(g=>g.id===group.id);
      if(index<0) { c.groups.push(value); c.selected.push(value.id); } else c.groups[index]=value;
    });
  }
  function editEntry(s,mode,entry) {
    return change(s,mode,c=>{
      const value=mode==='tasks'?{id:entry.id,groupId:entry.groupId,title:entry.title?.trim()}:
        {id:entry.id,groupId:entry.groupId,term:entry.term?.trim(),year:entry.year,note:entry.note?.trim()};
      const index=c.entries.findIndex(e=>e.id===entry.id);
      if(index<0) c.entries.push(value); else c.entries[index]=value;
    });
  }
  function removeGroup(s,mode,id) {
    return change(s,mode,c=>{
      if(c.entries.some(e=>e.groupId===id)) fail('Dieses Fach/Thema enthält noch Einträge. Diese zuerst löschen oder einem anderen Bereich zuordnen.');
      c.groups=c.groups.filter(g=>g.id!==id);c.selected=c.selected.filter(x=>x!==id);
    });
  }
  function removeEntry(s,mode,id) { return change(s,mode,c=>{c.entries=c.entries.filter(e=>e.id!==id);c.done=c.done.filter(x=>x!==id);}); }
  function setDone(s,mode,id,done) { return change(s,mode,c=>{c.done=c.done.filter(x=>x!==id);if(done)c.done.push(id);}); }
  function entryLabel(s,mode,e) {
    if(mode==='tasks') return e.title;
    const group=collection(s,mode).groups.find(g=>g.id===e.groupId);
    return `${group.name} – ${e.term} ${e.year}${e.note?' · '+e.note:''}`;
  }
  function choose(pool,lastId,random=Math.random) {
    if(!pool.length) return null;
    const filtered=pool.length>1?pool.filter(e=>e.id!==lastId):pool;
    return filtered[Math.floor(random()*filtered.length)];
  }
  function exportState(s) { return JSON.stringify(validateState(s),null,2); }
  function importState(json) {
    if(typeof json!=='string' || json.length>MAX_BYTES || byteLength(json)>MAX_BYTES) fail('Die Sicherung ist zu groß (maximal 5 MB).');
    let s; try { s=JSON.parse(json); } catch { fail('Die Datei enthält kein gültiges JSON.'); }
    return validateState(s);
  }
  globalThis.TBW={createInitialState,validateState,getCandidates,editGroup,editEntry,removeGroup,removeEntry,setDone,entryLabel,choose,exportState,importState};
})();
