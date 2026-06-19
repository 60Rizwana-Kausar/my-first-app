

import { View, Image, Text, TextInput, Button, Alert, TouchableOpacity} from "react-native"; 

export default function App() {
  return (
    <View style = {{ flex:1, backgroundColor:"#3f3f3f", alignItems:"center", justifyContent:"center"}}>
      <Image
        style={{width:200,height:200}}
        source={{
          uri:"https://cdn.pixabay.com/photo/2016/12/05/03/56/travel-1883060_1280.png"
        }}
      />
    <Text style={{color:"white",fontSize:40}}>Login</Text>

   <View style={{width:"100%"}}>
  <TextInput
    style={{
      color:"white",
      fontSize:20,
      borderWidth:1,
      borderColor:"yellow",
      margin:15,
      borderRadius:20,
    }} 
    placeholder="email"
    placeholderTextColor="white"
    />

    <TextInput
    style={{
      color:"white",
      fontSize:20,
      borderWidth:1,
      borderColor:"yellow",
      margin:15,
      borderRadius:20
    }} 
    placeholder="password"
    placeholderTextColor="white"
    secureTextEntry={true}
    />

  </View>
    
    <TouchableOpacity
      style = {{
         backgroundColor: "orange",
         padding: 12,
         borderRadius: 20,
         width: 200,
         alignItems: "center",
         marginTop: 10,
         }}
      onPress = {() => Alert.alert("Success", "Successfully Logged In")}
    >
      <Text
       style = {{
        color: "white",
        fontsize: 18,
        fontWeight: "bold"
       }}
      >
        Login
     </Text>

    </TouchableOpacity>

    <TouchableOpacity

      style = {{
          backgroundColor: "orange",
          padding: 10,
          borderRadius: 20,
          width: 200,
          alignItems:"center",
          marginTop: 10,
      }}

     onPress = {() => Alert.alert("Create Account button Pressed")}

    >
      <Text
       style = {{
        color:"white",
        fontSize: 18,
        fontWeight: "bold"
       }}
      >
        Create Account
     </Text>

    </TouchableOpacity>
  </View>

  ) ;
}