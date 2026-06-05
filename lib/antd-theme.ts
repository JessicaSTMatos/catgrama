import type { ThemeConfig } from 'antd'

/**
 * Tema Catgrama — Abrigo Balaio de Gato
 * Visual: acolhedor, premium, emocional. Inspirado em Airbnb / Linear / Apple.
 */
const catgramaTheme: ThemeConfig = {
  token: {
    // ─── Cores principais ────────────────────────────────────────
    colorPrimary: '#B6D900',
    colorPrimaryBg: '#F6FCD0',
    colorPrimaryBgHover: '#EEF7B0',
    colorPrimaryBorder: '#DDEB8C',
    colorPrimaryHover: '#C8EE00',
    colorPrimaryActive: '#8FA900',
    colorPrimaryTextHover: '#8FA900',
    colorPrimaryText: '#6E8300',

    colorSuccess: '#A9D100',
    colorWarning: '#F59E0B',
    colorError: '#EF4444',
    colorInfo: '#5BB9D6',

    // ─── Backgrounds ─────────────────────────────────────────────
    colorBgBase: '#FFF8E8',
    colorBgContainer: '#FFFFFF',
    colorBgLayout: '#FFF8E8',
    colorBgElevated: '#FFFFFF',
    colorBgSpotlight: '#F8F3E7',
    colorBgMask: 'rgba(30, 30, 30, 0.40)',

    // ─── Textos ───────────────────────────────────────────────────
    colorText: '#1E1E1E',
    colorTextSecondary: '#666666',
    colorTextTertiary: '#ADADAD',
    colorTextQuaternary: '#DCDCDC',
    colorTextLightSolid: '#1E1E1E',   // texto sobre fundo primário (verde)

    // ─── Bordas e fills ──────────────────────────────────────────
    colorBorder: '#EAE0CA',
    colorBorderSecondary: '#F0E8D8',
    colorFill: 'rgba(182, 217, 0, 0.08)',
    colorFillSecondary: 'rgba(0, 0, 0, 0.03)',
    colorFillTertiary: 'rgba(0, 0, 0, 0.015)',
    colorFillQuaternary: 'rgba(0, 0, 0, 0.008)',
    colorSplit: '#EAE0CA',

    // ─── Links ───────────────────────────────────────────────────
    colorLink: '#8FA900',
    colorLinkHover: '#B6D900',
    colorLinkActive: '#6E8300',

    // ─── Border radius ───────────────────────────────────────────
    borderRadius: 16,
    borderRadiusLG: 20,
    borderRadiusSM: 12,
    borderRadiusXS: 8,
    borderRadiusOuter: 24,

    // ─── Tipografia ───────────────────────────────────────────────
    fontFamily: "var(--font-nunito), 'Nunito', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontSize: 14,
    fontSizeLG: 16,
    fontSizeSM: 13,
    fontSizeXL: 18,
    fontSizeHeading1: 36,
    fontSizeHeading2: 28,
    fontSizeHeading3: 22,
    fontSizeHeading4: 18,
    fontSizeHeading5: 16,
    fontWeightStrong: 700,
    lineHeight: 1.65,
    lineHeightLG: 1.75,
    lineHeightHeading1: 1.2,
    lineHeightHeading2: 1.25,
    lineHeightHeading3: 1.3,

    // ─── Sombras ─────────────────────────────────────────────────
    boxShadow:
      '0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)',
    boxShadowSecondary:
      '0 6px 28px rgba(0,0,0,0.08)',
    boxShadowTertiary:
      '0 2px 8px rgba(0,0,0,0.06)',

    // ─── Motion ──────────────────────────────────────────────────
    motionDurationFast: '0.15s',
    motionDurationMid: '0.25s',
    motionDurationSlow: '0.35s',
    motionEaseInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    motionEaseOut: 'cubic-bezier(0, 0, 0.2, 1)',

    // ─── Controles ───────────────────────────────────────────────
    controlHeight: 42,
    controlHeightLG: 50,
    controlHeightSM: 34,
    controlHeightXS: 26,
    controlOutline: 'rgba(182, 217, 0, 0.18)',
    controlOutlineWidth: 3,

    // ─── Espaçamentos ────────────────────────────────────────────
    padding: 16,
    paddingLG: 24,
    paddingMD: 20,
    paddingSM: 12,
    paddingXS: 8,
    paddingXXS: 4,
    margin: 16,
    marginLG: 24,
    marginMD: 20,
    marginSM: 12,
    marginXS: 8,
    marginXXS: 4,
  },

  components: {
    // ─── Button ──────────────────────────────────────────────────
    Button: {
      borderRadius: 16,
      borderRadiusLG: 20,
      borderRadiusSM: 12,
      controlHeight: 42,
      controlHeightLG: 50,
      controlHeightSM: 34,
      paddingInline: 24,
      paddingInlineLG: 32,
      paddingInlineSM: 16,
      fontSize: 14,
      fontSizeLG: 15,
      fontWeight: 700,
      // Primary
      colorPrimary: '#B6D900',
      colorPrimaryHover: '#C8EE00',
      colorPrimaryActive: '#8FA900',
      colorPrimaryBorder: '#B6D900',
      primaryShadow: '0 4px 16px rgba(182, 217, 0, 0.35)',
      // Default
      defaultBg: '#FFFFFF',
      defaultBorderColor: '#EAE0CA',
      defaultColor: '#1E1E1E',
      defaultHoverBg: '#FFFDF7',
      defaultHoverBorderColor: '#B6D900',
      defaultHoverColor: '#1E1E1E',
      defaultShadow: '0 1px 4px rgba(0,0,0,0.06)',
      defaultActiveBg: '#F6FCD0',
      defaultActiveBorderColor: '#8FA900',
      defaultActiveColor: '#6E8300',
      // Link / text
      linkHoverBg: 'transparent',
    },

    // ─── Input ───────────────────────────────────────────────────
    Input: {
      borderRadius: 14,
      borderRadiusLG: 18,
      borderRadiusSM: 10,
      controlHeight: 42,
      controlHeightLG: 50,
      controlHeightSM: 34,
      colorBgContainer: '#FFFFFF',
      colorBorder: '#EAE0CA',
      hoverBorderColor: '#DDEB8C',
      activeBorderColor: '#B6D900',
      activeShadow: '0 0 0 3px rgba(182, 217, 0, 0.18)',
      paddingBlock: 10,
      paddingInline: 14,
      fontSize: 14,
    },

    // ─── InputNumber ─────────────────────────────────────────────
    InputNumber: {
      borderRadius: 14,
      controlHeight: 42,
      colorBgContainer: '#FFFFFF',
      colorBorder: '#EAE0CA',
      hoverBorderColor: '#DDEB8C',
      activeBorderColor: '#B6D900',
      activeShadow: '0 0 0 3px rgba(182, 217, 0, 0.18)',
    },

    // ─── Select ──────────────────────────────────────────────────
    Select: {
      borderRadius: 14,
      controlHeight: 42,
      colorBgContainer: '#FFFFFF',
      colorBorder: '#EAE0CA',
      optionSelectedBg: '#EEF7B0',
      optionSelectedColor: '#6E8300',
      optionActiveBg: '#F6FCD0',
    },

    // ─── Card ────────────────────────────────────────────────────
    Card: {
      borderRadius: 20,
      borderRadiusLG: 24,
      borderRadiusSM: 16,
      colorBgContainer: '#FFFFFF',
      colorBorderSecondary: '#EAE0CA',
      boxShadow:
        '0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)',
      padding: 24,
      paddingLG: 32,
      headerBg: 'transparent',
      headerHeight: 56,
    },

    // ─── Table ───────────────────────────────────────────────────
    Table: {
      borderRadius: 16,
      colorBgContainer: '#FFFFFF',
      headerBg: '#F8F3E7',
      headerColor: '#666666',
      headerBorderRadius: 16,
      rowHoverBg: '#FFFDF7',
      rowSelectedBg: '#F6FCD0',
      rowSelectedHoverBg: '#EEF7B0',
      cellPaddingBlock: 14,
      cellPaddingInline: 16,
    },

    // ─── Menu ────────────────────────────────────────────────────
    Menu: {
      borderRadius: 12,
      borderRadiusLG: 16,
      itemBg: 'transparent',
      itemHoverBg: '#F8F3E7',
      itemHoverColor: '#1E1E1E',
      itemSelectedBg: '#EEF7B0',
      itemSelectedColor: '#6E8300',
      itemActiveBg: '#F6FCD0',
      itemHeight: 44,
      subMenuItemBg: 'transparent',
      darkItemBg: '#1E1E1E',
      darkItemHoverBg: '#2D2D2D',
      darkItemSelectedBg: 'rgba(182, 217, 0, 0.15)',
      darkItemSelectedColor: '#B6D900',
    },

    // ─── Layout ──────────────────────────────────────────────────
    Layout: {
      headerBg: '#FFFFFF',
      headerColor: '#1E1E1E',
      headerHeight: 64,
      bodyBg: '#FFF8E8',
      siderBg: '#1E1E1E',
      footerBg: '#FFFFFF',
      footerPadding: '16px 24px',
      triggerBg: '#2D2D2D',
      triggerColor: '#FFFFFF',
    },

    // ─── Modal ───────────────────────────────────────────────────
    Modal: {
      borderRadius: 24,
      colorBgContainer: '#FFFFFF',
      titleFontSize: 18,
      titleColor: '#1E1E1E',
      headerBg: '#FFFFFF',
      footerBg: '#F8F3E7',
      contentBg: '#FFFFFF',
    },

    // ─── Drawer ──────────────────────────────────────────────────
    Drawer: {
      borderRadius: 20,
      colorBgContainer: '#FFFFFF',
    },

    // ─── Tag ─────────────────────────────────────────────────────
    Tag: {
      borderRadius: 99,
      defaultBg: '#EEF7B0',
      defaultColor: '#6E8300',
      colorBorder: '#DDEB8C',
      fontSize: 12,
    },

    // ─── Badge ───────────────────────────────────────────────────
    Badge: {
      colorBgContainer: '#FFFFFF',
    },

    // ─── Avatar ──────────────────────────────────────────────────
    Avatar: {
      borderRadius: 99,
      colorBgContainer: '#F6FCD0',
      colorText: '#6E8300',
    },

    // ─── Form ────────────────────────────────────────────────────
    Form: {
      labelColor: '#1E1E1E',
      labelFontSize: 13,
      labelRequiredMarkColor: '#EF4444',
      itemMarginBottom: 20,
      verticalLabelPadding: '0 0 6px',
    },

    // ─── Typography ──────────────────────────────────────────────
    Typography: {
      colorText: '#1E1E1E',
      colorTextSecondary: '#666666',
      colorTextDisabled: '#ADADAD',
      colorLink: '#8FA900',
      colorLinkHover: '#B6D900',
      colorLinkActive: '#6E8300',
      titleMarginBottom: '0.5em',
      titleMarginTop: '1.2em',
      fontWeightStrong: 700,
    },

    // ─── Dropdown ────────────────────────────────────────────────
    Dropdown: {
      borderRadius: 16,
      colorBgContainer: '#FFFFFF',
      controlItemBgHover: '#F8F3E7',
      controlItemBgActive: '#EEF7B0',
    },

    // ─── Tooltip ─────────────────────────────────────────────────
    Tooltip: {
      borderRadius: 10,
      colorBgSpotlight: '#1E1E1E',
      colorTextLightSolid: '#FFFFFF',
    },

    // ─── Popover ─────────────────────────────────────────────────
    Popover: {
      borderRadius: 16,
      colorBgContainer: '#FFFFFF',
    },

    // ─── Tabs ────────────────────────────────────────────────────
    Tabs: {
      borderRadius: 12,
      inkBarColor: '#B6D900',
      itemActiveColor: '#6E8300',
      itemSelectedColor: '#6E8300',
      itemHoverColor: '#B6D900',
      cardBg: '#F8F3E7',
      colorBorderSecondary: '#EAE0CA',
    },

    // ─── Switch ──────────────────────────────────────────────────
    Switch: {
      handleBg: '#FFFFFF',
      handleShadow: '0 2px 6px rgba(0,0,0,0.15)',
      colorPrimary: '#B6D900',
      colorPrimaryHover: '#C8EE00',
    },

    // ─── Checkbox ────────────────────────────────────────────────
    Checkbox: {
      borderRadius: 6,
      colorPrimary: '#B6D900',
      colorPrimaryHover: '#C8EE00',
    },

    // ─── Radio ───────────────────────────────────────────────────
    Radio: {
      colorPrimary: '#B6D900',
      colorPrimaryHover: '#C8EE00',
      buttonSolidCheckedBg: '#B6D900',
      buttonSolidCheckedColor: '#1E1E1E',
    },

    // ─── Slider ──────────────────────────────────────────────────
    Slider: {
      colorPrimary: '#B6D900',
      colorPrimaryBorder: '#DDEB8C',
      colorPrimaryBorderHover: '#B6D900',
      trackBg: '#DDEB8C',
      trackHoverBg: '#B6D900',
      handleColor: '#B6D900',
      handleActiveColor: '#8FA900',
      railBg: '#EAE0CA',
      railHoverBg: '#EAE0CA',
    },

    // ─── Progress ────────────────────────────────────────────────
    Progress: {
      colorInfo: '#B6D900',
      defaultColor: '#B6D900',
      remainingColor: '#F0E8D8',
    },

    // ─── Steps ───────────────────────────────────────────────────
    Steps: {
      colorPrimary: '#B6D900',
      iconFontSize: 14,
      customIconFontSize: 20,
    },

    // ─── Spin ────────────────────────────────────────────────────
    Spin: {
      colorPrimary: '#B6D900',
    },

    // ─── Skeleton ────────────────────────────────────────────────
    Skeleton: {
      gradientFromColor: '#F0E8D8',
      gradientToColor: '#EAE0CA',
    },

    // ─── Alert ───────────────────────────────────────────────────
    Alert: {
      borderRadius: 14,
      colorInfoBg: '#F0F9FF',
      colorSuccessBg: '#F6FCD0',
      colorWarningBg: '#FFFBEB',
      colorErrorBg: '#FEF2F2',
    },

    // ─── Notification ────────────────────────────────────────────
    Notification: {
      borderRadius: 16,
      colorBgContainer: '#FFFFFF',
    },

    // ─── Message ─────────────────────────────────────────────────
    Message: {
      borderRadius: 12,
      contentBg: '#FFFFFF',
    },

    // ─── Upload ──────────────────────────────────────────────────
    Upload: {
      borderRadius: 16,
      colorFillAlter: '#F8F3E7',
    },

    // ─── Pagination ──────────────────────────────────────────────
    Pagination: {
      borderRadius: 10,
      itemBg: '#FFFFFF',
      itemActiveBg: '#B6D900',
      colorPrimary: '#B6D900',
      colorPrimaryHover: '#C8EE00',
    },

    // ─── Tree ────────────────────────────────────────────────────
    Tree: {
      borderRadius: 10,
      directoryNodeSelectedBg: '#EEF7B0',
      directoryNodeSelectedColor: '#6E8300',
      nodeSelectedBg: '#EEF7B0',
    },

    // ─── Statistic ───────────────────────────────────────────────
    Statistic: {
      colorTextDescription: '#666666',
      titleFontSize: 14,
      contentFontSize: 28,
    },

    // ─── Divider ─────────────────────────────────────────────────
    Divider: {
      colorSplit: '#EAE0CA',
      colorText: '#ADADAD',
      fontSizeLG: 13,
    },

    // ─── Breadcrumb ──────────────────────────────────────────────
    Breadcrumb: {
      itemColor: '#ADADAD',
      lastItemColor: '#1E1E1E',
      linkColor: '#666666',
      linkHoverColor: '#B6D900',
      separatorColor: '#DCDCDC',
    },

    // ─── Descriptions ────────────────────────────────────────────
    Descriptions: {
      colorSplit: '#EAE0CA',
      labelBg: '#F8F3E7',
      borderRadius: 16,
    },
  },
}

export default catgramaTheme
