import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface LineGraphProps {
    width?: number;
    height?: number;
    color?: string;
}

const LineGraph: React.FC<LineGraphProps> = ({
    width = 24,
    height = 24,
    color = '#C9F299',
}) => {
    return (
        <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
            <Path
                d="M3 17L9 11L13 15L21 7"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M14 7H21V14"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
};

export default LineGraph;

