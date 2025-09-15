import React from 'react';
import { GestureResponderEvent, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { styles } from './SkillsStyles';

import RoundedPicture from '../../components/RoundedPicture/RoundedPicture';
import Title from '../../components/Title/Title';
import Skill from '../../components/Skill/Skill';
import NavButton from '../../components/NavButton/NavButton';

export default function Skills({ navigation }: any) {
  const navToScreen = (event: GestureResponderEvent) => {
    navigation.navigate('home');
  };

  return (
    <LinearGradient 
      colors={['#00c6ff', '#0072ff', '#004080']}
      start={{ x: 0.1, y: 0.2 }}
      end={{ x: 1, y: 1 }} 
      style={styles.container}
    >
      <RoundedPicture/>
      <Title name='My Skills'/>
      <View>
        <Skill name='HTML:' numberOfStars={2}/>
        <Skill name='CSS:' numberOfStars={1}/>
        <Skill name='JS:' numberOfStars={5}/>
        <Skill name='TS:' numberOfStars={5}/>
        <Skill name='React:' numberOfStars={3}/>
        <Skill name='React Native:' numberOfStars={3}/>
        <Skill name='JAVA:' numberOfStars={3}/>
        <Skill name='Python:' numberOfStars={3}/>
        <Skill name='Postgres:' numberOfStars={3}/>
        <Skill name='MongoDB:' numberOfStars={3}/>
        <Skill name='MySQL:' numberOfStars={2}/>
      </View>
      <NavButton title='BACK' onPress={navToScreen}/>
    </LinearGradient>
  );
}
