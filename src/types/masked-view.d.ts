/** The package's own types use `NativeMethods`, which React Native 0.88 no longer has. The rest is the same. */
declare module '@react-native-masked-view/masked-view' {
  import type { ComponentType, ReactElement } from 'react';
  import type { ViewProps } from 'react-native';

  const MaskedView: ComponentType<ViewProps & { maskElement: ReactElement }>;
  export default MaskedView;
}
