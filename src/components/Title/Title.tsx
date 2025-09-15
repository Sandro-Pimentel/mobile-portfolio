import React from 'react';
import { Text } from 'react-native';

import { styles } from './TitleStyles';

interface TitleProps {
    name: string;
}

export default function Title({ name }: TitleProps) {
  return (
    <Text style={styles.text}>
        { name }
    </Text>
  );
}
