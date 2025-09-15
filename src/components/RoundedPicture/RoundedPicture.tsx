import React from 'react';
import { Image } from 'react-native';

import { styles } from './RoundedPictureStyles';

const icon = require('../../../assets/photo.png');

export default function RoundedPicture() {
  return (
    <Image
      source={icon}
      style={styles.image}
    />
  );
}
