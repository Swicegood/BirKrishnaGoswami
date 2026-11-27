// Local CarPlay device testing uses a separate app identity and data container.
// Leave BKG_CARPLAY_TEST unset for the normal app configuration.
module.exports = ({ config }) => {
  const mode = process.env.BKG_CARPLAY_TEST;
  if (!mode) return config;
  if (mode !== '1') throw new Error('BKG_CARPLAY_TEST must be 1 or unset.');
  const extra = { ...config.extra, carPlayTest: true };
  // This variant is built locally; never link it to the production EAS project.
  delete extra.eas;
  return {
    ...config,
    scheme: 'bkgcarplaytest',
    ios: {
      ...config.ios,
      bundleIdentifier: 'com.isckon.birkrishnagoswami.carplaytest',
      buildNumber: '1',
      infoPlist: {
        ...config.ios?.infoPlist,
        CFBundleDisplayName: 'BKG CarPlay Test',
      },
    },
    extra,
    plugins: [...(config.plugins || []), './plugins/withIosCarPlayTest'],
  };
};
