const fs = require('fs')
const path = 'd:/projects/me/shora/frontend/src/pages/council/HouseholdFormPage.tsx'
const divOpen = '<' + 'di' + 'v'
let t = fs.readFileSync(path, 'utf8')
t = t.split('<motion').join(divOpen)
fs.writeFileSync(path, t)
console.log('done', t.includes('<motion'), t.includes(divOpen))
