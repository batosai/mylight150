import env from '#start/env'
import type { DeployConfig } from '@catapultjs/adonisjs'

export default {
  mode: 'upload',
  processManager: 'pm2',
  verbose: 3,
  hosts: [
    {
      name: 'production',
      ssh: env.get('SSH')!,
      deployPath: env.get('DEPLOY_PATH')!,
      healthcheck: {
        url: 'http://127.0.0.1:3333/api/battery',
        retries: 5,
      },
    },
  ],
} satisfies DeployConfig
