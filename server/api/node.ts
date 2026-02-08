const runtimeConfig = useRuntimeConfig()

export default defineEventHandler(() => {
  return fetch(runtimeConfig.storjApiUrl + '/api/sno/').then(res => res.json()).then(async (node) => {
    // @ts-expect-error - The API response is not typed, so we need to ignore the type error here
    const satelliteIds = node.satellites.map((satellite: object) => satellite.id)
    const satelitesPromises = satelliteIds.map((satelliteId: string) => {
      return fetch(runtimeConfig.storjApiUrl + '/api/sno/satellite/' + satelliteId).then(res => res.json())
    })
    const satellites = await Promise.all(satelitesPromises)
    return {
      apiUrl: runtimeConfig.storjApiUrl,
      node,
      satellites
    }
  }).catch((error) => { throw createError({ statusCode: 500, message: 'Failed to fetch data from Storj API: ' + error }) })
})
