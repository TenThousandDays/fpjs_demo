import FingerprintJS from '@fingerprintjs/fingerprintjs'

const fp = await FingerprintJS.load({
  monitoring: false
})

const result = await fp.get()

console.log('visitorId:', result.visitorId)
console.log('confidence:', result.confidence.score)
console.log('version:', result.version)
console.log('components:', result.components)

document.getElementById('visitorId').textContent = result.visitorId
document.getElementById('confidence').textContent = result.confidence.score
document.getElementById('version').textContent = result.version

document.getElementById('components').textContent =
  JSON.stringify(result.components, null, 2)
  