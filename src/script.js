// Canvas Playground - Particle System
// Click anywhere to spawn particles!

const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')
const particleCountEl = document.getElementById('particle-count')
const fpsEl = document.getElementById('fps')
const clearBtn = document.getElementById('btn-clear')

// High DPI support
function setupCanvas() {
  const rect = canvas.getBoundingClientRect()
  const dpr = window.devicePixelRatio || 1
  canvas.width = rect.width * dpr
  canvas.height = rect.height * dpr
  ctx.scale(dpr, dpr)
  canvas.style.width = rect.width + 'px'
  canvas.style.height = rect.height + 'px'
}

setupCanvas()
window.addEventListener('resize', setupCanvas)

// Particle class
class Particle {
  constructor(x, y) {
    this.x = x
    this.y = y
    this.size = Math.random() * 8 + 4
    this.speedX = (Math.random() - 0.5) * 4
    this.speedY = (Math.random() - 0.5) * 4
    this.life = 1
    this.decay = Math.random() * 0.01 + 0.005
    this.hue = Math.random() * 60 + 260 // Purple to pink range
  }
  
  update(mouseX, mouseY) {
    // Move towards mouse slightly
    if (mouseX && mouseY) {
      const dx = mouseX - this.x
      const dy = mouseY - this.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 150) {
        this.speedX += dx * 0.001
        this.speedY += dy * 0.001
      }
    }
    
    this.x += this.speedX
    this.y += this.speedY
    this.speedX *= 0.99
    this.speedY *= 0.99
    this.life -= this.decay
    this.size *= 0.995
  }
  
  draw() {
    ctx.save()
    ctx.globalAlpha = this.life
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = `hsl(${this.hue}, 80%, 60%)`
    ctx.shadowColor = `hsl(${this.hue}, 80%, 60%)`
    ctx.shadowBlur = 20
    ctx.fill()
    ctx.restore()
  }
}

// State
let particles = []
let mouseX = null
let mouseY = null
let lastTime = performance.now()
let frameCount = 0
let fps = 60

// Spawn particles
function spawnParticles(x, y, count = 10) {
  for (let i = 0; i < count; i++) {
    particles.push(new Particle(x, y))
  }
}

// Event listeners
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  spawnParticles(x, y, 20)
  console.log('Spawned particles at', x, y)
})

canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect()
  mouseX = e.clientX - rect.left
  mouseY = e.clientY - rect.top
  
  // Spawn particles on move occasionally
  if (Math.random() > 0.7) {
    spawnParticles(mouseX, mouseY, 2)
  }
})

canvas.addEventListener('mouseleave', () => {
  mouseX = null
  mouseY = null
})

clearBtn.addEventListener('click', () => {
  particles = []
  console.log('Cleared all particles')
})

// Animation loop
function animate(currentTime) {
  // Calculate FPS
  frameCount++
  if (currentTime - lastTime >= 1000) {
    fps = frameCount
    frameCount = 0
    lastTime = currentTime
    fpsEl.textContent = fps
  }
  
  // Clear canvas with trail effect
  ctx.fillStyle = 'rgba(9, 9, 11, 0.1)'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  // Update and draw particles
  particles = particles.filter(p => p.life > 0 && p.size > 0.5)
  
  particles.forEach(particle => {
    particle.update(mouseX, mouseY)
    particle.draw()
  })
  
  // Update particle count
  particleCountEl.textContent = particles.length
  
  requestAnimationFrame(animate)
}

// Initial particles
for (let i = 0; i < 5; i++) {
  const rect = canvas.getBoundingClientRect()
  spawnParticles(
    Math.random() * rect.width,
    Math.random() * rect.height,
    5
  )
}

animate(performance.now())
console.log('Canvas initialized! Click to add particles.')