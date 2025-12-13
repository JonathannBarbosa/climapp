import { StyleSheet, View, Text, Image, ScrollView, TextInput, TouchableOpacity } from "react-native"
import { LinearGradient } from "expo-linear-gradient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import citiesData from "../data/cities.json";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react"; 

const Cities = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filteredCities, setFilteredCities] = useState(citiesData); 


  useEffect(() => {
    console.log(search);
    const newFilteredCities = citiesData.filter((city) => 
      city.city.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredCities(newFilteredCities);
  }, [search]);

  return (  

    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <View style={style.inputContainer}>
        <TextInput
         placeholder="Digite o nome da cidade" placeholderTextColor={"#fff"}
         value={search}
          onChangeText={setSearch} style={style.input}  
         />
        <MaterialIcons name="search" size={20} color="#fff" />
      </View>

      <ScrollView contentContainerStyle={style.scrollList}>
      {
        filteredCities.map((city) => (
          <TouchableOpacity  onPress={() => {
            router.push(`./${city.city}`);
          }}     
           key={city.city} style={style.listItem}>
            <Image style={style.cityImage}
              source={require("../assets/images/clouds.png")}
            />
            <Text style={style.cityName} >{city.city.replace(", ", " - ")}</Text>
            <Text style={style.cityName} >{city.temp}º</Text>
          </TouchableOpacity>
        ))
      }
      </ScrollView>
    </LinearGradient>
  )
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    gap: 16,
    paddingTop: 80,
  },
  scrollList: {
    gap: 16,
  },
  listItem: {
    height: 63,
    width: "100%",
    backgroundColor: "rgba(255,255,255, 0.15)",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 16,
    flexDirection: "row",
    paddingHorizontal: 16,
  },
  cityName: {
    fontSize: 16,
    color: "#fff",
    fontFamily: "Montserrat_600SemiBold"
  },
  cityTemp: {
    color: "#fff",
    fontSize: 25,
    fontFamily: "Montserrat_700Bold",
  },
  cityImage: {
    width: 27,
    height: 24,
  },
  inputContainer: {
  height: 36,
  width: "100%",
  backgroundColor: "rgba(255, 255, 255, 0.15)",
  borderRadius: 24,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: 16,
  gap: 8,
}, 
  input:  {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Montserrat_500Medium",
},
})
export default Cities;