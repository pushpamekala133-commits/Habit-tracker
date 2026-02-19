(function(){
  const containerId = 'heatmap-container';

  function render(){
    const container = document.getElementById(containerId); container.innerHTML='';
    const counts = window.Storage.getCountsByDate();
    const now = new Date();
    const year = now.getFullYear();
    // Render months for the current calendar year: Jan -> Dec
    for(let month=0; month<12; month++){
      const d = new Date(year, month, 1);
      const monthWrap = document.createElement('div');
      const label = document.createElement('div'); label.className='month-label'; label.textContent = d.toLocaleString(undefined,{month:'short',year:'numeric'});
      monthWrap.appendChild(label);
      const grid = document.createElement('div'); grid.className='month';
      const daysInMonth = new Date(d.getFullYear(), d.getMonth()+1,0).getDate();
      const startWeekday = new Date(d.getFullYear(), d.getMonth(),1).getDay();
      for(let i=0;i<startWeekday;i++){ const spacer = document.createElement('div'); spacer.className='day-square level-0'; grid.appendChild(spacer); }
      for(let day=1; day<=daysInMonth; day++){
        const cur = new Date(d.getFullYear(), d.getMonth(), day);
        const ds = cur.toISOString().slice(0,10);
        const count = counts[ds]||0;
        const el = document.createElement('div'); el.className='day-square level-'+levelFor(count); el.dataset.date = ds; el.title = ds + ' — ' + count + ' completions';
        el.addEventListener('click', onDayClick);
        grid.appendChild(el);
      }
      monthWrap.appendChild(grid);
      container.appendChild(monthWrap);
    }
  }

  function levelFor(count){ if(count<=0) return 0; if(count===1) return 1; if(count===2) return 2; return 3; }

  function onDayClick(e){ const date = e.currentTarget.dataset.date; openModal(date); }

  function openModal(dateStr){ const modal = document.getElementById('day-modal'); document.getElementById('modal-date').textContent = dateStr; const modalHabits = document.getElementById('modal-habits'); modalHabits.innerHTML=''; const data = window.Storage.getData(); const names = Object.keys(data);
    if(names.length===0) modalHabits.innerHTML = '<div>No habits yet.</div>';
    names.forEach(name=>{
      const row = document.createElement('div'); row.className='modal-habit';
      const lbl = document.createElement('div'); lbl.textContent = name;
      const cb = document.createElement('input'); cb.type='checkbox'; cb.checked = !!(data[name] && data[name][dateStr]); cb.addEventListener('change',()=>{ window.Storage.setCompletion(name,dateStr,cb.checked); render(); window.Habits.render(); window.Stats.render(); });
      row.appendChild(lbl); row.appendChild(cb); modalHabits.appendChild(row);
    });
    document.getElementById('modal-close').onclick = ()=>{ modal.classList.add('hidden'); };
    modal.classList.remove('hidden');
  }

  window.Calendar = { render, openModal }
})();
