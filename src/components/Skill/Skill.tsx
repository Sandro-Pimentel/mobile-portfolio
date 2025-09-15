import React from 'react';
import { Text, View } from 'react-native';

import { styles } from './SkillStyles';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';

interface SkillProps {
    name: string;
    numberOfStars: number;
}

export default function Skill({ name, numberOfStars }: SkillProps) {
    function defineStars(starsNumber: number) {
        const star = <FontAwesome6
                        name='star' 
                        iconStyle='solid' 
                        size={24} 
                        color={'yellow'} 
                    />
        let allStars = <></>
        for(let i = 0; i < starsNumber; i++) {
            allStars = <> {allStars} {star} </>
        }

        return (<> {allStars} </>)
    }

    return (
        <View style={styles.skill}>
            <Text style={styles.text}> { name } </Text>
            <Text>
                {defineStars(numberOfStars)}
            </Text>
        </View>
  );
}