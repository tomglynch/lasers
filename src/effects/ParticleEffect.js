/**
 * Particle effect visualization
 */

/**
 * Create new particles on beat
 * @param {Object} dimensions - Canvas dimensions
 * @param {Object} settings - Visualization settings
 * @returns {Array} Array of new particle objects
 */
export function createParticles(dimensions, settings) {
    const particles = [];
    for (let i = 0; i < 5; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 4;
        particles.push({
            x: dimensions.width / 2,
            y: dimensions.height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: settings.particleSize,
            life: 1.0
        });
    }
    return particles;
}

/**
 * Update and draw particles
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context
 * @param {Array} particles - Array of particle objects
 * @param {Object} settings - Visualization settings
 * @param {Object} rgbColor - Cached RGB color values {r, g, b}
 * @returns {Array} Updated array of particles
 */
export function updateParticles(ctx, particles, settings, rgbColor) {
    const { r, g, b } = rgbColor;
    return particles.filter(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.02;

        if (particle.life > 0) {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${particle.life})`;
            ctx.fill();
            return true;
        }
        return false;
    });
}
