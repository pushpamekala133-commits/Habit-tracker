(function(){
  function init(){
    document.getElementById('add-habit-btn').addEventListener('click', onAdd);
    document.getElementById('habit-input').addEventListener('keydown', (e)=>{ if(e.key==='Enter') onAdd(); });
    document.getElementById('modal-close').addEventListener('click', ()=>{ document.getElementById('day-modal').classList.add('hidden'); });
    document.getElementById('day-modal').addEventListener('click', (e)=>{ if(e.target.id==='day-modal') e.currentTarget.classList.add('hidden'); });
    // initial render
    ensureSampleHabits();
    window.Habits.render(); window.Calendar.render(); window.Stats.render();
  }

  function onAdd(){ const v = document.getElementById('habit-input').value.trim(); if(!v) return alert('Enter habit name'); window.Storage.addHabit(v); document.getElementById('habit-input').value=''; window.Habits.render(); window.Calendar.render(); window.Stats.render(); }

  function ensureSampleHabits(){ const data = window.Storage.getData(); if(Object.keys(data).length===0){ window.Storage.addHabit('Study 2 hours'); window.Storage.addHabit('Workout'); window.Storage.addHabit('Read book'); }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
