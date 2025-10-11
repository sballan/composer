// Entry point for the build script in your package.json
import "@hotwired/turbo-rails"
import "./controllers"
import { initDemo } from "./demo.ts"

// Initialize TypeScript demo
initDemo()
