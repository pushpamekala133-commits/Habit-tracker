(function(){
  function render(){
    const data = window.Storage.getData();
    const counts = window.Storage.getCountsByDate();
    const totalHabits = Object.keys(data).length;
    const totalCompletions = Object.keys(data).reduce((acc,h)=> acc + Object.keys(data[h]).length, 0);

    const today = new Date(); const isoToday = today.toISOString().slice(0,10);
    const days = buildPastDays(365);
    const daysWith = days.filter(d => (counts[d]||0) > 0);

    const currentStreak = calcCurrentStreak(days, counts);
    const longest = calcLongestStreak(days, counts);
    const percent = Math.round((daysWith.length / days.length) * 100);

    document.getElementById('stat-total-habits').textContent = totalHabits;
    document.getElementById('stat-total-completions').textContent = totalCompletions;
    document.getElementById('stat-current-streak').textContent = currentStreak;
    document.getElementById('stat-longest-streak').textContent = longest;
    document.getElementById('stat-percent').textContent = percent + '%';
  }

  function buildPastDays(n){ const arr = []; for(let i=0;i<n;i++){ const d=new Date(); d.setDate(d.getDate()-i); arr.push(d.toISOString().slice(0,10)); } return arr; }

  function calcCurrentStreak(days, counts){ let s=0; for(let i=0;i<days.length;i++){ const has = !!(counts[days[i]]); if(has) s++; else break; } return s; }

  function calcLongestStreak(days, counts){ let best=0, cur=0; for(let i=days.length-1;i>=0;i--){ const has = !!(counts[days[i]]); if(has) cur++; else { best = Math.max(best,cur); cur=0; } } best = Math.max(best,cur); return best; }

  window.Stats = { render }
})();
