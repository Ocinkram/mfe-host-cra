const { ModuleFederationPlugin } = require('webpack').container

const remoteEntry =
  process.env.REACT_APP_POFCHAT_REMOTE_ENTRY ||
  'http://localhost:4174/assets/remoteEntry.js'

// Vite federation remoteEntry is ESM (import.meta). Webpack classic name@url
// script injection fails — load via dynamic import and adapt get/init.
const pofchatRemote = `promise new Promise((resolve, reject) => {
  import(/* webpackIgnore: true */ ${JSON.stringify(remoteEntry)})
    .then((container) => {
      const remote = container?.get ? container : container?.default
      if (!remote?.get || !remote?.init) {
        reject(
          new Error(
            'POFChat remoteEntry did not expose get/init (check ESM container shape).',
          ),
        )
        return
      }
      resolve({
        get: (request) => remote.get(request),
        init: (arg) => {
          try {
            return remote.init(arg)
          } catch (e) {
            // already initialized
          }
        },
      })
    })
    .catch(reject)
})`

module.exports = {
  webpack: {
    configure: (config) => {
      config.output.publicPath = 'auto'

      config.plugins.push(
        new ModuleFederationPlugin({
          name: 'host',
          remotes: {
            pofchat: pofchatRemote,
          },
          // Self-contained remote — do not share react / react-dom / Emotion / MUI
          shared: {},
        }),
      )

      return config
    },
  },
}
