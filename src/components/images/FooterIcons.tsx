import React from 'react';
import { Image } from 'react-native';

interface FooterIconsProps {
    width?: number;
    height?: number;
}

const FooterIcons: React.FC<FooterIconsProps> = ({
    width = 200,
    height = 48,
}) => {
    return (
        <Image
            source={require('../../assets/FooterIcons.webp')}
            style={{ width, height }}
            resizeMode="contain"
        />
    );
};

export default FooterIcons;
