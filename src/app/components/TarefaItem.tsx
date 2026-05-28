import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// Importação moderna: ReanimatedSwipable é mais performático que o antigo Swipeable
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import { Ionicons } from '@expo/vector-icons';

interface Props {
    titulo: string;
    onDelete: () => void;
}

export default function TarefaItem (
    { titulo, onDelete}: Props) {
        //1. Definimos o que aparece "atrás" do item quando deslizar para a esquerda 
        // O componente chama essa função automaticamente, enquanto o usuário arrasta 
        const RenderRightActions = () => {
            return (
                <TouchableOpacity 
                style={styles.deleteButton}
                onPress={onDelete}>
                    <Ionicons
                    name="trash-outline"
                    size={24}
                    color="white" />
                    <Text style={styles.deleteText}>Excluir</Text>
                </TouchableOpacity>
            );
        };

        return (
            <ReanimatedSwipeable
            renderRightActions={RenderRightActions}
            friction={2} // Resistência ao deslizar - o (2 deixa mais "pesado")
            enableTrackpadTwoFingerGesture // Suporte extra para simuladores/tablets
            >
                <View style={styles.container}>
                    <Text style={styles.itemText}>{titulo}</Text>
                    <Ionicons
                    name="reorder-two-outline"
                    size={20} color="#ccc" />
                </View>
            </ReanimatedSwipeable>
        );
    }

    const styles = StyleSheet.create({
        container: {
            backgroundColor: "white",
            padding: 20, 
            flexDirection: "row",
            justifyContent: "space-between",
            borderBottomWidth: 1,
            borderBottomColor: "#eee",
        },
        itemText: {
            fontSize: 16, 
            color: "#333",
        },
        deleteButton: {
            backgroundColor: "#ff3b30",
            justifyContent: "center",
            alignItems: "center",
            width: 100,
            flexDirection: "row",
        },
        deleteText: {
            color: "white",
            fontWeight: "bold",
            marginLeft: 5,
        }
    });