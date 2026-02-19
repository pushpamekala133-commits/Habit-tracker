(function(){
  const KEY = 'habitTracker:v1';

  function load(){
    try{ const raw = localStorage.getItem(KEY); return raw? JSON.parse(raw) : {}; }catch(e){return{}} 
  }
  function save(data){ localStorage.setItem(KEY, JSON.stringify(data)); }

  function addHabit(name){ if(!name) return; const data = load(); if(data[name]) return; data[name] = {}; save(data); return data; }
  function deleteHabit(name){ const data = load(); delete data[name]; save(data); return data; }

  function toggleCompletion(habit, dateStr){ const data = load(); if(!data[habit]) return; const has = !!data[habit][dateStr]; if(has) delete data[habit][dateStr]; else data[habit][dateStr] = true; save(data); return !has; }

  function setCompletion(habit, dateStr, val){ const data = load(); if(!data[habit]) return; if(val) data[habit][dateStr] = true; else delete data[habit][dateStr]; save(data); }

  function getCountsByDate(){ const data = load(); const map = {}; Object.keys(data).forEach(h=>{ Object.keys(data[h]).forEach(d=>{ map[d] = (map[d]||0)+1 }) }); return map; }

  function getHabits(){ return Object.keys(load()); }
  function getData(){ return load(); }

  window.Storage = { addHabit, deleteHabit, toggleCompletion, setCompletion, getCountsByDate, getHabits, getData, save }
})();
