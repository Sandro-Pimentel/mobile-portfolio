import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { styles } from './NavButtonStyles';

interface ButtonProps {
    title: string;
    onPress: (event: any) => void
}

export default function NavButton({ title, onPress }: ButtonProps) {
  return (
    <TouchableOpacity onPress={onPress}>
        <LinearGradient
            colors={['#0072ff', '#004080']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.button}
        >
            <Text style={styles.text}>
                { title }
            </Text>
        </LinearGradient>
    </TouchableOpacity>
  );
}
