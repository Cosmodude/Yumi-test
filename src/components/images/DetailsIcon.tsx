import React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';

interface DetailsIconProps {
    width?: number;
    height?: number;
    color?: string;
    backgroundColor?: string;
}

const DetailsIcon: React.FC<DetailsIconProps> = ({
    width = 53,
    height = 52,
    color = '#212121',
    backgroundColor = 'white',
}) => {
    return (
        <Svg width={width} height={height} viewBox="0 0 53 52" fill="none">
            <Rect width="53" height="52" rx="26" fill={backgroundColor} />
            <Path
                d="M30.75 28.5C30.3358 28.5 30 28.8358 30 29.25C30 29.6642 30.3358 30 30.75 30H33.25C33.6642 30 34 29.6642 34 29.25C34 28.8358 33.6642 28.5 33.25 28.5H30.75ZM17 22.25C17 20.4551 18.4551 19 20.25 19H33.75C35.5449 19 37 20.4551 37 22.25V29.75C37 31.5449 35.5449 33 33.75 33H20.25C18.4551 33 17 31.5449 17 29.75V22.25ZM35.5 23.5V22.25C35.5 21.2835 34.7165 20.5 33.75 20.5H20.25C19.2835 20.5 18.5 21.2835 18.5 22.25V23.5H35.5ZM18.5 25V29.75C18.5 30.7165 19.2835 31.5 20.25 31.5H33.75C34.7165 31.5 35.5 30.7165 35.5 29.75V25H18.5Z"
                fill={color}
            />
        </Svg>
    );
};

export default DetailsIcon;
