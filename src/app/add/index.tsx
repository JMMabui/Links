import { Button } from "@/components/button"
import {
    Categories
} from "@/components/categories"
import { Input } from "@/components/input"
import { linkStorage } from "@/storage/link-storage"
import { colors } from "@/styles/colors"
import { MaterialIcons } from "@expo/vector-icons"
import { router } from "expo-router"
import { useState } from "react"
import { Alert, Text, TouchableOpacity, View } from "react-native"
import { styles } from "./style"


export default function Add(){
    const [category, setCategory]= useState("")
    const [name, setName] = useState("")
    const [url, setUrl] = useState("") 

   async function handleAdd(){
    try{
        if(!category){
            return Alert.alert("Categoria", "Selecione a Categoria")
        }
        if(!name.trim() ){
            return Alert.alert("Nome", "Informe o nome")
        }
        if(!url.trim()){
            return Alert.alert("URL", "Informe o URL")
        }
        
        await linkStorage.save({
            id: new Date().getTime().toString(),
            name, 
            url,
            category
        })

       Alert.alert("Sucesso", "Link Adicionado", [
        {
            text: "Ok", onPress: () => router.back(),
        }
       ])
    }catch(error){
        Alert.alert("Nao foi possivel salvar o erro")
        console.log(error)
    }
    }
    return (
        <View style={styles.contaniner}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <MaterialIcons name="arrow-back" size={32} color={colors.gray[200]}/>
                </TouchableOpacity>
                <Text style={styles.title}>Novo</Text>
            </View>
            <Text style={styles.label}>Selecione uma categoria</Text>
            <Categories onChange={setCategory} selected={category} />
            <View style={styles.form}>            
                <Input placeholder="Nome" onChangeText={setName}/>
                <Input placeholder="URL" autoCapitalize="none" onChangeText={setUrl}/>
                <Button title="Adicionar" onPress={handleAdd}/>
            </View>
        </View>
    )
}