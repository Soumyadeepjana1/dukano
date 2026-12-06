package com.dukano.app.data

/**
 * Local-first source of truth for the dashboard. The interface is intentionally
 * async so Room/DataStore implementations can be dropped in later without
 * touching the UI layer.
 */
interface HomeRepository {
    suspend fun loadHome(): HomeData
}

class InMemoryHomeRepository : HomeRepository {
    override suspend fun loadHome(): HomeData = sampleHomeData()
}
