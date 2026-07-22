/**
 * Logger utility for consistent logging across tests
 */
export class Logger {
  static info(message: string): void {
    console.log(`[INFO] ${new Date().toISOString()}: ${message}`);
  }

  static error(message: string): void {
    console.error(`[ERROR] ${new Date().toISOString()}: ${message}`);
  }

  static warn(message: string): void {
    console.warn(`[WARN] ${new Date().toISOString()}: ${message}`);
  }

  static debug(message: string): void {
    console.debug(`[DEBUG] ${new Date().toISOString()}: ${message}`);
  }

  static step(stepNumber: number, description: string): void {
    console.log(`\n[STEP ${stepNumber}] ${description}`);
  }

  static testStart(testName: string): void {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`TEST START: ${testName}`);
    console.log(`${'='.repeat(60)}\n`);
  }

  static testEnd(testName: string): void {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`TEST END: ${testName}`);
    console.log(`${'='.repeat(60)}\n`);
  }
}
