import { Ionicons } from '@expo/vector-icons';

export type ScreenKind =
  | 'showcase'
  | 'settings'
  | 'ui-demo';

export interface AppRouteBase {
  key: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
  headerShown?: boolean;
  kind: ScreenKind;
}

export type BeaconType =
  | 'vehicle'
  | 'personal'
  | 'roadside';

export type BeaconForm =
  | 'classic'
  | 'compact'
  | 'flat';

export type BeaconAnimationId =
  | 'toggle-loop'
  | 'pulse'
  | 'sequence';

export interface ShowcaseRoute extends AppRouteBase {
  kind: 'showcase';

  beacon: {
    type: BeaconType;
    form: BeaconForm;
  };

  animation: {
    id: BeaconAnimationId;
    loop: boolean;
    speed?: 'slow' | 'normal' | 'fast';
  };
}

export interface SettingsRoute extends AppRouteBase {
  kind: 'settings';

  settings: {
    allowColorChange: boolean;
    allowTransitionsChange: boolean;
  };
}

export type AppRoute =
  | ShowcaseRoute
  | SettingsRoute
