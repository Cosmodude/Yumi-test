import React from 'react';
import Svg, {
    G,
    Path,
    Defs,
    Filter,
    FeFlood,
    FeBlend,
    FeGaussianBlur,
} from 'react-native-svg';

interface BlurBackgroundProps {
    width?: number;
    height?: number;
    opacity?: number;
}

const BlurBackground: React.FC<BlurBackgroundProps> = ({
    width = 390,
    height = 594,
    opacity = 0.55,
}) => {
    return (
        <Svg width={width} height={height} viewBox="0 0 390 594" fill="none">
            <Defs>
                <Filter
                    id="filter0_f_3_12"
                    x="-180"
                    y="-37"
                    width="737"
                    height="631"
                    filterUnits="userSpaceOnUse"
                >
                    <FeFlood floodOpacity="0" result="BackgroundImageFix" />
                    <FeBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="BackgroundImageFix"
                        result="shape"
                    />
                    <FeGaussianBlur
                        stdDeviation="100"
                        result="effect1_foregroundBlur_3_12"
                    />
                </Filter>
            </Defs>
            <G filter="url(#filter0_f_3_12)">
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M213.503 163C243.398 162.998 275.02 164.165 298.696 176.932C322.075 189.539 329.415 210.893 338.676 230.498C347.988 250.21 365.335 271.831 352.343 290.496C339.41 309.079 296.845 304.63 276.6 319.686C247.744 341.144 255.145 389.328 213.503 393.746C174.518 397.883 167.328 350.296 134.774 334.734C100.485 318.343 36.4282 329.714 22.3724 302.38C8.468 275.339 59.3301 253.398 80.2271 228.657C95.5566 210.507 103.68 189.08 128.32 176.942C152.759 164.902 183.61 163.002 213.503 163Z"
                    fill="white"
                    fillOpacity={opacity}
                />
            </G>
        </Svg>
    );
};

export default BlurBackground;
