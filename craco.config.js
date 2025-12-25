module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Enable filesystem caching for faster subsequent builds
      webpackConfig.cache = {
        type: 'filesystem',
        buildDependencies: {
          config: [__filename],
        },
      };
      
      // Optimize for development
      if (process.env.NODE_ENV === 'development') {
        // Reduce source map detail for faster builds
        webpackConfig.devtool = 'eval-cheap-module-source-map';
      }

      return webpackConfig;
    },
  },
};
