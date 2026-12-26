import config from "./app.json"
const IS_DEV = process.env.APP_VARIANT === "development";

export default {
  ...config.expo,
  name: IS_DEV ? 'TetrioRN-Dev' : 'TetrioRN',
  slug: 'tetrio-rn',
  android: {
    ...config.expo.android,
    package: IS_DEV
    ? 'xyz.flaze.tetriorn.dev'
    : 'xyz.flaze.tetriorn'
  }
}