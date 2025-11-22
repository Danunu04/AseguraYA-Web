    import Lara from '@primeng/themes/lara';

    const LaraTheme: any = Lara;

    const CustomTheme: any = {
    ...LaraTheme,

    semantic: {
        ...LaraTheme.semantic,

        // ----- PRIMARY COLOR (VERDE SUAVE) -----
        primary: {
        ...LaraTheme.semantic?.primary,
        color: '#22c55e', // Verde base
        hoverColor: '#16a34a', // Hover
        activeColor: '#15803d', // Presionado
        contrastColor: '#ffffff', // Texto sobre verde
        },

        // ----- COLOR SCHEME LIGHT -----
        colorScheme: {
        ...LaraTheme.semantic?.colorScheme,

        light: {
            ...LaraTheme.semantic?.colorScheme?.light,

            // Fondo general del tema claro
            surface: {
            background: '#ffffff',
            hoverBackground: '#f4f4f5',
            activeBackground: '#e4e4e7',
            borderColor: '#e5e7eb',
            color: '#1f2937',
            },

            // Navegación (como Menubar / Sidebar)
            navigation: {
            ...LaraTheme.semantic?.colorScheme?.light?.navigation,
            item: {
                ...LaraTheme.semantic?.colorScheme?.light?.navigation?.item,
                background: '#ffffff',
                hoverBackground: '#f3f4f6',
                activeBackground: '#e2e8f0',
                color: '#334155',
                hoverColor: '#1e293b',
                activeColor: '#0f172a',
                focusBackground: '#e0f2fe',

                icon: {
                ...LaraTheme.semantic?.colorScheme?.light?.navigation?.item?.icon,
                color: '#334155',
                focusColor: '#1e293b',
                activeColor: '#0f172a',
                },
            },
            },
        },
        },
    },

    menubar: {
        ...LaraTheme.menubar,
        background: '#22c55e',

        root: {
        ...LaraTheme.menubar?.root,
        background: '#22c55e',
        color: '#ffffff',
        },

        colorScheme: {
        ...LaraTheme.menubar?.colorScheme,

        light: {
            ...LaraTheme.menubar?.colorScheme?.light,

            root: {
            ...LaraTheme.menubar?.colorScheme?.light?.root,
            background: '#22c55e',
            color: '#ffffff',
            borderColor: '#15803d',
            },

            item: {
            ...LaraTheme.menubar?.colorScheme?.light?.item,
            color: '#ffffff',
            hoverBackground: '#16a34a',
            activeBackground: '#15803d',
            },
        },
        },
    },
    };
    // Export default and named to allow both import styles.
    export default CustomTheme;
    export { CustomTheme };
