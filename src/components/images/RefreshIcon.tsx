import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface RefreshIconProps {
    width?: number;
    height?: number;
    color?: string;
}

const RefreshIcon: React.FC<RefreshIconProps> = ({
    width = 24,
    height = 24,
    color = '#C9F299',
}) => {
    return (
        <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
            <Path
                d="M1 4V10H7"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M23 20V14H17"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14L18.36 18.36A9 9 0 0 1 3.51 15"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
};

export default RefreshIcon;

