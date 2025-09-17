// Simple console-based logger for KrishiMitra app

interface LogLevel {
  INFO: 'info'
  WARN: 'warn'
  ERROR: 'error'
  DEBUG: 'debug'
}

const LOG_LEVELS: LogLevel = {
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error',
  DEBUG: 'debug'
}

class SimpleLogger {
  private getTimestamp(): string {
    return new Date().toISOString()
  }

  private formatMessage(level: string, message: string, data?: any): string {
    const timestamp = this.getTimestamp()
    const baseMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`
    
    if (data) {
      return `${baseMessage} ${JSON.stringify(data)}`
    }
    
    return baseMessage
  }

  info(message: string, data?: any): void {
    console.log(this.formatMessage(LOG_LEVELS.INFO, message, data))
  }

  warn(message: string, data?: any): void {
    console.warn(this.formatMessage(LOG_LEVELS.WARN, message, data))
  }

  error(message: string, error?: Error | any): void {
    const formattedMessage = this.formatMessage(LOG_LEVELS.ERROR, message, error)
    console.error(formattedMessage)
    
    if (error instanceof Error && error.stack) {
      console.error(`Stack trace: ${error.stack}`)
    }
  }

  debug(message: string, data?: any): void {
    if (process.env.NODE_ENV === 'development') {
      console.debug(this.formatMessage(LOG_LEVELS.DEBUG, message, data))
    }
  }
}

const logger = new SimpleLogger()

export default logger