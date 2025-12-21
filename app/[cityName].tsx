import { StyleSheet } from "react-native";  
import { useLocalSearchParams } from "expo-router/build/hooks";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const cityDetails = () => {
  const searchParams = useLocalSearchParams();
  const [cityDetails, setCityDetails] = useState(null);

  const handleData = async () => {
    try {
      const response = await fetch ("https://climapp-api.vercel.app/api")
      // transformar em json a resposta da api
      const responseJSON = await response.json();

      const city = responseJSON.find( 
        (cityData: { city: string }) => cityData.city === searchParams.cityName
      );
      setCityDetails(city);
    

    } catch (e) {
      console.log("Error fetching city data:", e);
    }
  }

  useEffect(() => {
    handleData();
  }, []); 
      
  const CityDetails = () => {
    if (!cityDetails) {
      return null;
    }
    
    {/* Código omitido */}
    
    return (
        <LinearGradient 
            colors={["#00457d", "#05051f"]}
            style={style.container}>
        <View>
            <Text style={style.headerTitle}>{cityDetails.city}</Text>
        </ View>
        </LinearGradient>
    );
};
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 40,
    },
    headerContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
    },	
    headerTitle: {
        color: "#fff",
        fontSize: 20,
        fontFamily: "Montserrat_500Medium",
    },
});
export default cityDetails;