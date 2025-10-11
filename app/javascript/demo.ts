// TypeScript Demo - Shows a welcome message with current time
export function initDemo(): void {
  console.log('🎵 TypeScript is working!');

  // Create a styled banner element
  const banner = document.createElement('div');
  banner.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px 30px;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    font-family: system-ui, -apple-system, sans-serif;
    z-index: 9999;
    animation: slideIn 0.5s ease-out;
  `;

  const getCurrentTime = (): string => {
    const now = new Date();
    return now.toLocaleTimeString();
  };

  banner.innerHTML = `
    <div style="font-size: 18px; font-weight: bold; margin-bottom: 8px;">
      🎵 TypeScript + esbuild Working!
    </div>
    <div style="font-size: 14px; opacity: 0.9;">
      Loaded at: ${getCurrentTime()}
    </div>
  `;

  // Add keyframe animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.appendChild(banner);
    });
  } else {
    document.body.appendChild(banner);
  }

  // Auto-hide after 5 seconds
  setTimeout(() => {
    banner.style.transition = 'opacity 0.5s ease-out';
    banner.style.opacity = '0';
    setTimeout(() => banner.remove(), 500);
  }, 5000);
}
