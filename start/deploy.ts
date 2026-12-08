type DeploymentCommands = typeof import('@catapultjs/adonisjs/commands')
import type { RegisterTasks } from '@catapultjs/adonisjs'

function resolveDeploymentCommands() {
  try {
    return import.meta.resolve('@catapultjs/adonisjs/commands')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ERR_MODULE_NOT_FOUND') {
      throw error
    }
  }
}

const commandsUrl = resolveDeploymentCommands()
const commands: DeploymentCommands | undefined = commandsUrl ? await import(commandsUrl) : undefined

export async function getMetaData() {
  return commands?.getMetaData() ?? []
}

export async function getCommand(metadata: Parameters<DeploymentCommands['getCommand']>[0]) {
  return commands?.getCommand(metadata) ?? null
}

// ============================================

export const registerTasks: RegisterTasks = ({ remove, task, desc, cd, run, bin }) => {
  remove('ace:migration:run')

  desc('Lists the registered queue schedules')
  task('queue:scheduler:list', () => {
    cd('{{current_path}}')
    run(`${bin('node')} ace queue:scheduler:list`)
  })

  desc('Queues a battery reading from the Android UI')
  task('battery:refresh', () => {
    cd('{{current_path}}')
    run(`${bin('node')} ace battery:refresh`)
  })

  desc('Checks the mylight Android session')
  task('mylight:status', () => {
    cd('{{current_path}}')
    run(`${bin('node')} ace mylight:status`)
  })

  desc('Reconnects mylight if the Android session is disconnected')
  task('mylight:reconnect', () => {
    cd('{{current_path}}')
    run(`${bin('node')} ace mylight:reconnect`)
  })
}
