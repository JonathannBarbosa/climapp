import { Stack } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient';
import { 

 Montserrat_400Regular, 
 Montserrat_500Medium, 
 Montserrat_600SemiBold, 
 Montserrat_700Bold, 
 useFonts, 

} from "@expo-google-fonts/montserrat"; 

const [loaded] = useFonts({ 

   Montserrat_400Regular, 
   Montserrat_500Medium, 
   Montserrat_600SemiBold, 
   Montserrat_700Bold, 
 }); 

 if (!loaded) { 

   return null; 

 } 

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name = "index" options={{headerShown : false }}/>

    

  </Stack>
}

