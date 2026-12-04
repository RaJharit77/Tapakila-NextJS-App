
import "./commands";

// ============================================
// TYPES
// ============================================

interface TestAfterRunAttributes {
  title: string | string[];
  state?: string;
}

interface TestRetryAttributes {
  currentRetry: number;
  retries: number;
}

// ============================================
// CONSOLE CONFIGURATION
// ============================================

// Masquer les logs console.log de l'application
const app = window.top as (Window & { console: Console }) | null;

if (app) {
  app.console.log = () => undefined;
}

// ============================================
// ERROR HANDLING
// ============================================

// Ignorer les exceptions non interceptées de l'application
Cypress.on("uncaught:exception", () => {
  return false;
});

// ============================================
// TEST LIFECYCLE
// ============================================

// Résultat après chaque test
Cypress.on(
  "test:after:run",
  (attributes: TestAfterRunAttributes) => {
    console.log(
      `Test "${attributes.title}" completed with status: ${attributes.state ?? "unknown"
      }`
    );
  }
);

// ============================================
// TEST RETRY
// ============================================

// Informations lors d'une nouvelle tentative
Cypress.on(
  "test:retry",
  (attributes: TestRetryAttributes) => {
    console.log(
      `Retrying test (attempt ${attributes.currentRetry} of ${attributes.retries})`
    );
  }
);
