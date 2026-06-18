
import { MaterialIcons } from "@expo/vector-icons";

type Category = {
    id: number;
    name: string;
    icon: keyof typeof MaterialIcons.glyphMap;
};

export const categoryList : Category[] = [
    { id: 1, name: "Projecto", icon: "code" },
    { id: 2, name: "Site", icon: "language" },
    { id: 3, name: "Shopping", icon: "shopping-cart" },
    { id: 4, name: "Casa", icon: "home" },
    { id: 5, name: "Trabalho", icon: "work" },
    { id: 6, name: "Lazer", icon: "sports-esports" },
];