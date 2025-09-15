import { createStackNavigator } from "@react-navigation/stack";

const { Navigator, Screen } = createStackNavigator();

import Main from "../screens/Main/Main";
import Skills from "../screens/Skills/Skills";


export default function StackRoutes() {
    return (
        <Navigator>
            <Screen 
                name="home"
                component={Main}
                options={{
                    headerShown: false,
                }}
            />
            <Screen 
                name="skills"
                component={Skills}
                options={{
                    headerShown: false,
                }}
            />
        </Navigator>
    )
} 
