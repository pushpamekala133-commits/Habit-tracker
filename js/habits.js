(function(){
  const listEl = () => document.getElementById('habits-list');

  function render(){
    const data = window.Storage.getData();
    const container = listEl(); container.innerHTML='';
    const names = Object.keys(data);
    if(names.length===0){ container.innerHTML = '<div class="habit"><div class="habit-head">No habits yet — add one above.</div></div>'; return }

    names.forEach(name=>{
      const box = document.createElement('div'); box.className='habit';
      const head = document.createElement('div'); head.className='habit-head';
      const left = document.createElement('div'); left.innerHTML=`<div class="habit-name">${escapeHtml(name)}</div>`;
      const actions = document.createElement('div'); actions.className='habit-actions';

      const todayChk = document.createElement('input'); todayChk.type='checkbox'; todayChk.title='Mark today complete';
      const today = isoToday(); todayChk.checked = !!(data[name] && data[name][today]);
      todayChk.addEventListener('change',()=>{ window.Storage.toggleCompletion(name,today); render(); window.Calendar.render(); window.Stats.render(); });

      const expandBtn = document.createElement('button'); expandBtn.className='small-btn'; expandBtn.textContent='Recent';
      const delBtn = document.createElement('button'); delBtn.className='small-btn'; delBtn.textContent='Delete';
      delBtn.addEventListener('click',()=>{ if(confirm('Delete habit "'+name+'"?')){ window.Storage.deleteHabit(name); render(); window.Calendar.render(); window.Stats.render(); }});

      actions.appendChild(todayChk); actions.appendChild(expandBtn); actions.appendChild(delBtn);
      head.appendChild(left); head.appendChild(actions);
      box.appendChild(head);

      const recent = document.createElement('div'); recent.className='recent-days hidden';
      expandBtn.addEventListener('click',()=>{
        if(recent.innerHTML==='') buildRecentGrid(recent,name);
        recent.classList.toggle('hidden');
      });
      box.appendChild(recent);
      container.appendChild(box);
    });
  }

  function buildRecentGrid(container,name){ container.innerHTML=''; const data = window.Storage.getData(); const today = new Date(); for(let i=0;i<365;i++){ const d = new Date(); d.setDate(today.getDate()-i); const ds = isoDate(d); const cb = document.createElement('input'); cb.type='checkbox'; cb.className='day-checkbox'; cb.checked = !!(data[name] && data[name][ds]); cb.title = ds; cb.addEventListener('change',()=>{ window.Storage.setCompletion(name,ds,cb.checked); window.Calendar.render(); window.Stats.render(); }); container.appendChild(cb); } }

  function isoToday(){ return isoDate(new Date()); }
  function isoDate(d){ return d.toISOString().slice(0,10); }
  function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }

  window.Habits = { render }
})();
