import React from 'react';
import { GestureResponderEvent, Linking, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { styles } from './MainStyles';

import RoundedPicture from '../../components/RoundedPicture/RoundedPicture';
import Title from '../../components/Title/Title';
import NavButton from '../../components/NavButton/NavButton';

export default function Main({ navigation }: any) {
  const navToScreen = (event: GestureResponderEvent) => {
    navigation.navigate('skills');
  }

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Erro ao abrir link:", err));
  };

  return (
    <LinearGradient 
      colors={['#00c6ff', '#0072ff', '#004080']}
      style={styles.container}
    >
      <RoundedPicture/>
      <Title name='Sandro Roberto Pimentel Junior'/>
      <View>
        <NavButton title='SKILLS' onPress={navToScreen}/>
        <NavButton title='LINKEDIN' onPress={() => openLink('https://www.linkedin.com/in/sandro-roberto-pimentel-junior/')}/>
        <NavButton title='GITHUB' onPress={() => openLink('https://github.com/Sandro-Pimentel')}/>
        <NavButton title='EMAIL' onPress={() => openLink('mailto:sandro.pimentel.junior@gmail.com')}/>
      </View>
    </LinearGradient>
  );
}
