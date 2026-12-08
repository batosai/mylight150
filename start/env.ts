/*
|--------------------------------------------------------------------------
| Environment variables service
|--------------------------------------------------------------------------
|
| The `Env.create` method creates an instance of the Env service. The
| service validates the environment variables and also cast values
| to JavaScript data types.
|
*/

import { Env } from '@adonisjs/core/env'

export default await Env.create(new URL('../', import.meta.url), {
  NODE_ENV: Env.schema.enum(['development', 'production', 'test'] as const),
  PORT: Env.schema.number(),
  APP_KEY: Env.schema.secret(),
  APP_URL: Env.schema.string({ format: 'url', tld: false }),
  HOST: Env.schema.string({ format: 'host' }),
  LOG_LEVEL: Env.schema.string(),

  REDIS_HOST: Env.schema.string({ format: 'host' }),
  REDIS_PORT: Env.schema.number(),
  REDIS_PASSWORD: Env.schema.secret.optional(),

  QUEUE_DRIVER: Env.schema.enum(['redis', 'database', 'sync'] as const),

  ADB_APP_PACKAGE_NAME: Env.schema.string(),
  ADB_DEVICE: Env.schema.string(),

  MYLIGHT_EMAIL: Env.schema.string.optional({ format: 'email' }),
  MYLIGHT_PASSWORD: Env.schema.secret.optional(),

  SSH: Env.schema.string.optional(),
  DEPLOY_PATH: Env.schema.string.optional(),
})
