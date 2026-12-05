import{a as e,A as t,b as s,i}from"./lit-element-BqsBd8Ys.js";import{a,b as n,l as o,r,c as l,D as c,n as d,d as h,f as p,s as u,g as m,h as b,j as _,C as g,m as $,p as f,k as y,R as v,o as x,E as w,q as k,u as S}from"./ksh-family-hub-card-CG6ALC-r.js";import{l as j,i as A,t as C}from"./data-CIkehvI9.js";import"./virtual_card-version-BmfIKdhp.js";const N=(e,t,s,i,a="")=>({id:e,emoji:t,name:s,months:i,hint:a}),P=[N("plant-potatoes","🥔","Plant potatoes",[9],"Planted now, they are ready around Christmas time"),N("sow-tomatoes","🍅","Sow tomato and capsicum seeds indoors",[9]),N("plant-tomatoes","🍅","Plant tomatoes outside",[10,11],"Once frosts are over (in New Zealand, around Labour Weekend)"),N("feed-citrus-sep","🍋","Feed the citrus trees",[9]),N("prune-citrus","✂️","Prune the citrus trees",[9,10],"After picking, once frosts have passed"),N("lawn-spring","🌱","Feed, sow or repair the lawn",[9,10]),N("trim-hedges-spring","🌳","Trim the hedges",[10,11]),N("slugs-aphids","🐌","Check for slugs and aphids",[10]),N("mulch","🍂","Mulch the gardens",[11],"Keeps the soil damp over summer"),N("service-mower","🚜","Service the lawnmower",[9]),N("smoke-alarms-spring","🔔","Test the smoke alarms",[9],"A good habit when the clocks change"),N("wash-outside","🪟","Wash windows, deck and paths",[10]),N("watering","💧","Check hoses and the watering system",[12]),N("tomato-care","🍅","Tie up, trim and feed the tomatoes",[12,1,2]),N("harvest-garlic","🧄","Harvest the garlic",[12,1],"Around the longest day"),N("feed-citrus-dec","🍋","Feed the citrus trees",[12]),N("deadhead","🌹","Remove spent roses and flowers",[12,1]),N("prune-stonefruit","🍑","Prune plum, peach and apricot trees",[1,2,3],"After harvest, on a dry day"),N("winter-veg","🥦","Plant winter vegetables",[2]),N("fire-safety","🔥","Clear dry grass and check fire rules",[12]),N("clean-bbq","🍖","Clean the barbecue",[12]),N("flea-treatment","🐾","Check the pets’ flea treatment",[1]),N("lawn-autumn","🌱","Sow or patch the lawn",[3,4]),N("trim-hedges-autumn","🌳","Trim the hedges again",[3]),N("feed-citrus-mar","🍋","Feed the citrus trees",[3]),N("spring-bulbs","🌷","Plant spring bulbs",[4,5]),N("broad-beans","🫘","Sow broad beans or a cover crop",[4,5]),N("rake-leaves","🍁","Rake leaves into the compost",[4,5]),N("gutters","🏠","Clear the gutters",[5]),N("chimney","🧹","Sweep the chimney",[3,4],"Before the fire is needed"),N("heatpump-filters","♨️","Clean the heat pump filters",[3]),N("smoke-alarms-autumn","🔔","Test the smoke alarms",[4],"A good habit when the clocks change"),N("copper-leaf-fall","🍎","Copper spray the fruit trees",[5],"As the leaves fall"),N("plant-garlic","🧄","Plant garlic",[6],"Around the shortest day"),N("plant-strawberries","🍓","Plant strawberries",[6,7]),N("bare-root","🌳","Plant bare-root fruit trees and roses",[6,7]),N("prune-apples","🍐","Prune apple and pear trees",[6,7,8],"While they are dormant"),N("prune-grapes","🍇","Prune the grapevines",[6,7]),N("prune-roses","🌹","Prune roses and hydrangeas",[7]),N("sprout-potatoes","🥔","Sprout seed potatoes",[7]),N("frost-cover","❄️","Cover frost-tender plants",[6]),N("damp-mould","💨","Check for damp and mould",[6]),N("garden-tools","🛠️","Clean and sharpen the garden tools",[7]),N("spray-buds","🍑","Spray fruit trees before the buds open",[8])],z=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],D=(e,t)=>t?(e+5)%12+1:e,R=e=>P.map(t=>({...t,months:t.months.map(t=>D(t,e))}));function T(e,t){return["Summer","Summer","Autumn","Autumn","Autumn","Winter","Winter","Winter","Spring","Spring","Spring","Summer"][(t?D(e,!0):e)-1]}const I=e=>Math.round(Date.parse(`${e}T00:00:00Z`)/864e5);function O(e,t,s){const i=e?.[t];return i&&I(s)-I(i.on)<240?i.how:null}function W(e){const t=new Date(`${e}T00:00:00Z`),s=(t.getUTCDay()+6)%7;return s<5&&t.setUTCDate(t.getUTCDate()+(5-s)),t.toISOString().slice(0,10)}const E="#3db6cc",L=[0,1,2,3,4],M=[5,6],F=(e=[],t=[])=>e.length===t.length&&e.every(e=>t.includes(e)),B=()=>({name:"",emoji:"✅",points:1,assignees:[],recurrence:{type:"daily"},start:a(),due_time:"",remind:!0,requires_approval:!0,notes:""});class q extends e{static properties={hass:{type:Object},modules:{type:Object},hubMode:{type:Boolean,attribute:"hub-mode"},_view:{state:!0},_people:{state:!0},_me:{state:!0},_state:{state:!0},_filter:{state:!0},_sheet:{state:!0},_draft:{state:!0},_toast:{state:!0},_loaded:{state:!0},_search:{state:!0},_pin:{state:!0},_acting:{state:!0},_seg:{state:!0},_agenda:{state:!0},_celFor:{state:!0}};constructor(){super(),this._view="today",this._people=[],this._me=null,this._state=null,this._filter="all",this._sheet=null,this._draft=null,this._toast=null,this._loaded=!1,this._search="",this._pin="",this._acting=null,this._seg=this._readSeg(),this._agenda=null,this._celFor=null,this._pin2="",this._initDone=!1}_readSeg(){try{return localStorage.getItem("ksh_chores_today")||"all"}catch{return"all"}}_setSeg(e){this._seg=e;try{localStorage.setItem("ksh_chores_today",e)}catch{}"calendar"!==e&&"all"!==e||this._loadAgenda()}setHubView(e){this._view=e,this._sheet=null,this.dispatchEvent(new CustomEvent("module-view-changed",{detail:{view:e},bubbles:!0,composed:!0}))}openAdd(){this.setHubView("chores"),this._sheet={type:"pick"}}connectedCallback(){super.connectedCallback(),this._tick=setInterval(()=>{this._state&&this._state.today!==a()&&this._load()},6e4),this._vis=()=>{!document.hidden&&this._initDone&&this._load()},document.addEventListener("visibilitychange",this._vis)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._tick),document.removeEventListener("visibilitychange",this._vis),this._unsub?.(),this._unsub=null,this._initDone=!1}updated(e){e.has("hass")&&this.hass&&!this._initDone&&(this._initDone=!0,this._init());const t=this.renderRoot.querySelector(".sheet");t&&!t._swipe&&(t._swipe=!0,n(t,()=>this._closeSheet()))}async _init(){await this._load();try{this._unsub=await this.hass.connection.subscribeMessage(()=>this._scheduleLoad(),{type:"ksh_chores/subscribe"})}catch{}}_scheduleLoad(){clearTimeout(this._debounce),this._debounce=setTimeout(()=>this._load(),250)}async _load(){try{const[e,t]=await Promise.all([o(this.hass),this.hass.callWS({type:"ksh_chores/get_state",date:a()})]);this._people=e.people,this._me=e.me,this._state=t,this._resolveActing(),this._loaded=!0,"calendar"!==this._seg&&"all"!==this._seg||this._loadAgenda()}catch(e){this._loaded=!0,this._say(e?.message||"Could not load chores")}}_resolveActing(){this._acting=r(this.hass,this._people,this._me)}get _hasCalendar(){return!!this.modules?.calendar}async _loadAgenda(){if(this._hasCalendar)try{const e=a(),t=await j(this.hass,e,e,{acting:this._actor,modules:this.modules,msg:l(this.hass,this._acting)});this._agenda=t.events.filter(e=>"chore"!==e.kind)}catch{this._agenda=[]}else this._agenda=null}get _actor(){return this._people.find(e=>e.id===this._acting)||null}get _role(){return this._actor?.role||(this.hass?.user?.is_admin?"adult":null)}get _isAdult(){return"adult"===this._role}get _canSwitch(){return!!this.hass?.user?.is_admin||!this._me}_person(e){return this._people.find(t=>t.id===e)}_chore(e){return this._state?.chores.find(t=>t.id===e)}async _call(e,t={}){const s={type:`ksh_chores/${e}`,...t,...l(this.hass,this._acting)};try{return await this.hass.callWS(s)}catch(e){return"pin_required"===e?.code&&this._actor?.has_pin&&(this._sheet={type:"pin",person:this._actor,stay:!0},this._pin=""),this._say(e?.message||"That did not work"),null}finally{this._scheduleLoad()}}_patchState(e){this._state&&(this._state=e(this._state))}_say(e){this._toast=e,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this._toast=null},3500)}_canDo(e){if("adult"===this._role)return!0;const t=e.assignees||[];return t.length?t.includes(this._acting):"child"===this._role}_visible(e){const t=e.assignees||[];return this._isAdult?"all"===this._filter||(!t.length||t.includes(this._filter)):t.length?t.includes(this._acting):"child"===this._role}_recurrenceText(e={}){const t=(e.days||[]).map(e=>c[e]).join(", ");if(e.any){const s=F(e.days,M);return"custom"===e.type&&e.every>1?s?`One weekend in every ${e.every}`:`Once every ${e.every} weeks: ${t}`:s?"Once each weekend":`Once a week, any of: ${t}`}if("weekly"===e.type)return t?`Weekly: ${t}`:"Weekly";if("once"===e.type)return`Once, ${e.date}`;if("custom"===e.type){const s={day:"day",week:"week",month:"month"}[e.unit]||"day";return`Every ${e.every>1?`${e.every} ${s}s`:s}${"week"===e.unit&&t?`: ${t}`:""}`}return"Daily"}_overdue(e,t){return!!["open","rejected"].includes(t.status)&&(t.date<a()||!(t.until&&t.until>a())&&(!(!e.due_time||t.date!==a())&&e.due_time<d()))}_dayBefore(e){const[t,s,i]=e.split("-").map(Number);return A(new Date(t,s-1,i-1))}_weekday(e){return new Date(`${e}T12:00:00`).toLocaleDateString(this.hass.locale?.language||void 0,{weekday:"long"})}_dateLabel(e){return new Date(`${e}T12:00:00`).toLocaleDateString(this.hass.locale?.language||void 0,{weekday:"short",day:"numeric",month:"short"})}async _complete(e){const t=this._chore(e.chore_id),s=this._state.items.filter(e=>["open","rejected"].includes(e.status)&&this._chore(e.chore_id)&&this._visible(this._chore(e.chore_id))).length,i=this._isAdult?"approved":"done",a=t=>t.chore_id===e.chore_id&&t.date===e.date?{...t,status:i,done_by:this._acting}:t;this._patchState(t=>({...t,items:t.items.map(a),overdue:(t.overdue||[]).filter(t=>!(t.chore_id===e.chore_id&&t.date===e.date))}));const n=await this._call("complete",{chore_id:e.chore_id,date:e.date});n&&h(this,n.celebration,{big:s<=1}),n?.awarded?this._say(`+${t.points} ★  ${t.name}`):"done"===n?.status&&this._say("Done. Waiting for an adult to approve.")}async _undo(e){("approved"!==e.status||confirm("Undo this chore? The points are taken back."))&&await this._call("reopen",{chore_id:e.chore_id,date:e.date})}async _approve(e){const t=this._chore(e.chore_id),s=await this._call("approve",{chore_id:e.chore_id,date:e.date});s?.awarded&&this._say(`Approved. ${this._person(e.done_by)?.name||"They"} got +${t.points} ★`)}async _reject(e){const t=prompt("Send it back. What needs doing? (optional)","")??null;null!==t&&await this._call("reject",{chore_id:e.chore_id,date:e.date,note:t})}_closeSheet(){this._sheet=null,this._draft=null,this._search="",this._pin=""}_newChoreFrom(e){this._draft={...B(),...e?{name:e.name,emoji:e.emoji,points:e.points,recurrence:{...e.recurrence}}:{},start:a()},this._sheet={type:"chore"}}_editChore(e){this._draft={...B(),...JSON.parse(JSON.stringify(e)),due_time:e.due_time||"",start:e.start||a()},"once"===e.recurrence?.type&&(this._draft.start=e.recurrence.date),this._sheet={type:"chore",id:e.id}}_set(e,t){this._draft={...this._draft,[e]:t}}_setRec(e){this._draft={...this._draft,recurrence:{...this._draft.recurrence,...e}}}_toggleAssignee(e){const t=this._draft.assignees||[];this._set("assignees",t.includes(e)?t.filter(t=>t!==e):[...t,e])}_toggleDay(e){const t=this._draft.recurrence.days||[];this._setRec({days:t.includes(e)?t.filter(t=>t!==e):[...t,e].sort()})}_setRecType(e){const t={days:this._draft.recurrence.days||[],...this._draft.recurrence.any?{any:!0}:{}};this._draft="daily"===e||"once"===e?{...this._draft,recurrence:{type:e}}:"weekly"===e?{...this._draft,recurrence:{type:e,...t}}:{...this._draft,recurrence:{type:"custom",every:this._draft.recurrence.every||2,unit:this._draft.recurrence.unit||"day",start:this._draft.start||a(),...t}}}_canBeOnce(e){return("weekly"===e.type||"custom"===e.type&&"week"===e.unit)&&(e.days||[]).length>1}async _saveChore(){const e=this._draft;if(!e.name.trim())return void this._say("Give the chore a name");const t={...e.recurrence},s=e.start||a();"once"===t.type&&(t.date=s),"custom"===t.type&&(t.start=s),"weekly"!==t.type||(t.days||[]).length||(t.days=[p()]),"custom"!==t.type||"week"!==t.unit||(t.days||[]).length||(t.days=[p()]),this._canBeOnce(t)||delete t.any;const i={name:e.name.trim(),emoji:e.emoji,points:Number(e.points)||0,assignees:e.assignees,recurrence:t,start:s,due_time:e.due_time||null,remind:!!e.remind&&!!e.due_time,requires_approval:!!e.requires_approval,notes:e.notes||""},n=this._sheet?.id;await this._call(n?"chores/update":"chores/add",n?{chore_id:n,...i}:i)&&this._closeSheet()}async _deleteChore(){if(!confirm(`Delete “${this._draft.name}”? Points already earned are kept.`))return;await this._call("chores/delete",{chore_id:this._sheet.id})&&this._closeSheet()}get _north(){return(this.hass?.config?.latitude??-1)>0}get _seasonal(){return this._state?.seasonal}async _addSeasonal(e){if(!this._addingJob){this._addingJob=e.id;try{const t=function(e,t){const[s,i]=t.split("-").map(Number);if(e.includes(i))return W(t);const a=Math.min(...e.map(e=>(e-i+12)%12));return W(new Date(Date.UTC(s,i-1+a,1)).toISOString().slice(0,10))}(e.months,a());if(!await this._call("chores/add",{name:e.name,emoji:e.emoji,points:3,assignees:[],recurrence:{type:"once",date:t},start:t,due_time:null,remind:!1,requires_approval:!0,notes:e.hint}))return;await this._markSeasonal(e.id,"added",t),this._say(`Added for ${this._longDate(t)}. Change it under Chores.`)}finally{this._addingJob=null}}}async _markSeasonal(e,t,s){this._patchState(i=>{const n={...i.seasonal?.handled||{}};return t?n[e]={how:t,on:s||a()}:delete n[e],{...i,seasonal:{...i.seasonal,handled:n}}}),await this._call("seasonal/set",{item_id:e,how:t,...s?{on:s}:{}})}_longDate(e){return new Date(`${e}T12:00:00`).toLocaleDateString(this.hass.locale?.language||void 0,{weekday:"long",day:"numeric",month:"long"})}_seasonalCard(){if(!this._isAdult||!this._seasonal?.enabled)return t;const e=function(e,t,s){const i=Number(t.slice(5,7));return R(s).filter(s=>s.months.includes(i)&&!O(e,s.id,t))}(this._seasonal.handled,a(),this._north);return e.length?s`
      <h3>In season now <span class="count">${e.length}</span></h3>
      <div class="card seasonal">
        ${e.slice(0,3).map(e=>s`
          <div class="item small">
            <span class="emoji">${e.emoji}</span>
            <span class="txt"><b>${e.name}</b>${e.hint?s`<small>${e.hint}</small>`:t}</span>
            <button class="mini ok round" @click=${()=>this._addSeasonal(e)} aria-label="Add ${e.name} as a chore" title="Add as a chore"><ha-icon icon="mdi:plus"></ha-icon></button>
            <button class="mini round" @click=${()=>this._markSeasonal(e.id,"skipped")} aria-label="Not this year: ${e.name}" title="Not this year"><ha-icon icon="mdi:close"></ha-icon></button>
          </div>`)}
      </div>
      <button class="link" @click=${()=>{this._sheet={type:"seasonal"}}}><ha-icon icon="mdi:sprout-outline"></ha-icon>All seasonal jobs</button>`:t}_seasonalSheet(){const e=a(),i=this._seasonal?.handled,n=Number(e.slice(5,7));return s`${this._title("Seasonal jobs")}
      <p class="muted">Add puts a job on the chore list for the next weekend that suits it.</p>
      ${function(e,t){const s=["Spring","Summer","Autumn","Winter"],i=s.indexOf(T(Number(e.slice(5,7)),t)),a=R(t);return s.map((e,t)=>s[(i+t)%4]).map(e=>({season:e,jobs:a.filter(s=>T(s.months[0],t)===e)}))}(e,this._north).map(({season:a,jobs:o})=>s`
        <h4>${a}</h4>
        <div class="card">${o.map(a=>{const o=O(i,a.id,e);return s`
            <div class="item small">
              <span class="emoji">${a.emoji}</span>
              <span class="txt"><b>${a.name}</b>
                <small>${a.months.includes(n)?s`<span class="now">Now</span> · `:t}${r=a.months,1===r.length?z[r[0]-1]:`${z[r[0]-1]}–${z[r.at(-1)-1]}`}${a.hint?` · ${a.hint}`:""}</small></span>
              ${"added"===o?s`<button class="pill okp" @click=${()=>this._markSeasonal(a.id,null)} title="Show the Add button again">✓ Added</button>`:"skipped"===o?s`<button class="mini" @click=${()=>this._markSeasonal(a.id,null)}>Skipped · undo</button>`:s`<button class="mini ok" @click=${()=>this._addSeasonal(a)} aria-label="Add ${a.name} as a chore"><ha-icon icon="mdi:plus"></ha-icon>Add</button>`}
            </div>`;var r})}</div>`)}`}_newRoutineFrom(e){this._draft={name:"",emoji:"☀️",kind:"custom",points:3,assignees:[],steps:[{text:"",emoji:"",days:[]}],...e?JSON.parse(JSON.stringify(e)):{}},this._sheet={type:"routine"}}_editRoutine(e){this._draft=JSON.parse(JSON.stringify(e)),this._sheet={type:"routine",id:e.id}}_setStep(e,t){const s=this._draft.steps.map((s,i)=>i===e?{...s,...t}:s);this._set("steps",s)}_moveStep(e,t){const s=[...this._draft.steps],i=e+t;i<0||i>=s.length||([s[e],s[i]]=[s[i],s[e]],this._set("steps",s))}async _saveRoutine(){const e=this._draft;if(!e.name.trim())return void this._say("Give the routine a name");const t=e.steps.filter(e=>e.text.trim()).map(e=>({...e,days:e.days||[]}));if(!t.length)return void this._say("Add at least one step");const s={name:e.name.trim(),emoji:e.emoji,kind:e.kind,points:Number(e.points)||0,assignees:e.assignees,steps:t},i=this._sheet?.id;await this._call(i?"routines/update":"routines/add",i?{routine_id:i,...s}:s)&&this._closeSheet()}async _deleteRoutine(){if(!confirm(`Delete the routine “${this._draft.name}”?`))return;await this._call("routines/delete",{routine_id:this._sheet.id})&&this._closeSheet()}get _meId(){return this._acting||`admin:${this.hass.user.id}`}_run(e,t=this._meId){return this._state.runs[`${e}:${t}`]||{steps:[],completed:!1}}async _toggleStep(e,t,s,i=this._meId){const a=`${e.id}:${i}`;this._patchState(e=>{const i=e.runs[a]||{steps:[],completed:!1},n=s?[...new Set([...i.steps,t])]:i.steps.filter(e=>e!==t);return{...e,runs:{...e.runs,[a]:{...i,steps:n}}}});const n=await this._call("routines/step",{routine_id:e.id,step_id:t,done:s,...i!==this._meId?{for_person:i}:{}});n?.awarded&&(this._sheet={type:"celebrate",routine:e},h(this,n.celebration,{big:!0}))}async _switchTo(e){if(e.has_pin)return this._sheet={type:"pin",person:e},void(this._pin="");this.hass.user?.is_admin||"adult"!==e.role?this._applySwitch(e):this._say(`${e.name} needs a PIN before this profile can be used on a shared login. An administrator can set one under Manage people.`)}_applySwitch(e,t=null){u(this.hass,e.id,t),this._acting=e.id,this._closeSheet(),this._filter="all",this._agenda=null,this._load()}async _checkPin(){const{person:e,stay:t}=this._sheet;try{const s=await this.hass.callWS({type:"ksh_family_hub/people/verify_pin",person_id:e.id,pin:this._pin});if(!s.ok)return this._pin="",void this._say("Wrong PIN");t?(m(this.hass,s.token),this._closeSheet(),this._load()):this._applySwitch(e,s.token)}catch(e){this._pin="",this._say(e?.message||"Could not check the PIN")}}_celebrationOf(e){return this._state?.celebrations?.[e]||b}async _chooseCelebration(e,t){"off"!==t&&h(this,t,{big:!0,force:!0}),this._state&&(this._state={...this._state,celebrations:{...this._state.celebrations||{},[e]:t}}),await this._call("celebration/set",{person_id:e,style:t})}_celebrationSection(){const e=this._actor;if(!e)return t;const i=this._isAdult&&this._people.find(e=>e.id===this._celFor)||e,a=this._celebrationOf(i.id);return s`
      <h3>Celebration</h3>
      ${this._isAdult&&this._people.length>1?s`
        <div class="chips" role="radiogroup" aria-label="Choose for">
          ${this._people.filter(e=>"guest"!==e.role).map(e=>s`<button class="chip ${e.id===i.id?"on":""}" @click=${()=>{this._celFor=e.id}}>${_(this.hass,e,22)}${e.name}</button>`)}
        </div>`:t}
      <div class="card cels" role="radiogroup" aria-label="Celebration for ${i.name}">
        ${g.map(e=>s`
          <button role="radio" aria-checked=${a===e.id?"true":"false"} class="cel ${a===e.id?"sel":""}" @click=${()=>this._chooseCelebration(i.id,e.id)}>
            <span class="ce">${e.icon}</span><b>${e.label}</b><small>${e.hint}</small>
          </button>`)}
        <button role="radio" aria-checked=${"off"===a?"true":"false"} class="cel ${"off"===a?"sel":""}" @click=${()=>this._chooseCelebration(i.id,"off")}>
          <span class="ce">🚫</span><b>Off</b><small>No animation</small>
        </button>
      </div>
      <p class="muted">Plays for ${i.name} when they finish a chore or routine: a short one for a chore, a bigger one for a whole routine or the last chore of the day.
        Tap one to choose it and see it.
        ${"off"!==a?s`<button class="link" @click=${()=>h(this,a,{big:!0,force:!0})}>Play again</button>`:t}
        It stays still on a device that asks for reduced motion.</p>`}async _copyKids(e){const t=`type: custom:ksh-family-hub-kids-card\nperson: ${e.name}`;try{await navigator.clipboard.writeText(t),this._say(`Copied. Paste it into a dashboard card for ${e.name}.`)}catch{this._say(t.replace("\n"," / "))}}async _copyKidsLink(e){const t=`${window.location.origin}/ksh-family-hub?kids=${encodeURIComponent(e.name)}`;try{await navigator.clipboard.writeText(t),this._say(`Copied the link for ${e.name}'s screen.`)}catch{this._say(t)}}_kidsSection(){if(!this._isAdult)return t;const e=this._people.filter(e=>"child"===e.role);return s`
      <h3>Kids screen</h3>
      <div class="card">
        ${e.length?e.map(e=>s`
          <div class="item">
            ${_(this.hass,e,38)}
            <span class="txt"><b>${e.name}</b><small>For ${e.name}'s bedside screen</small></span>
            <button class="mini" @click=${()=>this._copyKidsLink(e)}><ha-icon icon="mdi:link-variant"></ha-icon>Link</button>
            <button class="mini" @click=${()=>this._copyKids(e)}><ha-icon icon="mdi:content-copy"></ha-icon>Card</button>
          </div>`):s`<div class="item small"><span class="txt"><small>Add a child under People &amp; guests first.</small></span></div>`}
      </div>
      <p class="muted">A big, colourful chores, routines and points screen for one child, made for a bedside display (Kiosk Satellite, Fully Kiosk or a wall tablet).
        <b>Link</b> copies a web address that opens the screen full size: point the tablet's browser or Kiosk app at it, no dashboard needed.
        <b>Card</b> copies a dashboard card: add a <b>Manual</b> card and paste it.
        Add <code>style: galaxy</code> (or <code>candy</code>, <code>ocean</code>, <code>jungle</code>) to change the look.</p>`}_startPin(){this._pin="",this._pin2="",this._sheet={type:"setpin"}}async _savePin(e=!1){const t=this._actor;if(t){if(e){if(!confirm("Remove your PIN? Anyone using this device could switch to you."))return}else{if(!/^\d{4}$/.test(this._pin))return void this._say("A PIN is four digits");if(this._pin!==this._pin2)return void this._say("The two PINs are different")}try{const s=await this.hass.callWS({type:"ksh_family_hub/people/set_pin",person_id:t.id,pin:e?null:this._pin,...l(this.hass,this._acting)});m(this.hass,s.token),this._closeSheet(),this._say(e?"PIN removed":"PIN saved"),this._load()}catch(e){this._say(e?.message||"Could not save the PIN")}}}async _adjust(){const{person:e}=this._sheet,t=Number(this._draft.points);if(!t)return void this._say("Enter a number of points");await this._call("points/adjust",{person_id:e.id,points:t,reason:this._draft.reason||""})&&this._closeSheet()}render(){return this._loaded?this._state?this._actor||this.hass.user?.is_admin?s`
      <div class="scroll">
        <div class="page">
          ${this._header()}
          ${!this._people.length&&this._isAdult?s`
            <div class="card pad addfam"><b>Add your family</b>
              <p class="muted">Nobody is set up yet. People are never added automatically: add yourself, link your own login, then the children.</p>
              <button class="primary" @click=${()=>this.dispatchEvent(new CustomEvent("hub-sheet",{detail:{sheet:"people"},bubbles:!0,composed:!0}))}><ha-icon icon="mdi:account-multiple-plus-outline"></ha-icon>Add people</button></div>`:t}
          ${"today"===this._view?this._today():t}
          ${"chores"===this._view?this._choresList():t}
          ${"routines"===this._view?this._routines():t}
          ${"points"===this._view?this._points():t}
          ${"settings"===this._view?this._settings():t}
        </div>
      </div>
      ${this._sheet?this._renderSheet():t}
      ${this._toast?s`<div class="toast" role="status">${this._toast}</div>`:t}`:this._whoAreYou():s`<div class="center"><p class="muted">Chores could not be loaded.</p></div>`:s`<div class="center"><div class="spinner"></div></div>`}_whoAreYou(){return s`
      <div class="scroll"><div class="page">
        <h2 class="big">Who are you?</h2>
        <p class="muted">Pick your name to see your chores.</p>
        ${this._people.map(e=>this._personRow(e,()=>this._switchTo(e)))}
        ${this._people.length?t:s`<p class="muted">No people yet. An adult can add them from the menu.</p>`}
      </div></div>
      ${this._sheet?this._renderSheet():t}
      ${this._toast?s`<div class="toast">${this._toast}</div>`:t}`}_avatar(e,t=""){return _(this.hass,e||{color:E},"lg"===t?46:38)}_personRow(e,i,a=t){return s`
      <button class="row" @click=${i}>
        ${this._avatar(e)}
        <span class="txt"><b>${e.name}</b><small>${"adult"===e.role?"Adult":"child"===e.role?"Child":"Guest"}${e.has_pin?" · PIN":""}</small></span>
        ${a}
      </button>`}_header(){const e=this._actor,i=this._isAdult?this._state.pending.length:0;return s`
      <div class="who">
        <button class="chip-person" ?disabled=${!this._canSwitch} @click=${()=>{this._sheet={type:"switch"}}}
          aria-label="Switch person">
          ${e?this._avatar(e):s`<span class="avatar" style="--c:${E}">🙂</span>`}
          <span><b>${e?.name||this.hass.user?.name||"You"}</b><small>${e?{adult:"Adult",child:"Child",guest:"Guest"}[e.role]:"Adult"}${this._canSwitch?" · tap to switch":""}</small></span>
        </button>
        ${i?s`<span class="badge" title="Waiting for approval">${i} to approve</span>`:t}
      </div>`}_segments(){return[["all","All"],["chores","Chores"],["routines","Routines"],...this._hasCalendar?[["calendar","Calendar"]]:[]]}_today(){const e=this._state,i=this._segments().some(([e])=>e===this._seg)?this._seg:"all",a=e=>({...e,chore:this._chore(e.chore_id)}),n=e.items.map(a).filter(e=>e.chore&&this._visible(e.chore)),o=(e.overdue||[]).map(a).filter(e=>e.chore&&this._visible(e.chore)),r=n.filter(e=>["open","rejected"].includes(e.status)),l=n.filter(e=>["done","approved"].includes(e.status)),c=this._isAdult?e.pending.map(e=>({...e,chore:this._chore(e.chore_id)})).filter(e=>e.chore):[],d=(new Date).toLocaleDateString(this.hass.locale?.language||void 0,{weekday:"long",day:"numeric",month:"long"}),h="all"===i||"chores"===i,p=this._routineSlots({todayOnly:!0});return s`
      <p class="date">${d}</p>
      <div class="seg tabs" role="tablist" aria-label="Show">
        ${this._segments().map(([e,t])=>s`<button role="tab" aria-selected=${i===e?"true":"false"} class=${i===e?"on":""} @click=${()=>this._setSeg(e)}>${t}</button>`)}
      </div>

      ${h&&this._isAdult&&this._people.length>1?s`
        <div class="chips" role="radiogroup" aria-label="Show chores for">
          <button class="chip ${"all"===this._filter?"on":""}" @click=${()=>{this._filter="all"}}>Everyone</button>
          ${this._people.map(e=>s`<button class="chip ${this._filter===e.id?"on":""}" @click=${()=>{this._filter=e.id}}>${_(this.hass,e,22)}${e.name}</button>`)}
        </div>`:t}

      ${h&&c.length?s`
        <h3>Waiting for approval</h3>
        <div class="card">${c.map(t=>s`
          <div class="item">
            ${this._faces([this._person(t.done_by)].filter(Boolean))}
            <span class="emoji">${t.chore.emoji}</span>
            <span class="txt"><b>${t.chore.name}</b><small>${this._person(t.done_by)?.name||"Someone"} · ${t.date===e.today?"today":t.date} · +${t.chore.points} ★</small></span>
            <button class="mini ok" @click=${()=>this._approve(t)} aria-label="Approve"><ha-icon icon="mdi:check"></ha-icon>Approve</button>
            <button class="mini" @click=${()=>this._reject(t)} aria-label="Send back"><ha-icon icon="mdi:undo"></ha-icon></button>
          </div>`)}</div>`:t}

      ${h&&o.length?s`
        <h3 class="lateh">Overdue <span class="count late">${o.length}</span></h3>
        <div class="card">${o.map(e=>this._item(e))}</div>`:t}

      ${"routines"===i||"all"===i?p.length?s`
        <h3>Routines</h3>${this._routineGroups(p,{compact:!0})}`:"routines"===i?s`<div class="empty"><span>☀️</span><p>No routines for you today.</p></div>`:t:t}

      ${h?s`
        <h3>To do ${r.length?s`<span class="count">${r.length}</span>`:t}</h3>
        ${r.length?s`<div class="card">${r.map(e=>this._item(e))}</div>`:s`<div class="empty"><span>🎉</span><p>${n.length?"All done for today!":"No chores today."}</p></div>`}`:t}

      ${"calendar"===i||"all"===i?this._calendarToday("calendar"===i):t}

      ${h?this._seasonalCard():t}

      ${h&&l.length?s`<h3>Done</h3><div class="card">${l.map(e=>this._item(e))}</div>`:t}`}_calendarToday(e){if(!this._hasCalendar)return t;const i=this._agenda;return i&&(i.length||e)?s`
      <h3>Calendar today</h3>
      ${i.length?s`<div class="card">${i.map(e=>s`
        <div class="item small">
          <span class="emoji" style="background:color-mix(in srgb, ${e.color} 22%, transparent)">${e.emoji}</span>
          <span class="txt"><b>${e.title}</b>
            <small>${C(e)}${e.location?` · ${e.location}`:""}</small></span>
          ${(e.people||[]).length?s`<span class="faces">${e.people.map(e=>this._person(e)).filter(Boolean).map(e=>_(this.hass,e,28))}</span>`:t}
        </div>`)}</div>`:s`<div class="empty"><span>🗓️</span><p>Nothing in the calendar today.</p></div>`}
      <button class="link" @click=${()=>this.dispatchEvent(new CustomEvent("hub-navigate",{detail:{id:"calendar"},bubbles:!0,composed:!0}))}>
        <ha-icon icon="mdi:calendar-month-outline"></ha-icon>Open the calendar</button>`:i&&!i.length?t:s`<h3>Calendar</h3><p class="muted">Loading…</p>`}_routineSlots({todayOnly:e=!1}={}){const t=this._person(this._acting)||{id:this._meId,name:this.hass.user?.name||"You",emoji:"🙂",color:E,role:"adult"},s=[];for(const i of this._state.routines){if(!1===i.active)continue;if(e&&!this._stepsToday(i).length)continue;const a=(i.assignees||[]).map(e=>this._person(e)).filter(Boolean);let n=a.length?a:[t];if(this._isAdult?"all"!==this._filter&&(n=n.filter(e=>e.id===this._filter)):n=n.filter(e=>e.id===t.id),a.length||this._isAdult||"guest"!==this._role)for(const e of n)s.push({r:i,p:e})}return s}_slotGroups(e){const t=this._people.map(e=>e.id),s=[];for(const t of e){let e=s.find(e=>e.p.id===t.p.id);e||(e={p:t.p,slots:[]},s.push(e)),e.slots.push(t)}return s.sort((e,s)=>t.indexOf(e.p.id)-t.indexOf(s.p.id)),s}_routineGroups(e,i){const a=this._slotGroups(e),n=a.length>1;return a.map(e=>s`
      ${n?s`<h4 class="pgroup">${_(this.hass,e.p,28)}<span>${e.p.name}</span></h4>`:t}
      ${e.slots.map(e=>this._routineCard(e.r,e.p,{...i,who:!n}))}`)}_stepsToday(e){return e.steps.filter(e=>!(e.days||[]).length||e.days.includes(p()))}_faces(e){return e.length?s`<span class="faces">${e.map(e=>_(this.hass,e,34))}</span>`:s`<span class="faces everyone" title="Anyone"><ha-icon icon="mdi:account-group-outline"></ha-icon></span>`}_item(e){const i=e.chore,n=(i.assignees||[]).map(e=>this._person(e)).filter(Boolean),o=this._overdue(i,e),r=["done","approved"].includes(e.status)?[this._person(e.done_by)].filter(Boolean):n,l=e.done_by===this._acting,c="done"===e.status?this._isAdult||l:"approved"===e.status&&this._isAdult;return s`
      <div class="item ${e.status} ${r.length?"has-who":""}" style="--who:${r[0]?.color||"transparent"}">
        ${this._faces(r)}
        <span class="emoji">${i.emoji}</span>
        <span class="txt">
          <b>${i.name}</b>
          <small>
            ${["done","approved"].includes(e.status)?s`${this._person(e.done_by)?.name||"Someone"} did it`:n.length?n.map(e=>e.name).join(", "):"Anyone"}
            ${e.date<a()?s` · <span class="late">${this._dateLabel(e.date)}</span>`:e.until&&e.until>e.date&&["open","rejected"].includes(e.status)?s` · By ${this._weekday(e.until)}${i.due_time?` ${i.due_time}`:""}`:i.due_time?s` · <span class=${o?"late":""}>${o?"Was due":"Due"} ${i.due_time}</span>`:t}
            ${i.points?s` · +${i.points} ★`:t}
          </small>
          ${"rejected"===e.status&&e.note?s`<small class="late">Sent back: ${e.note}</small>`:t}
        </span>
        ${["open","rejected"].includes(e.status)?s`
          <button class="check" ?disabled=${!this._canDo(i)} @click=${()=>this._complete(e)} aria-label="Mark ${i.name} as done"
            title=${this._canDo(i)?"Done":"Not assigned to you"}><ha-icon icon="mdi:check"></ha-icon></button>`:"done"===e.status?s`
          <button class="pill wait" ?disabled=${!c} @click=${()=>this._undo(e)} title=${c?"Take it back":"Waiting for approval"}>Waiting</button>`:s`<button class="pill okp" ?disabled=${!c} @click=${()=>this._undo(e)} title=${c?"Undo":""}>✓ ${e.points?`+${e.points}`:"Done"}</button>`}
      </div>`}_choresList(){const e=this._state.chores;return s`
      <div class="head">
        <h3 class="inline">All chores</h3>
        ${this._isAdult?s`<button class="primary" @click=${()=>{this._sheet={type:"pick"}}}><ha-icon icon="mdi:plus"></ha-icon>Add chore</button>`:t}
      </div>
      ${e.length?s`<div class="card">${e.map(e=>{const i=(e.assignees||[]).map(e=>this._person(e)).filter(Boolean);return s`
          <button class="item btn ${i.length?"has-who":""}" style="--who:${i[0]?.color||"transparent"}" @click=${()=>this._isAdult&&this._editChore(e)} ?disabled=${!this._isAdult}>
            ${this._faces(i)}
            <span class="emoji">${e.emoji}</span>
            <span class="txt"><b>${e.name}</b>
              <small>${i.length?i.map(e=>e.name).join(", "):"Anyone"} · ${this._recurrenceText(e.recurrence)}${e.due_time?` · ${e.due_time}`:""}</small></span>
            <span class="pts">${e.points} ★</span>
            ${this._isAdult?s`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>`:t}
          </button>`})}</div>`:s`<div class="empty"><span>🧹</span><p>No chores yet.</p>${this._isAdult?s`<button class="primary" @click=${()=>{this._sheet={type:"pick"}}}>Add the first one</button>`:t}</div>`}
      ${this._isAdult?s`<button class="link" @click=${()=>{this._sheet={type:"seasonal"}}}><ha-icon icon="mdi:sprout-outline"></ha-icon>Seasonal jobs</button>`:t}
      ${this._isAdult?t:s`<p class="muted">Only an adult can add or change chores.</p>`}`}_routineCard(e,i,{compact:a=!1,who:n=!0}={}){const o=this._run(e.id,i.id),r=this._stepsToday(e),l=r.filter(e=>o.steps.includes(e.id)).length,c=this._isAdult||i.id===this._meId,d=!r.length;return s`
      <div class="card routine ${o.completed?"finished":""}" style="--who:${i.color}">
        <button class="rhead" @click=${()=>{this._sheet={type:"run",id:e.id,person:i.id}}} ?disabled=${!c||d}>
          ${n?_(this.hass,i,44):s`<span class="emoji big">${e.emoji}</span>`}
          <span class="txt"><b>${n?`${e.emoji} `:""}${e.name}</b>
            <small>${n?`${i.name} · `:""}${d?"No steps today":`${r.length} step${1===r.length?"":"s"} today`} · +${e.points} ★</small></span>
          <span class="pill ${o.completed?"okp":""}">${d?"—":o.completed?"✓ Done":l?`${l}/${r.length}`:"Start"}</span>
        </button>
        <div class="bar"><i style="width:${r.length?l/r.length*100:0}%"></i></div>
        ${this._isAdult&&!a?s`<button class="link" @click=${()=>this._editRoutine(e)}><ha-icon icon="mdi:pencil-outline"></ha-icon>Edit routine</button>`:t}
      </div>`}_routines(){const e=this._routineSlots();return s`
      <div class="head">
        <h3 class="inline">Routines</h3>
        ${this._isAdult?s`<button class="primary" @click=${()=>{this._sheet={type:"routine-pick"}}}><ha-icon icon="mdi:plus"></ha-icon>Add routine</button>`:t}
      </div>
      ${this._isAdult&&this._people.length>1?s`
        <div class="chips" role="radiogroup" aria-label="Show routines for">
          <button class="chip ${"all"===this._filter?"on":""}" @click=${()=>{this._filter="all"}}>Everyone</button>
          ${this._people.map(e=>s`<button class="chip ${this._filter===e.id?"on":""}" @click=${()=>{this._filter=e.id}}>${_(this.hass,e,22)}${e.name}</button>`)}
        </div>`:t}
      ${e.length?this._routineGroups(e,{}):s`<div class="empty"><span>☀️</span><p>${this._isAdult?"No routines yet. Start from a morning or evening routine.":"No routines for you yet."}</p></div>`}`}_free(e){const t=(this._state.redemptions||[]).filter(t=>t.person_id===e&&"requested"===t.status).reduce((e,t)=>e+t.cost,0);return(this._state.balances[e]||0)-t}async _redeem(e){const t=await this._call("redeem",{reward_id:e.id});"approved"===t?.status?(this._say(`Enjoy! ${e.emoji} ${e.name}`),h(this,this._celebrationOf(this._acting),{big:!1})):"requested"===t?.status&&this._say("Asked! A grown-up will say yes.")}async _decide(e,t){await this._call(t?"redemptions/approve":"redemptions/decline",{redemption_id:e.id})&&t&&this._say(`${this._person(e.person_id)?.name||"They"} spent ${e.cost} ★ on ${e.name}`)}async _addStandard(e){for(const t of e)await this._call("rewards/add",{name:t.name,emoji:t.emoji,cost:t.cost})}_editReward(e){this._draft={...e},this._sheet={type:"reward",id:e.id}}_newReward(e){this._draft={name:e?.name||"",emoji:e?.emoji||"🎁",cost:e?.cost||20,active:!0},this._sheet={type:"reward"}}async _saveReward(){const e=this._draft;if(!e.name.trim())return void this._say("Give the reward a name");const t={name:e.name.trim(),emoji:e.emoji,cost:Number(e.cost)||0,active:!!e.active},s=this._sheet?.id;await this._call(s?"rewards/update":"rewards/add",s?{reward_id:s,...t}:t)&&this._closeSheet()}async _deleteReward(){if(!confirm(`Remove “${this._draft.name}”? Points already spent stay spent.`))return;await this._call("rewards/delete",{reward_id:this._sheet.id})&&this._closeSheet()}_startPocket(e){const t=this._state.pocket?.[e.id]||{};this._draft={enabled:t.enabled??!0,period:t.period||"week",points:t.points??20,amount:$(t.amount??500),account:t.account||"bank"},this._sheet={type:"pocket",person:e}}async _savePocket(){const e=this._draft,t=f(e.amount);if(Number.isNaN(t)||t<0)return void this._say("Enter the amount like 5 or 5.50");if(!(Number(e.points)>=1))return void this._say("Enter how many points they need");await this._call("pocket/set",{person_id:this._sheet.person.id,enabled:!!e.enabled,period:e.period,points:Number(e.points),amount:t,account:e.account})&&this._closeSheet()}_pocketText(e){const t="week"===e.period?"week":"month";return`${e.points} ★ a ${t} earns ${y(this.hass,e.amount)} into ${"cash"===e.account?"Cash":"Bank"}`}_pocketBar(e){const t=Math.min(100,e.points?e.earned/e.points*100:0),i=Math.max(0,e.points-e.earned);return s`
      <div class="bar"><i style="width:${t}%"></i></div>
      <small class="muted pocketnote">${e.starts_next?`Starts next ${e.period}.`:i?`${e.earned} of ${e.points} ★ this ${e.period}. ${i} more to earn ${y(this.hass,e.amount)}.`:`${e.earned} ★ this ${e.period}: ${y(this.hass,e.amount)} pocket money is on its way!`}</small>`}_rewardsSection(){const e=this._state,i=(e.rewards||[]).filter(e=>!1!==e.active),a=this._actor,n=a?this._free(a.id):0,o=this._isAdult?(e.redemptions||[]).filter(e=>"requested"===e.status):[],r=(e.redemptions||[]).filter(e=>e.person_id===this._acting).slice(-3).reverse();return s`
      <h3>Spend your points ${a?s`<span class="count">${n} ★ to spend</span>`:t}</h3>

      ${o.length?s`<div class="card">${o.map(e=>s`
        <div class="item">
          <span class="emoji">${e.emoji}</span>
          <span class="txt"><b>${e.name}</b><small>${this._person(e.person_id)?.name||"Someone"} · ${e.cost} ★</small></span>
          <button class="mini ok" @click=${()=>this._decide(e,!0)}><ha-icon icon="mdi:check"></ha-icon>Yes</button>
          <button class="mini" aria-label="Say no" @click=${()=>this._decide(e,!1)}><ha-icon icon="mdi:close"></ha-icon></button>
        </div>`)}</div><p class="muted">Waiting for a yes before the points are spent.</p>`:t}

      ${i.length?s`<div class="rewards">${i.map(e=>{const i=!!a&&n>=e.cost&&"guest"!==a.role;return s`
          <div class="reward ${i?"":"locked"}">
            ${this._isAdult?s`<button class="redit" aria-label="Edit ${e.name}" @click=${()=>this._editReward(e)}><ha-icon icon="mdi:pencil-outline"></ha-icon></button>`:t}
            <span class="re">${e.emoji}</span><b>${e.name}</b>
            <span class="cost">${e.cost} ★</span>
            <button class="mini ${i?"ok":""}" ?disabled=${!i} @click=${()=>this._redeem(e)}>${i?this._isAdult?"Spend":"Ask":e.cost-n+" more"}</button>
          </div>`})}</div>`:s`<div class="empty"><span>🎁</span><p>${this._isAdult?"Nothing to spend points on yet.":"No rewards yet. Ask a grown-up to add some!"}</p>
          ${this._isAdult?s`<button class="primary" @click=${()=>this._addStandard(v)}>Add the standard rewards</button>`:t}</div>`}

      ${this._isAdult?s`<div class="head"><span></span><button class="link" @click=${()=>{this._sheet={type:"reward-pick"}}}><ha-icon icon="mdi:plus"></ha-icon>Add a reward</button></div>`:t}

      ${r.length?s`<h4>Your requests</h4><div class="card">${r.map(e=>s`
        <div class="item small">
          <span class="emoji">${e.emoji}</span>
          <span class="txt"><b>${e.name}</b><small>${e.cost} ★ · ${{requested:"waiting for a yes",approved:"enjoy!",declined:"not this time"}[e.status]}</small></span>
          ${"requested"===e.status?s`<button class="mini" @click=${()=>this._call("redemptions/cancel",{redemption_id:e.id})}>Cancel</button>`:t}
        </div>`)}</div>`:t}`}_pocketSection(){const e=this._state.pocket||{},i=this._people.filter(e=>"child"===e.role),a=!!this.modules?.finance;if(!this._isAdult){const i=this._actor&&e[this._acting];return i?.enabled?s`<h3>Pocket money</h3><div class="card pad">${this._pocketBar(i)}
        <p class="muted">${this._pocketText(i)}.</p></div>${this._pocketHistory(this._acting)}`:t}return s`
      <h3>Pocket money</h3>
      <div class="card">${i.length?i.map(i=>{const a=e[i.id];return s`
          <div class="pk">
            <div class="item">
              ${this._avatar(i,"lg")}
              <span class="txt"><b>${i.name}</b><small>${a?.enabled?this._pocketText(a):"No pocket money set up"}</small></span>
              <button class="mini ${a?.enabled?"":"ok"}" @click=${()=>this._startPocket(i)}>${a?.enabled?"Change":"Set up"}</button>
            </div>
            ${a?.enabled?s`<div class="pkbar">${this._pocketBar(a)}</div>`:t}
          </div>`}):s`<p class="muted pad">Add children under Manage people first.</p>`}</div>
      <p class="muted">When a ${"week or month"} finishes, a child who earned enough points is paid into their ${a?"Finance account":"account"} automatically.
        Only chores and routines count (not bonuses), and an undone chore takes its points back.
        ${a?"":s`<b>The Finance part is switched off, so nothing is paid until you switch it on (under Settings → Menu).</b>`}</p>
      ${this._pocketHistory(null)}`}_pocketHistory(e){const i=(this._state.pocket_history||[]).filter(t=>!e||t.person_id===e).slice(-5).reverse();return i.length?s`<h4>Past ${e?"weeks":"weeks and months"}</h4><div class="card">${i.map(e=>{const t=this._person(e.person_id);return s`<div class="item small">${this._avatar(t)}
        <span class="txt"><b>${t?.name||"Someone"}: ${e.earned} of ${e.target} ★</b><small>${this._dateLabel(e.start)} – ${this._dateLabel(this._dayBefore(e.end))}</small></span>
        <span class="pill ${e.paid?"okp":""}">${e.paid?`+${y(this.hass,e.amount)}`:"Not this time"}</span></div>`})}</div>`:t}_points(){const e=this._state.balances,i=[...this._people].sort((t,s)=>(e[s.id]||0)-(e[t.id]||0));return s`
      <h3>Points</h3>
      <div class="card">${i.map(i=>s`
        <div class="item">
          ${this._avatar(i,"lg")}
          <span class="txt"><b>${i.name}</b><small>${"adult"===i.role?"Adult":"child"===i.role?"Child":"Guest"}</small></span>
          <span class="score">${e[i.id]||0} ★</span>
          ${this._isAdult?s`<button class="mini" aria-label="Adjust points for ${i.name}"
            @click=${()=>{this._draft={points:"",reason:""},this._sheet={type:"adjust",person:i}}}><ha-icon icon="mdi:plus-minus-variant"></ha-icon></button>`:t}
        </div>`)}</div>
      ${this._rewardsSection()}
      ${this._pocketSection()}
      <h3>Recent</h3>
      ${this._state.history.length?s`<div class="card">${this._state.history.map(e=>{const t=this._person(e.person_id);return s`
          <div class="item small">
            ${this._avatar(t)}
            <span class="txt"><b>${e.reason}</b><small>${t?.name||"Someone"} · ${new Date(e.at).toLocaleDateString(void 0,{day:"numeric",month:"short"})}</small></span>
            <span class="score ${e.points<0?"neg":""}">${e.points>0?"+":""}${e.points}</span>
          </div>`})}</div>`:s`<p class="muted">Points appear here once chores are approved.</p>`}`}_settings(){const e=this._actor;return s`
      ${e?s`
        <h3>Your PIN</h3>
        <div class="card">
          <div class="item">
            ${this._avatar(e,"lg")}
            <span class="txt"><b>${e.has_pin?"PIN is on":"No PIN yet"}</b>
              <small>${e.has_pin?`Needed to use ${e.name}'s profile on a shared login.`:`Set 4 digits so ${e.name} can sign in on any device.`}</small></span>
            <button class="mini ok" @click=${()=>this._startPin()}>${e.has_pin?"Change":"Set PIN"}</button>
            ${e.has_pin?s`<button class="mini" aria-label="Remove PIN" @click=${()=>this._savePin(!0)}><ha-icon icon="mdi:close"></ha-icon></button>`:t}
          </div>
        </div>
        <p class="muted">On a child's own device: tap your name at the top, pick yourself and type your PIN, then tick off your chores and routines.
          An adult can set or reset a child's PIN under <i>Manage people</i>.</p>`:s`
        <p class="muted">${this._canSwitch?"Tap the name at the top to say who is using this device.":"You are signed in as yourself, so chores are always done as you."}</p>`}

      ${this._celebrationSection()}
      ${this._isAdult&&this._seasonal?s`
        <h3>Seasonal jobs</h3>
        ${this._switchRow("Suggest jobs for this time of year",this._seasonal.enabled,e=>this._call("seasonal/set",{enabled:e}))}
        <p class="muted">Shows <i>In season now</i> on the Today page, for adults, for everyone in the home to share.</p>`:t}
      ${this._kidsSection()}

      <h3>People</h3>
      <div class="card">
        ${this._people.map(e=>s`<div class="item small">${this._avatar(e)}<span class="txt"><b>${e.name}</b><small>${{adult:"Adult",child:"Child",guest:"Guest"}[e.role]}${e.user_id?"":" · no Home Assistant login"}${e.has_pin?" · PIN":""}</small></span></div>`)}
        ${this._isAdult?s`<button class="item btn" @click=${()=>this.dispatchEvent(new CustomEvent("hub-sheet",{detail:{sheet:"people"},bubbles:!0,composed:!0}))}>
          <span class="emoji"><ha-icon icon="mdi:account-multiple-plus-outline"></ha-icon></span>
          <span class="txt"><b>Manage people & guests</b><small>Add children and guests without a login, set roles and PINs</small></span>
          <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></button>`:t}
      </div>

      <h3>How it works</h3>
      <div class="card info">
        <p><b>Children</b> mark a chore done and an adult approves it. Points are paid once, when it is approved.</p>
        <p><b>Adults</b> can do a chore themselves, and it counts straight away.</p>
        <p><b>Late</b> means an earlier day that was not finished, or today after the due time. A chore is never late before its starting day.</p>
        <p><b>Reminders</b> go out at a chore's own due time. Set a phone to notify under <i>Manage people</i>, otherwise the reminder shows in Home Assistant's notifications.</p>
        <p><b>Routines</b> are step by step, each step on the days you choose, and pay into the same points once the last step of the day is done.</p>
      </div>`}_renderSheet(){const e=this._sheet.type;return s`
      <div class="scrim" @click=${()=>this._closeSheet()}></div>
      <section class="sheet" role="dialog" aria-label=${e}>
        <div class="grabber"></div>
        ${"switch"===e?this._switchSheet():t}
        ${"pin"===e?this._pinSheet():t}
        ${"setpin"===e?this._setPinSheet():t}
        ${"pick"===e?this._pickSheet():t}
        ${"chore"===e?this._choreSheet():t}
        ${"routine-pick"===e?this._routinePick():t}
        ${"routine"===e?this._routineSheet():t}
        ${"run"===e?this._runSheet():t}
        ${"celebrate"===e?this._celebrate():t}
        ${"adjust"===e?this._adjustSheet():t}
        ${"reward-pick"===e?this._rewardPick():t}
        ${"reward"===e?this._rewardSheet():t}
        ${"pocket"===e?this._pocketSheet():t}
        ${"seasonal"===e?this._seasonalSheet():t}
      </section>`}_title(e,i){return s`<div class="head2">${i?s`<button class="back" aria-label="Back" @click=${i}><ha-icon icon="mdi:arrow-left"></ha-icon></button>`:t}<h2>${e}</h2></div>`}_switchSheet(){return s`${this._title("Who is this?")}
      ${this._people.map(e=>this._personRow(e,()=>this._switchTo(e),e.id===this._acting?s`<ha-icon class="chev" icon="mdi:check-circle"></ha-icon>`:t))}`}_pinSheet(){const e=this._sheet.person;return s`${this._title(`${e.name}'s PIN`,this._sheet.stay?null:()=>{this._sheet={type:"switch"}})}
      <form class="form" @submit=${e=>{e.preventDefault(),this._checkPin()}}>
        <input class="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" autofocus
          .value=${this._pin} @input=${e=>{this._pin=e.target.value.replace(/\D/g,"")}}>
        <button class="primary" type="submit" ?disabled=${4!==this._pin.length}>Continue</button>
      </form>`}_setPinSheet(){return s`${this._title(this._actor?.has_pin?"Change your PIN":"Set your PIN")}
      <form class="form" @submit=${e=>{e.preventDefault(),this._savePin()}}>
        <label>New PIN (4 digits)
          <input class="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" autofocus
            .value=${this._pin} @input=${e=>{this._pin=e.target.value.replace(/\D/g,"")}}></label>
        <label>Type it again
          <input class="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"
            .value=${this._pin2} @input=${e=>{this._pin2=e.target.value.replace(/\D/g,"")}}></label>
        <button class="primary" type="submit" ?disabled=${4!==this._pin.length||4!==this._pin2.length}>Save PIN</button>
      </form>`}_rewardPick(){const e=new Set((this._state.rewards||[]).map(e=>e.name.toLowerCase()));return s`${this._title("Add a reward")}
      <button class="row" @click=${()=>this._newReward(null)}>
        <span class="ico">✏️</span><span class="txt"><b>Create your own</b><small>Name it, pick an emoji and the points it costs</small></span><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></button>
      <h3>Standard rewards</h3>
      ${v.map(t=>{const i=e.has(t.name.toLowerCase());return s`
          <button class="row" ?disabled=${i} @click=${()=>this._call("rewards/add",{name:t.name,emoji:t.emoji,cost:t.cost})}>
            <span class="ico">${t.emoji}</span><span class="txt"><b>${t.name}</b><small>${t.cost} ★</small></span>
            ${i?s`<ha-icon class="chev" icon="mdi:check-circle"></ha-icon>`:s`<ha-icon class="chev" icon="mdi:plus-circle-outline"></ha-icon>`}
          </button>`})}
      <p class="muted">Tap one to add it. You can change what it costs afterwards.</p>`}_rewardSheet(){const e=this._draft,i=!!this._sheet.id;return s`${this._title(i?"Edit reward":"New reward",i?null:()=>{this._sheet={type:"reward-pick"}})}
      <div class="form">
        <label>Name<input .value=${e.name} maxlength="60" placeholder="e.g. Ice cream treat" @input=${e=>this._set("name",e.target.value)}></label>
        <label>Emoji</label>${this._emojiPicker(e.emoji,e=>this._set("emoji",e))}
        <label>Costs
          <span class="stepper">
            <button type="button" @click=${()=>this._set("cost",Math.max(1,(Number(e.cost)||0)-5))}>−</button>
            <input type="number" min="1" .value=${String(e.cost)} @input=${e=>this._set("cost",e.target.value)}>
            <button type="button" @click=${()=>this._set("cost",(Number(e.cost)||0)+5)}>+</button>
            <span class="muted">★ points</span>
          </span></label>
        ${this._switchRow("Available to ask for",e.active,e=>this._set("active",e))}
        <div class="actions">
          ${i?s`<button class="danger" @click=${()=>this._deleteReward()}>Remove</button>`:t}
          <button class="primary grow" @click=${()=>this._saveReward()}>Save reward</button>
        </div>
      </div>`}_pocketSheet(){const e=this._draft,t=this._sheet.person;return s`${this._title(`Pocket money for ${t.name}`)}
      <div class="form">
        ${this._switchRow("Pay pocket money",e.enabled,e=>this._set("enabled",e))}
        <label>Paid every</label>
        <div class="seg">${[["week","Week"],["month","Month"]].map(([t,i])=>s`<button type="button" class="${e.period===t?"on":""}" @click=${()=>this._set("period",t)}>${i}</button>`)}</div>
        <label>Points they need to earn each ${e.period}
          <span class="stepper">
            <button type="button" @click=${()=>this._set("points",Math.max(1,(Number(e.points)||0)-5))}>−</button>
            <input type="number" min="1" .value=${String(e.points)} @input=${e=>this._set("points",e.target.value)}>
            <button type="button" @click=${()=>this._set("points",(Number(e.points)||0)+5)}>+</button>
            <span class="muted">★</span>
          </span></label>
        <label>Pocket money amount<input inputmode="decimal" .value=${e.amount} placeholder="5.00" @input=${e=>this._set("amount",e.target.value)}></label>
        <label>Pay it into</label>
        <div class="seg">${[["cash","💵 Cash"],["bank","🏦 Bank"]].map(([t,i])=>s`<button type="button" class="${e.account===t?"on":""}" @click=${()=>this._set("account",t)}>${i}</button>`)}</div>
        <small class="hint">It starts with the next full ${e.period}, so nothing is paid for the days already gone.
          Chores and routines count; bonuses do not.${this.modules?.finance?"":" The Finance part is off, so it is paid once you switch it on."}</small>
        <div class="actions"><button class="primary grow" @click=${()=>this._savePocket()}>Save</button></div>
      </div>`}_pickSheet(){const e=this._search.trim().toLowerCase(),i={};for(const t of x)e&&!t.name.toLowerCase().includes(e)||(i[t.group]||=[]).push(t);return s`${this._title("Add a chore")}
      <button class="row" @click=${()=>this._newChoreFrom(null)}>
        <span class="ico">✏️</span><span class="txt"><b>Create your own</b><small>Name it, pick an emoji and points</small></span><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
      </button>
      <button class="row" @click=${()=>{this._sheet={type:"seasonal"}}}>
        <span class="ico">🌱</span><span class="txt"><b>Seasonal jobs</b><small>Garden and home jobs for this time of year</small></span><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
      </button>
      <h3>Standard chores</h3>
      <input class="search" placeholder="Search chores" .value=${this._search} @input=${e=>{this._search=e.target.value}}>
      ${Object.entries(i).map(([e,t])=>s`
        <h4>${e}</h4>
        <div class="tiles">${t.map(e=>s`
          <button class="tile" @click=${()=>this._newChoreFrom(e)}><span>${e.emoji}</span><b>${e.name}</b><small>${e.points} ★</small></button>`)}</div>`)}
      ${Object.keys(i).length?t:s`<p class="muted">Nothing matches. Create your own instead.</p>`}`}_chips(e,t,i){return s`<div class="chips">
      <button class="chip ${e.length?"":"on"}" @click=${i}>Anyone</button>
      ${this._people.map(i=>s`<button class="chip ${e.includes(i.id)?"on":""}" @click=${()=>t(i.id)}>${_(this.hass,i,22)}${i.name}</button>`)}
    </div>`}_emojiPicker(e,t){return s`<ksh-emoji-picker .value=${e} .quick=${w} @emoji-pick=${e=>t(e.detail.emoji)}></ksh-emoji-picker>`}_choreSheet(){const e=this._draft,i=e.recurrence,n=!!this._sheet.id;return s`${this._title(n?"Edit chore":"New chore",n?null:()=>{this._sheet={type:"pick"}})}
      <div class="form">
        <label>Name<input .value=${e.name} maxlength="80" placeholder="e.g. Feed the dog" @input=${e=>this._set("name",e.target.value)}></label>
        <label>Emoji</label>${this._emojiPicker(e.emoji,e=>this._set("emoji",e))}
        <div class="two">
          <label>Points
            <span class="stepper">
              <button type="button" @click=${()=>this._set("points",Math.max(0,(Number(e.points)||0)-1))}>−</button>
              <input type="number" min="0" max="1000" .value=${String(e.points)} @input=${e=>this._set("points",e.target.value)}>
              <button type="button" @click=${()=>this._set("points",(Number(e.points)||0)+1)}>+</button>
            </span>
          </label>
        </div>

        <label>Who does it</label>
        ${this._chips(e.assignees,e=>this._toggleAssignee(e),()=>this._set("assignees",[]))}
        <small class="hint">${e.assignees.length?"Only these people can do it.":"Anyone in the family can do it."}</small>

        <label>${"once"===i.type?"Date":"Starts on"}
          <input type="date" .value=${e.start||a()} @input=${e=>this._set("start",e.target.value)}></label>
        <small class="hint">${"once"===i.type?"It only happens on this day.":(e.start||a())>a()?"It does not show up, or count as late, before this day.":"The first day it is due."}</small>

        <label>Repeats</label>
        <div class="seg">${[["daily","Daily"],["weekly","Weekly"],["custom","Custom"],["once","Once"]].map(([e,t])=>s`
          <button type="button" class="${i.type===e?"on":""}" @click=${()=>this._setRecType(e)}>${t}</button>`)}</div>
        ${"weekly"===i.type||"custom"===i.type&&"week"===i.unit?s`
          <div class="chips">${c.map((e,t)=>s`<button type="button" class="chip ${(i.days||[]).includes(t)?"on":""}" @click=${()=>this._toggleDay(t)}>${e}</button>`)}
            <button type="button" class="chip ${i.any&&F(i.days,M)?"on":""}" @click=${()=>this._setRec({days:[...M],any:!0})}>Weekend job</button>
          </div>
          ${this._canBeOnce(i)?s`
            ${this._switchRow("Once is enough, on any of these days",!!i.any,e=>this._setRec({any:e}))}
            <small class="hint">${i.any?"One job a week: doing it on any of these days finishes it. It is only late after the last of them.":"A separate job on each of these days."}</small>`:t}`:t}
        ${"custom"===i.type?s`
          <div class="every">Every
            <input type="number" min="1" max="365" .value=${String(i.every||1)} @input=${e=>this._setRec({every:Number(e.target.value)||1})}>
            <select @change=${e=>this._setRec({unit:e.target.value})}>
              ${[["day","days"],["week","weeks"],["month","months"]].map(([e,t])=>s`<option value=${e} ?selected=${i.unit===e}>${t}</option>`)}
            </select>
          </div>
          <small class="hint">Counting from ${e.start||"today"}.</small>`:t}

        <label>Due time <small class="hint inl">(optional)</small></label>
        <div class="time">
          <input type="time" .value=${e.due_time} @input=${e=>this._set("due_time",e.target.value)}>
          ${e.due_time?s`<button type="button" class="link" @click=${()=>this._set("due_time","")}>Clear</button>`:t}
        </div>
        ${e.due_time?this._switchRow("Remind at this time",e.remind,e=>this._set("remind",e)):t}
        ${this._switchRow("An adult approves it before points are paid",e.requires_approval,e=>this._set("requires_approval",e))}

        <div class="actions">
          ${n?s`<button class="danger" @click=${()=>this._deleteChore()}>Delete</button>`:t}
          <button class="primary grow" @click=${()=>this._saveChore()}>Save chore</button>
        </div>
      </div>`}_switchRow(e,t,i){return s`<button type="button" class="switchrow" role="switch" aria-checked=${t?"true":"false"} @click=${()=>i(!t)}>
      <span>${e}</span><span class="switch ${t?"on":""}"><i></i></span></button>`}_routinePick(){return s`${this._title("Add a routine")}
      ${k.map(e=>s`
        <button class="row" @click=${()=>this._newRoutineFrom(e)}>
          <span class="ico">${e.emoji}</span><span class="txt"><b>${e.name}</b><small>${e.steps.length} steps · ${e.steps.map(e=>e.emoji).join(" ")}</small></span>
          <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></button>`)}
      <button class="row" @click=${()=>this._newRoutineFrom(null)}>
        <span class="ico">✏️</span><span class="txt"><b>Create your own</b><small>Your own steps</small></span><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></button>`}_routineSheet(){const e=this._draft,i=!!this._sheet.id;return s`${this._title(i?"Edit routine":"New routine",i?null:()=>{this._sheet={type:"routine-pick"}})}
      <div class="form">
        <label>Name<input .value=${e.name} maxlength="60" @input=${e=>this._set("name",e.target.value)}></label>
        <label>Emoji</label>${this._emojiPicker(e.emoji,e=>this._set("emoji",e))}
        <label>Kind</label>
        <div class="seg">${[["morning","Morning"],["evening","Evening"],["custom","Other"]].map(([t,i])=>s`
          <button type="button" class="${e.kind===t?"on":""}" @click=${()=>this._set("kind",t)}>${i}</button>`)}</div>
        <label>Points when finished
          <span class="stepper">
            <button type="button" @click=${()=>this._set("points",Math.max(0,(Number(e.points)||0)-1))}>−</button>
            <input type="number" min="0" .value=${String(e.points)} @input=${e=>this._set("points",e.target.value)}>
            <button type="button" @click=${()=>this._set("points",(Number(e.points)||0)+1)}>+</button>
          </span></label>
        <label>Who does it</label>
        ${this._chips(e.assignees,t=>this._set("assignees",e.assignees.includes(t)?e.assignees.filter(e=>e!==t):[...e.assignees,t]),()=>this._set("assignees",[]))}
        <label>Steps</label>
        <small class="hint">Each step can be for certain days, like packing the school bag on school days only.</small>
        ${e.steps.map((t,i)=>s`
          <div class="stepwrap">
          <div class="step">
            <ksh-emoji-picker compact .value=${t.emoji||""} .quick=${w} @emoji-pick=${e=>this._setStep(i,{emoji:e.detail.emoji})}></ksh-emoji-picker>
            <input class="st" maxlength="60" .value=${t.text} placeholder="Step ${i+1}" @input=${e=>this._setStep(i,{text:e.target.value})}>
            <button type="button" class="mini" @click=${()=>this._moveStep(i,-1)} aria-label="Move up"><ha-icon icon="mdi:arrow-up"></ha-icon></button>
            <button type="button" class="mini" @click=${()=>this._moveStep(i,1)} aria-label="Move down"><ha-icon icon="mdi:arrow-down"></ha-icon></button>
            <button type="button" class="mini" @click=${()=>this._set("steps",e.steps.filter((e,t)=>t!==i))} aria-label="Remove step"><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          ${this._stepDays(t,i)}
          </div>`)}
        <button type="button" class="link" @click=${()=>this._set("steps",[...e.steps,{text:"",emoji:"",days:[]}])}><ha-icon icon="mdi:plus"></ha-icon>Add a step</button>
        <div class="actions">
          ${i?s`<button class="danger" @click=${()=>this._deleteRoutine()}>Delete</button>`:t}
          <button class="primary grow" @click=${()=>this._saveRoutine()}>Save routine</button>
        </div>
      </div>`}_daysLabel(e=[]){return e.length?F(e,L)?"Weekdays":F(e,M)?"Weekends":e.map(e=>c[e]).join(", "):"Every day"}_stepDays(e,i){const a=e.days||[],n=this._openStep===i,o=e=>this._setStep(i,{days:e});return s`
      <div class="stepdays">
        <button type="button" class="daybtn ${a.length?"some":""}" @click=${()=>{this._openStep=n?null:i,this.requestUpdate()}}
          aria-expanded=${n?"true":"false"}><ha-icon icon="mdi:calendar-week"></ha-icon>${this._daysLabel(a)}<ha-icon icon=${n?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon></button>
        ${n?s`
          <div class="chips">
            <button type="button" class="chip ${a.length?"":"on"}" @click=${()=>o([])}>Every day</button>
            <button type="button" class="chip ${F(a,L)?"on":""}" @click=${()=>o([...L])}>Weekdays</button>
            <button type="button" class="chip ${F(a,M)?"on":""}" @click=${()=>o([...M])}>Weekends</button>
          </div>
          <div class="chips">${c.map((e,t)=>s`
            <button type="button" class="chip ${a.includes(t)?"on":""}"
              @click=${()=>o(a.includes(t)?a.filter(e=>e!==t):[...a,t].sort())}>${e}</button>`)}</div>`:t}
      </div>`}_runSheet(){const e=this._state.routines.find(e=>e.id===this._sheet.id);if(!e)return t;const i=this._sheet.person||this._meId,a=this._person(i),n=this._run(e.id,i),o=this._stepsToday(e),r=o.find(e=>!n.steps.includes(e.id)),l=o.filter(e=>n.steps.includes(e.id)).length;return s`${this._title(`${e.emoji} ${e.name}${a&&i!==this._meId?` · ${a.name}`:""}`)}
      <div class="bar"><i style="width:${o.length?l/o.length*100:0}%"></i></div>
      ${r?s`
        <div class="focus">
          <div class="fe">${r.emoji||"👉"}</div>
          <div class="ft">${r.text}</div>
          <button class="primary huge" @click=${()=>this._toggleStep(e,r.id,!0,i)}><ha-icon icon="mdi:check"></ha-icon>Done</button>
        </div>`:s`<div class="focus"><div class="fe">🎉</div><div class="ft">All steps done!</div></div>`}
      <h4>Today's steps</h4>
      ${o.map(t=>s`
        <button class="step-row ${n.steps.includes(t.id)?"done":""}" @click=${()=>this._toggleStep(e,t.id,!n.steps.includes(t.id),i)}>
          <ha-icon icon=${n.steps.includes(t.id)?"mdi:check-circle":"mdi:circle-outline"}></ha-icon>
          <span>${t.emoji} ${t.text}</span>
        </button>`)}`}_celebrate(){const e=this._sheet.routine;return s`
      <div class="celebrate">
        <div class="fe">🎉</div>
        <h2>${e.name} done!</h2>
        <p class="score big">+${e.points} ★</p>
        <button class="primary" @click=${()=>this._closeSheet()}>Great</button>
      </div>`}_adjustSheet(){const e=this._sheet.person;return s`${this._title(`Points for ${e.name}`)}
      <div class="form">
        <p class="muted">Add points as a reward bonus, or take some away when they are spent. Use a minus sign to take points away.</p>
        <label>Points<input type="number" placeholder="e.g. 5 or -10" .value=${String(this._draft.points)} @input=${e=>{this._draft={...this._draft,points:e.target.value}}}></label>
        <label>Reason<input maxlength="60" placeholder="e.g. Ice cream" .value=${this._draft.reason} @input=${e=>{this._draft={...this._draft,reason:e.target.value}}}></label>
        <div class="actions"><button class="primary grow" @click=${()=>this._adjust()}>Save</button></div>
      </div>`}static styles=[S,i`
    :host { display: block; position: relative; overflow: hidden; color: var(--hub-text); }
    * { box-sizing: border-box; }
    button, input, select { font: inherit; color: inherit; }
    button { cursor: pointer; }
    button[disabled] { cursor: default; opacity: .55; }
    .scroll { height: 100%; overflow-y: auto; }
    .page { max-width: 820px; margin: 0 auto; padding: 6px 16px 28px; }
    .center { height: 100%; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--hub-border); border-top-color: var(--hub-accent); animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .muted { color: var(--hub-muted); font-size: 13.5px; line-height: 1.45; margin: 6px 2px; }
    h2.big { margin: 20px 0 4px; }
    h3 { margin: 18px 4px 8px; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: var(--hub-muted); display: flex; align-items: center; gap: 8px; }
    h3.inline { margin: 0; }
    h4 { margin: 14px 4px 6px; font-size: 13px; color: var(--hub-muted); }
    .count { background: var(--hub-accent); color: var(--hub-accent-ink); border-radius: 999px; padding: 1px 8px; font-size: 11px; }
    .date { margin: 6px 4px 2px; color: var(--hub-muted); font-size: 14px; }

    .who { display: flex; align-items: center; gap: 10px; margin: 6px 0 4px; }
    .chip-person { display: flex; align-items: center; gap: 10px; background: var(--hub-surface); border: 1px solid var(--hub-border); border-radius: 999px; padding: 5px 16px 5px 6px; text-align: left; }
    .chip-person span:last-child { display: flex; flex-direction: column; line-height: 1.2; }
    .chip-person small, .txt small { color: var(--hub-muted); font-size: 12.5px; }
    .badge { margin-left: auto; background: #f59a4d; color: #2a1503; border-radius: 999px; padding: 4px 12px; font-size: 12.5px; font-weight: 800; }
    .pgroup { display: flex; align-items: center; gap: 10px; margin: 16px 4px 6px; font-size: 15px; font-weight: 800; }
    .faces { display: inline-flex; flex: none; align-items: center; }
    .faces .av { margin-left: -9px; box-shadow: 0 0 0 2px var(--hub-surface); }
    .faces .av:first-child { margin-left: 0; }
    .faces.everyone { color: var(--hub-muted); --mdc-icon-size: 26px; width: 34px; justify-content: center; }
    .item.has-who { box-shadow: inset 4px 0 0 var(--who); }
    .avatar { width: 38px; height: 38px; border-radius: 50%; flex: none; display: inline-flex; align-items: center; justify-content: center; font-size: 20px;
      background: color-mix(in srgb, var(--c) 28%, transparent); border: 2px solid var(--c); }
    .avatar.lg { width: 46px; height: 46px; font-size: 24px; }

    .chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
    .chip { border: 1px solid var(--hub-border); background: transparent; color: var(--hub-muted); border-radius: 999px; padding: 6px 14px; font-weight: 600; font-size: 13.5px; }
    .chip.on { background: var(--hub-accent); color: var(--hub-accent-ink); border-color: transparent; }

    .card { background: var(--hub-surface); border: 1px solid var(--hub-border); border-radius: 20px; overflow: hidden; }
    .card.info { padding: 6px 16px; }
    .card.info p { margin: 10px 0; font-size: 14px; line-height: 1.45; }
    .item { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-bottom: 1px solid var(--hub-border); width: 100%; background: none; border-left: none; border-right: none; border-top: none; text-align: left; }
    .item:last-child { border-bottom: none; }
    .item.small { padding: 9px 14px; }
    .item.btn:hover:not([disabled]) { background: var(--hub-surface-2); }
    .txt .now { color: var(--hub-accent-2); font-weight: 800; }
    .item.done .txt b, .item.approved .txt b { text-decoration: line-through; opacity: .65; }
    .emoji { font-size: 28px; width: 42px; height: 42px; display: inline-flex; align-items: center; justify-content: center; border-radius: 14px; background: var(--hub-surface-2); flex: none; }
    .emoji.big { width: 50px; height: 50px; font-size: 32px; }
    .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .txt b { font-size: 15.5px; font-weight: 700; }
    .late { color: #e8685a; }
    .pts, .score { font-weight: 800; color: #e2ac3f; white-space: nowrap; }
    .score.neg { color: #e8685a; }
    .score.big { font-size: 32px; margin: 4px 0 12px; }
    .check { width: 44px; height: 44px; border-radius: 50%; flex: none; border: 2px solid var(--hub-muted); background: transparent; color: var(--hub-muted); display: flex; align-items: center; justify-content: center; --mdc-icon-size: 24px; }
    .check:hover:not([disabled]) { background: var(--hub-accent-2); border-color: var(--hub-accent-2); color: var(--hub-accent-2-ink); }
    .pill { border: 1px solid var(--hub-border); background: var(--hub-surface-2); color: var(--hub-muted); border-radius: 999px; padding: 6px 12px; font-size: 12.5px; font-weight: 800; white-space: nowrap; }
    .pill.wait { color: #f59a4d; border-color: rgba(245,154,77,.5); }
    .pill.okp { color: var(--hub-accent-2); border-color: color-mix(in srgb, var(--hub-accent-2) 55%, transparent); }
    .mini { display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--hub-border); background: var(--hub-surface-2); border-radius: 999px; padding: 7px 12px; font-weight: 700; font-size: 13px; --mdc-icon-size: 18px; flex: none; }
    .mini.ok { background: var(--hub-accent); color: var(--hub-accent-ink); border-color: transparent; }
    .mini.round { width: 40px; height: 40px; padding: 0; justify-content: center; --mdc-icon-size: 20px; }
    .chev { color: var(--hub-muted); --mdc-icon-size: 22px; flex: none; }
    .empty { text-align: center; padding: 26px 10px; color: var(--hub-muted); }
    .empty span { font-size: 44px; }
    .head { display: flex; align-items: center; justify-content: space-between; margin: 18px 0 8px; }
    .primary { border: none; background: var(--hub-accent); color: var(--hub-accent-ink); border-radius: 999px; padding: 10px 18px; font-weight: 800; display: inline-flex; align-items: center; gap: 6px; justify-content: center; --mdc-icon-size: 20px; }
    .primary.huge { width: 100%; padding: 18px; font-size: 20px; border-radius: 22px; }
    .danger { border: 1px solid rgba(232,104,90,.5); background: transparent; color: #e8685a; border-radius: 999px; padding: 10px 18px; font-weight: 700; }
    .link { background: none; border: none; color: var(--hub-accent); font-weight: 700; display: inline-flex; align-items: center; gap: 4px; padding: 8px 4px; --mdc-icon-size: 18px; }

    .routine { margin-bottom: 12px; }
    .rhead { width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px; background: none; border: none; text-align: left; }
    .bar { height: 6px; background: var(--hub-surface-2); border-radius: 3px; margin: 0 14px 10px; overflow: hidden; }
    .bar i { display: block; height: 100%; background: var(--hub-accent-2); transition: width .25s; }
    .routine.finished .bar i { background: #4fd1a1; }
    .routine .link { margin: 0 10px 8px; }

    .toast { position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); background: var(--hub-sheet); color: var(--hub-text); border: 1px solid var(--hub-border);
      border-radius: 999px; padding: 10px 18px; font-weight: 700; font-size: 14px; box-shadow: var(--hub-shadow); z-index: 60; max-width: 92%; text-align: center; animation: pop .2s ease; }
    @keyframes pop { from { opacity: 0; transform: translate(-50%, 10px); } }

    /* sheets */
    .scrim { position: absolute; inset: 0; background: rgba(4,12,20,.55); z-index: 40; animation: fade .18s ease; }
    .sheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 41; max-width: 600px; margin: 0 auto; max-height: 92%; overflow-y: auto; overscroll-behavior: contain;
      background: var(--hub-sheet); border-radius: 30px 30px 0 0; padding: 12px 16px calc(24px + env(safe-area-inset-bottom, 0px)); box-shadow: var(--hub-shadow); animation: rise .24s cubic-bezier(.2,.8,.2,1); }
    @media (min-width: 700px) { .sheet { bottom: 12px; border-radius: 28px; } }
    @keyframes rise { from { transform: translateY(40px); opacity: 0; } }
    @keyframes fade { from { opacity: 0; } }
    .grabber { width: 44px; height: 5px; border-radius: 3px; background: rgba(160,190,215,.55); margin: 2px auto 12px; }
    .head2 { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .head2 h2 { margin: 0; font-size: 18px; font-weight: 800; }
    .back { width: 38px; height: 38px; border-radius: 50%; border: 1px solid var(--hub-border); background: var(--hub-surface); color: var(--hub-muted); display: flex; align-items: center; justify-content: center; }
    .row { width: 100%; display: flex; align-items: center; gap: 12px; padding: 10px 6px; background: none; border: none; border-radius: 16px; text-align: left; }
    .row:hover { background: var(--hub-surface-2); }
    .ico { width: 42px; height: 42px; border-radius: 14px; display: inline-flex; align-items: center; justify-content: center; background: var(--hub-surface-2); font-size: 22px; flex: none; }
    .search, .form input:not([type=checkbox]), .form select, .every input, .every select {
      width: 100%; padding: 11px 14px; border-radius: 14px; border: 1px solid var(--hub-border); background: var(--hub-surface); color: var(--hub-text); outline: none; font-size: 15px; }
    .search:focus, .form input:focus { border-color: var(--hub-accent); }
    .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(108px, 1fr)); gap: 8px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 12px 6px; border: 1px solid var(--hub-border); background: var(--hub-surface); border-radius: 16px; text-align: center; }
    .tile:hover { border-color: var(--hub-accent); }
    .tile span { font-size: 30px; }
    .tile b { font-size: 13px; line-height: 1.2; }
    .tile small { color: #e2ac3f; font-weight: 700; }
    .form { display: grid; gap: 8px; }
    .form label { display: grid; gap: 6px; font-weight: 700; font-size: 13.5px; margin-top: 6px; }
    .hint { color: var(--hub-muted); font-size: 12.5px; font-weight: 500; }
    .hint.inl { margin-left: 4px; }
    .two { display: grid; gap: 8px; }
    .stepper { display: flex; align-items: center; gap: 8px; }
    .stepper input { text-align: center; width: 90px !important; }
    .stepper button { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--hub-border); background: var(--hub-surface-2); font-size: 20px; font-weight: 800; }
    .seg { display: flex; border: 1px solid var(--hub-border); border-radius: 999px; overflow: hidden; }
    .seg button { flex: 1; background: transparent; border: none; padding: 9px 6px; font-weight: 700; color: var(--hub-muted); }
    .seg button.on { background: var(--hub-accent); color: var(--hub-accent-ink); }
    .every { display: flex; align-items: center; gap: 8px; font-weight: 700; }
    .every input { width: 80px; } .every select { width: auto; }
    .time { display: flex; align-items: center; gap: 10px; }
    .time input { width: auto !important; }
    .switchrow { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 4px; background: none; border: none; text-align: left; font-weight: 600; font-size: 14px; }
    .switch { width: 46px; height: 28px; border-radius: 999px; background: rgba(150,170,190,.35); display: flex; align-items: center; padding: 3px; flex: none; transition: background .15s; }
    .switch i { width: 22px; height: 22px; border-radius: 50%; background: #fff; transition: transform .15s; }
    .switch.on { background: var(--hub-accent); } .switch.on i { transform: translateX(18px); }
    .actions { display: flex; gap: 10px; margin-top: 10px; } .grow { flex: 1; }
    .emoji-row { display: grid; gap: 8px; }
    .emoji-input { width: 80px !important; text-align: center; font-size: 22px !important; }
    .emoji-list { display: flex; flex-wrap: wrap; gap: 4px; }
    .emoji-list button { width: 38px; height: 38px; font-size: 20px; border-radius: 12px; border: 1px solid transparent; background: var(--hub-surface); }
    .emoji-list button.on { border-color: var(--hub-accent); }
    .step { display: flex; gap: 6px; align-items: center; }
    .step ksh-emoji-picker { flex: none; }
    .step .st { flex: 1; min-width: 0; }
    .cels { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; padding: 12px; }
    .cel { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 8px; border-radius: 16px; text-align: center;
      border: 2px solid var(--hub-border); background: var(--hub-surface-2); }
    .cel.sel { border-color: var(--hub-accent); }
    .cel .ce { font-size: 34px; line-height: 1.1; } .cel b { font-size: 14px; } .cel small { color: var(--hub-muted); font-size: 12px; line-height: 1.25; }
    .pad { padding: 12px 16px; }
    .rewards { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
    .reward { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 10px 12px; text-align: center;
      background: var(--hub-surface); border: 1px solid var(--hub-border); border-radius: 18px; }
    .reward .re { font-size: 34px; line-height: 1.1; } .reward b { font-size: 14px; line-height: 1.2; }
    .reward .cost { color: #e2ac3f; font-weight: 800; }
    .reward.locked { opacity: .8; }
    .redit { position: absolute; top: 6px; right: 6px; width: 30px; height: 30px; border-radius: 50%; border: none; background: transparent; color: var(--hub-muted); --mdc-icon-size: 18px; display: flex; align-items: center; justify-content: center; }
    .pk + .pk { border-top: 1px solid var(--hub-border); } .pk .item { border-bottom: none; } .pkbar { padding: 0 14px 12px; }
    .pkbar .bar, .card.pad .bar { margin: 0 0 6px; } .pocketnote { display: block; margin: 0; }
    .seg.tabs { margin: 10px 0 6px; } .seg.tabs button { padding: 10px 4px; }
    .lateh { color: #e8685a; } .count.late { background: #e8685a; color: #2a0a07; }
    .stepwrap { border: 1px solid var(--hub-border); border-radius: 16px; padding: 8px; display: grid; gap: 6px; background: var(--hub-surface-2); }
    .stepdays { padding: 0 2px; }
    .daybtn { display: inline-flex; align-items: center; gap: 6px; border: none; background: none; color: var(--hub-muted); font-weight: 700; font-size: 12.5px; padding: 4px 4px; --mdc-icon-size: 16px; }
    .daybtn.some { color: var(--hub-accent); }
    .pin { text-align: center; font-size: 28px !important; letter-spacing: .4em; }
    .focus { text-align: center; padding: 18px 0 8px; }
    .fe { font-size: 72px; line-height: 1.1; }
    .ft { font-size: 26px; font-weight: 800; margin: 8px 0 18px; }
    .step-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 6px; background: none; border: none; text-align: left; font-size: 15px; font-weight: 600; --mdc-icon-size: 24px; border-radius: 12px; }
    .step-row ha-icon { color: var(--hub-muted); }
    .step-row.done { opacity: .6; text-decoration: line-through; } .step-row.done ha-icon { color: #4fd1a1; }
    .celebrate { text-align: center; padding: 10px 0 6px; } .celebrate h2 { margin: 4px 0; }
  `]}customElements.define("ksh-chores-module",q);
