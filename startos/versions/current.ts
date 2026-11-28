import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.2:2',
  releaseNotes: {
    en_US: 'YouTube mirrors reconnect automatically after a brief interruption to the RTMP connection.',
    es_ES: 'Las retransmisiones de YouTube se reconectan automáticamente tras una breve interrupción de la conexión RTMP.',
    de_DE: 'YouTube-Streams verbinden sich nach einer kurzen Unterbrechung der RTMP-Verbindung automatisch neu.',
    pl_PL: 'Transmisje z YouTube automatycznie wznawiają połączenie po krótkiej przerwie w połączeniu RTMP.',
    fr_FR: 'Les flux YouTube se reconnectent automatiquement après une brève interruption de la connexion RTMP.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
