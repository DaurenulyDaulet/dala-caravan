const panel = document.querySelector('main')
function show(html, actions) {
  panel.innerHTML = html
  for (const [label, run] of actions) {
    const button = document.createElement('button')
    button.textContent = label
    button.onclick = run
    panel.append(button)
  }
}

function play(step=0, day=0, water=7, cargo=4, coins=2) {
  const costs = [2,3,2,4,3,2]
  const cost = costs[step]
  const forecast = costs.map((c,j)=>j<step?'✓':j===step?'['+c+']':c).join(' → ')
  const stats = '<details open><summary>Расход воды по переходам</summary>'+forecast+'</details>' + '<progress max="6" value="'+step+'"></progress><p>Дней прошло '+day+' / 10 · Вода '+water+' · Тюки '+cargo+' · Монеты '+coins+'</p>'
  const moves = []
  if (water >= cost) moves.push(['Прямой путь · 1 день',()=>play(step+1,day+1,water-cost,cargo,coins)])
  if (water >= 1) moves.push(['Вдоль реки · 2 дня, 1 вода',()=>play(step+1,day+2,water-1,cargo,coins)])
  if (coins >= 2) moves.push(['Купить 5 воды · 2 монеты, 1 день',()=>play(step,day+1,water+5,cargo,coins-2)])
  if (cargo > 2) moves.push(['Продать тюк · +2 монеты',()=>play(step,day,water,cargo-1,coins+2)])
  const end = day>10 ? 'Срок истёк' : step===6 ? 'Отрар! Доставлено тюков — '+cargo+'. Счёт — '+(cargo*10+coins+10-day) : day===10 ? 'Срок истёк' : !moves.length ? 'Запасы исчерпаны' : ''
  show(stats+'<b>'+(end || 'Переход '+(step+1)+' · напрямую нужно воды — '+cost)+'</b><p>'+(end?'Отрар также встречается в источниках под именем Фараб.':'Сохраните тюки для большего счёта.')+'</p>',[...(end?[]:moves),['Сначала',()=>play()]])
}
play()
