/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import redis from '@adonisjs/redis/services/main'
import RefreshBattery from '#jobs/refresh_battery'

router.get('/api/battery', async () => {
  const redisMain = redis.connection('main')
  const capacity = (await redisMain.get('mylight150_capacity')) ?? '0'

  return {
    capacity: Number.parseInt(capacity, 10),
  }
})

router.post('/api/battery/refresh', async ({ response }) => {
  await RefreshBattery.dispatch({})

  return response.status(202).json({ queued: true })
})
