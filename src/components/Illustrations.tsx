import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { COLORS } from '../theme/tokens';

export const EmptyEventsIllustration: React.FC<{ size?: number }> = ({ size = 202 }) => (
  <Svg width={size} height={size} viewBox="0 0 202 202" fill="none">
    {/* Soft blue background circle */}
    <Circle cx="101" cy="101" r="96" fill="#F2F4FB" />
    {/* Calendar shadow/body */}
    <Rect x="42" y="45" width="114" height="108" rx="16" fill="#FFFFFF" />
    <Rect x="42" y="45" width="114" height="108" rx="16" stroke="#E6EAF7" strokeWidth="2" />
    {/* Red top bar */}
    <Path
      d="M42 61C42 52.1634 49.1634 45 58 45H140C148.837 45 156 52.1634 156 61V75H42V61Z"
      fill="#F43F5E"
    />
    {/* Calendar top rings */}
    <Rect x="68" y="34" width="10" height="22" rx="5" fill="#D5DCF3" />
    <Rect x="122" y="34" width="10" height="22" rx="5" fill="#D5DCF3" />
    {/* Grid dots */}
    {[88, 105, 122].map((y) =>
      [58, 76, 94, 112, 130].map((x) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" rx="2.5" fill="#2A3B7D" />
      ))
    )}
    {/* Clock badge bottom right */}
    <Circle cx="137" cy="134" r="29" fill="#4CA1F5" />
    <Circle cx="137" cy="134" r="21" fill="#E8F4FE" />
    <Path d="M137 121V134L146 139" stroke="#2B3E7E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="137" cy="134" r="3.5" fill="#FACC15" />
  </Svg>
);

export const EmptyNotificationIllustration: React.FC<{ size?: number }> = ({ size = 188 }) => (
  <Svg width={size} height={size} viewBox="0 0 188 188" fill="none">
    {/* Sound waves top left */}
    <Path
      d="M36 68C38 50 51 37 68 35"
      stroke="#E8EBFA"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <Path
      d="M48 70C50 57 59 48 72 46"
      stroke="#E8EBFA"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Soft glow circle behind bell */}
    <Circle cx="94" cy="96" r="68" fill="#FAFBFD" />
    {/* Bell clapper */}
    <EllipseClapper />
    {/* Bell body */}
    <Path
      d="M94 40C72 40 58 56 58 78V101L48 115C45 119 48 125 53 125H135C140 125 143 119 140 115L130 101V78C130 56 116 40 94 40Z"
      fill="#F7F8FC"
      stroke="#ECEFF7"
      strokeWidth="2"
    />
    {/* Cute eyes and smile */}
    <Path d="M77 82C79 80 83 80 85 82" stroke="#D5DBFA" strokeWidth="4" strokeLinecap="round" />
    <Path d="M103 82C105 80 109 80 111 82" stroke="#D5DBFA" strokeWidth="4" strokeLinecap="round" />
    <Path d="M84 94C88 98 100 98 104 94" stroke={COLORS.primary} strokeWidth="4" strokeLinecap="round" />
    {/* 0 badge */}
    <Circle cx="134" cy="123" r="16" fill={COLORS.primary} />
    {/* Digit 0 inside badge */}
    <Rect x="129.5" y="116.5" width="9" height="13" rx="4.5" stroke="#FFFFFF" strokeWidth="2.5" />
  </Svg>
);

const EllipseClapper = () => (
  <Path d="M82 132C82 138.5 87.4 143 94 143C100.6 143 106 138.5 106 132H82Z" fill="#F2F4FA" />
);

export const CrownIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 22,
  color = COLORS.accentCyan,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 7L7.5 12L12 5L16.5 12L21 7L19 18H5L3 7Z"
      fill={color}
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </Svg>
);
