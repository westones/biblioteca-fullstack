export interface AppTheme {
  colors: {
    bg: string
    surface: string
    surfaceAlt: string
    text: string
    muted: string
    border: string
    primary: string
    primaryDark: string
    primarySoft: string
    danger: string
    dangerSoft: string
    overlay: string
  }
  space: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
    xxl: string
  }
  radius: {
    sm: string
    md: string
    lg: string
  }
  shadow: {
    sm: string
    md: string
    lg: string
  }
  font: {
    body: string
    heading: string
    mono: string
    sizes: {
      xs: string
      sm: string
      md: string
      lg: string
      xl: string
      xxl: string
      xxxl: string
    }
  }
}

export const theme: AppTheme = {
  colors: {
    bg: '#f6f3ec',
    surface: '#ffffff',
    surfaceAlt: '#efeae0',
    text: '#1d1b18',
    muted: '#6f6862',
    border: '#e3ddd2',
    primary: '#2a6857',
    primaryDark: '#1f4f42',
    primarySoft: '#e4efe9',
    danger: '#b23a2f',
    dangerSoft: '#f7e6e3',
    overlay: 'rgba(29, 27, 24, 0.5)',
  },
  space: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '40px',
    xxl: '64px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '14px',
  },
  shadow: {
    sm: '0 1px 2px rgba(29, 27, 24, 0.06)',
    md: '0 8px 24px rgba(29, 27, 24, 0.07)',
    lg: '0 20px 40px rgba(29, 27, 24, 0.14)',
  },
  font: {
    body: "system-ui, -apple-system, 'Segoe UI', sans-serif",
    heading: "Georgia, 'Iowan Old Style', 'Times New Roman', serif",
    mono: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
    sizes: {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '20px',
      xl: '28px',
      xxl: '40px',
      xxxl: '56px',
    },
  },
}
