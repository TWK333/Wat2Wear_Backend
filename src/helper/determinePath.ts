import configuration from '../config/configuration';

export const determinePath = (): string => {
  const env = configuration().node_env;

  if (env === 'production') {
    return 'dist/';
  }

  return 'src/';
};
