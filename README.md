# mrenroke-base-reactnative

Plantilla base para proyectos React Native con Expo. Incluye navegación, internacionalización y una estructura de carpetas lista para escalar.

## Stack

- **React Native** 0.81 + **Expo** 54
- **TypeScript**
- **React Navigation** (stack + bottom tabs)
- **expo-localization** + **i18n-js** para internacionalización

## Arrancar el proyecto

```bash
npm install
npm start        # Expo DevTools
npm run android  # Android
npm run ios      # iOS
npm run web      # Web
```

---

## Estructura de carpetas

```
mrenroke-base-reactnative/
├── App.tsx                  # Punto de entrada de la app
├── index.ts                 # Registro del componente raíz
├── app.json                 # Configuración de Expo
├── tsconfig.json            # Configuración de TypeScript
│
├── assets/                  # Assets globales de Expo (icono, splash, favicon)
│
├── src/                     # Código fuente del proyecto real
│   ├── assets/
│   │   ├── fonts/           # Fuentes tipográficas (.ttf, .otf)
│   │   ├── icons/           # Iconos SVG o PNG
│   │   └── images/          # Imágenes estáticas
│   ├── components/          # Componentes reutilizables globales
│   ├── contexts/            # React Contexts (estado global ligero)
│   ├── hooks/               # Custom hooks
│   ├── i18n/                # Configuración de internacionalización
│   ├── navigation/          # Navegadores (stack, tabs, etc.)
│   │   └── AppNavigator.tsx
│   ├── screens/             # Pantallas de la app
│   │   └── Home/
│   │       ├── Home.tsx
│   │       └── index.ts
│   ├── services/            # Llamadas a APIs y servicios externos
│   ├── store/               # Estado global (Redux, Zustand, etc.)
│   └── utils/               # Funciones de utilidad puras
│
└── src-example/             # Ejemplos de referencia (no se usa en producción)

---

## Convenciones

- Cada componente, pantalla, hook o servicio vive en **su propia carpeta** con su nombre.
- Se exporta mediante un `index.ts` para simplificar los imports.
- El alias `@/` apunta a `src/` (configurado en `tsconfig.json`).
- `src-example/` sirve como guía de implementación. Copia lo que necesites a `src/` y adáptalo.