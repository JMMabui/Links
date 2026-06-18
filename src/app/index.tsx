import { styles } from "@/app/styles/index.styles"
import { Categories } from '@/components/categories'
import { Link } from "@/components/link"
import { Option } from "@/components/option"
import { LinkStorage, linkStorage } from "@/storage/link-storage"
import { colors } from "@/styles/colors"
import { categoryList } from "@/utils/category"
import { MaterialIcons } from "@expo/vector-icons"
import { router, useFocusEffect } from "expo-router"
import { useCallback, useState } from "react"
import { Alert, FlatList, Image, Linking, Modal, Text, TouchableOpacity, View } from "react-native"

export default function App() {
    const [links, setLinks] = useState<LinkStorage[]>([])
    const [category, setCategory]= useState(categoryList[0].name)
    const [showModal, setShowModal] = useState(false)
    const [link, setLink] = useState<LinkStorage>({} as LinkStorage)

    async function getLinks(){
        try {
            const response = await linkStorage.get()

            const filtered = response.filter((link) => link.category === category)
            setLinks(filtered)
            
        } catch (error) {
            Alert.alert("Falha ao buscar os links")
        }
    }

    function handleDetails(selected: LinkStorage){
        setShowModal(true)
        setLink(selected)
    }

    async function linkRemove(){
        try {
            await linkStorage.remove(link.id)
            getLinks()
            setShowModal(false)
        }catch (error) {
            Alert.alert("Error","Nao foi possivel remover")
            console.log(error)
        }
    }
    

    function handleRemove(){
        Alert.alert("Excluir", "Deseja Realmente Excluir", [
            {style:"cancel", text: "Nao"},
            {text: "Sim", onPress: linkRemove}
            ]
        )
    } 

    async function handleOpen(){
        try {
            await Linking.openURL(link.url)
            setShowModal(false)
        } catch (error) {
            Alert.alert("Link", "Nao Foi possivel abrir o link")
            console.log(error)
        }
    }

   useFocusEffect(useCallback(()=> {
    getLinks()
   }, [category]))

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image source={require("@/assets/logo.png")} style={styles.logo} />
                <TouchableOpacity onPress={() => router.navigate("../add")}>
                    <MaterialIcons name="add" size={32} color={colors.green[300]} />
                </TouchableOpacity>
            </View>

                
            <Categories onChange={setCategory} selected={category} />

            <FlatList 
                data={links} 
                keyExtractor={(item)=> item.id}
                renderItem={({item})=>(
                    <Link 
                        name={item.name} 
                        url={item.url} 
                        onDetails={() => handleDetails(item)} />
                    )}
            /> 
            <Modal transparent visible={showModal} animationType="slide">
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalCategory}>{link.category}</Text>
                            <TouchableOpacity onPress={()=> setShowModal(false)}>
                            <MaterialIcons name="close" size={20} color={colors.gray[400]} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.modalLinkName}>{link.name}</Text>
                        <Text style={styles.modalUrl}>{link.url}</Text>

                        <View style={styles.modalFooter}>
                            <Option name="Excluir" icon="delete" variant="secundary" onPress={handleRemove} />
                            <Option name="Abrir" icon="language" onPress={handleOpen} />
                        </View>
                    </View>
                </View>

            </Modal>       
        </View>
    )
}

