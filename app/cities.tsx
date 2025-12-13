import { StyleSheet, View, Text, Image, ScrollView } from "react-native"
import { LinearGradient } from "expo-linear-gradient";
import citiesData from "../data/cities.json";

const Cities = () => {
  return (

    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <ScrollView contentContainerStyle={style.scrollList}>
      {
        citiesData.map((city) => (
          <View style={style.listItem}>
            <Image style={style.cityImage}
              source={require("../assets/images/clouds.png")}
            />
            <Text style={style.cityName} >{city.city}</Text>
            <Text style={style.cityName} >{city.temp}º</Text>
          </View>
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
  }

})
export default Cities;