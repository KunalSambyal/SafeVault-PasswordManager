import React from "react";
import { View, StyleSheet } from "react-native";

interface EyeIconProps {
    open: boolean;
    color: string;
    backgroundColor?: string;
    size?: number;
}

export function EyeIcon({
    open,
    color,
    backgroundColor,
    size = 20,
}: EyeIconProps) {
    const eyeHeight = Math.round(size * 0.62);
    const pupilSize = Math.max(4, Math.round(size * 0.28));
    const slashWidth = Math.round(size * 1.05);

    return (
        <View style={[styles.center, { width: size, height: size }]}>
            <View
                style={[
                    styles.center,
                    {
                        width: size,
                        height: eyeHeight,
                        borderRadius: eyeHeight,
                        borderWidth: 1.8,
                        borderColor: color,
                    },
                ]}
            >
                <View
                    style={{
                        width: pupilSize,
                        height: pupilSize,
                        borderRadius: pupilSize / 2,
                        backgroundColor: color,
                    }}
                />
            </View>
            {!open && (
                <View
                    style={[
                        styles.slashContainer,
                        {
                            width: slashWidth,
                            height: 4,
                            backgroundColor: backgroundColor || "transparent",
                            transform: [{ rotate: "-42deg" }],
                        },
                    ]}
                >
                    <View
                        style={{
                            width: slashWidth,
                            height: 1.8,
                            borderRadius: 1,
                            backgroundColor: color,
                        }}
                    />
                </View>
            )}
        </View>
    );
}

interface CloseIconProps {
    color: string;
    size?: number;
}

export function CloseIcon({ color, size = 14 }: CloseIconProps) {
    return (
        <View style={[styles.center, { width: size, height: size }]}>
            <View
                style={[
                    styles.bar,
                    {
                        width: size,
                        backgroundColor: color,
                        transform: [{ rotate: "45deg" }],
                    },
                ]}
            />
            <View
                style={[
                    styles.bar,
                    {
                        width: size,
                        backgroundColor: color,
                        transform: [{ rotate: "-45deg" }],
                    },
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    center: {
        justifyContent: "center",
        alignItems: "center",
    },
    slashContainer: {
        position: "absolute",
        justifyContent: "center",
        alignItems: "center",
    },
    bar: {
        position: "absolute",
        height: 1.8,
        borderRadius: 1,
    },
});
