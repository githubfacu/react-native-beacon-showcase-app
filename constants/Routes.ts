import { AppRoute, SettingsRoute, ShowcaseRoute } from "@/infraestructure/interfaces/route.types";

export const vehicleRoutes: ShowcaseRoute[] = [
  {
    key: 'vehicle-toggle',
    title: 'Vehicular - Intermitente',
    icon: 'power-outline',
    name: 'vehicle-toggle/index',
    headerShown: false,
    kind: 'showcase',
    beacon: {
      type: 'vehicle',
      form: 'classic',
    },
    animation: {
      id: 'toggle-loop',
      loop: true,
      speed: 'normal',
    },
  },
  {
    key: 'vehicle-sequence',
    title: 'Vehicular - Secuencia',
    icon: 'reorder-two-outline',
    name: 'vehicle-sequence/index',
    headerShown: false,
    kind: 'showcase',
    beacon: {
      type: 'vehicle',
      form: 'compact',
    },
    animation: {
      id: 'sequence',
      loop: true,
      speed: 'slow',
    },
  },
];

export const roadsideRoutes: ShowcaseRoute[] = [
  {
    key: 'roadside-toggle',
    title: 'Vial - Intermitente',
    icon: 'warning-outline',
    name: 'roadside-toggle/index',
    headerShown: false,
    kind: 'showcase',
    beacon: {
      type: 'roadside',
      form: 'flat',
    },
    animation: {
      id: 'toggle-loop',
      loop: true,
      speed: 'normal',
    },
  },
  {
    key: 'roadside-sequence',
    title: 'Vial - Secuencia',
    icon: 'trail-sign-outline',
    name: 'roadside-sequence/index',
    headerShown: false,
    kind: 'showcase',
    beacon: {
      type: 'roadside',
      form: 'flat',
    },
    animation: {
      id: 'sequence',
      loop: true,
      speed: 'slow',
    },
  },
  {
    key: 'roadside-pulse',
    title: 'Vial - Pulso',
    icon: 'pulse-outline',
    name: 'roadside-pulse/index',
    headerShown: false,
    kind: 'showcase',
    beacon: {
      type: 'roadside',
      form: 'compact',
    },
    animation: {
      id: 'pulse',
      loop: true,
      speed: 'slow',
    },
  },
];

export const settingsRoutes: SettingsRoute[] = [
  {
    key: 'settings',
    title: 'Configuraciones',
    icon: 'settings-outline',
    name: 'settings/index',
    headerShown: true,
    kind: 'settings',
    settings: {
      allowColorChange: true,
      allowTransitionsChange: true,
    },
  },
];

export const allShowcaseRoutes: ShowcaseRoute[] = [
  ...vehicleRoutes,
  ...roadsideRoutes,
];

export const allRoutes: AppRoute[] = [
  ...settingsRoutes,
  ...allShowcaseRoutes,
];
