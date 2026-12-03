import { SafeAreaView } from "react-native-safe-area-context";
import { useLocation } from 'react-router-dom';
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams, usePathname } from "expo-router";
import MaterialIcons from "@react-native-vector-icons/material-icons";
import { useEffect, useState } from "react";
import axiosInstance from "@/services/apiConfig";
import { CircularProgressIndicator, Host, SelectableDropdownMenuItem } from "@expo/ui/jetpack-compose";
import Moment from 'moment';
import { Divider } from "react-native-elements";

type PatientInfo = {
  _id: string;
  name: string;
  email: string;
  patientDisplayName: string;
}

type PatientHistory = {
  _id: string;
  createdAt: any;
  submittedAt: any;
  title: string;
  status: string;
  recordingsCount: number;
}

interface Statuses {
  [key: string]: {
    label: string;
    color: string;
  }
}

const STATUSES: Statuses = {
  pending: {
    label: "Pendente",
    color: "#FF8D28",
  },
  submitted: {
    label: "Esperando correção",
    color: "#34C759",
  },
  done: {
    label: "Feito",
    color: "#000000",
  },
  not_done: {
    label: "Refazer",
    color: "#FF383C",
  },
};

export default function PatientProfile () {
  const { linkId, patientId } = useLocalSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [patientInfo, setPatientInfo] = useState<PatientInfo>();
  const [patientHistory, setPatientHistory] = useState<PatientHistory[]>();

  const [editing, setEditing] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState('');

  useEffect(() => {
    const getInfo = async () => {
      try {
        const { data } = await axiosInstance.get(`/api/get-patient-info/${linkId}`);
        console.log(data)
        setPatientInfo(data?.info);
        setPatientHistory(data?.history);
      } catch (e) {
        console.error(e);
      }
    };

    getInfo();
  }, []);

  const handleChangeDisplayName = async () => {
    try {
      setIsLoading(true);
      const { data } = await axiosInstance.patch("/api/edit-patient-display-name", {
        newDisplayName,
        linkId,
      });

      if (data.ok) {
        Alert.alert("Nome de contato mudado com sucesso");
        setEditing(false);
      } else {
        Alert.alert("Não foi possível alterar o nome de contato");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 p-4 gap-3">
      <View className="flex-row gap-3 items-center">
        <View className="w-20 h-20 p-1 items-center justify-center rounded-full border">
          <MaterialIcons name="person" size={45} />
        </View>

        <View className="gap-3">
          <View className="flex-row">
            <Text className="font-md">Nome: {" "}</Text>
            <Text className="text-neutral-500">{patientInfo?.name}</Text>
          </View>

          <View className="flex-row">
            <Text className="font-md">E-mail: {" "}</Text>
            <Text className="text-neutral-500">{patientInfo?.email}</Text>
          </View>
        </View>

      </View>
      {isLoading ? (
        <View className="items-center">
          <Host matchContents>
            <CircularProgressIndicator />
          </Host>
        </View>
      ) : (
          <View className="flex-col gap-1">
              <Text className="font-md">Salvar na lista como:</Text>
              {editing ? (
                <View className="gap-3">
                  <TextInput placeholder="Nome para salvar" value={newDisplayName} onChangeText={(e) => setNewDisplayName(e)} className="bg-neutral-200 p-3" />
                  <View className="flex-row justify-around">
                    <Pressable onPress={() => { setEditing(false)}} className="w-1/3 p-1 items-center bg-neutral-200 border rounded-md">
                      <Text>Cancelar</Text>
                    </Pressable>
                    <Pressable onPress={handleChangeDisplayName} className="w-1/3 p-1 items-center bg-neutral-200 border rounded-md">
                      <Text>Salvar</Text>
                    </Pressable>
                  </View>
                </View>
              ) : (
                <View className="flex-row justify-between bg-neutral-200 p-3">
                  <Text>{patientInfo?.patientDisplayName}</Text>
                  <Pressable onPress={() => { setEditing(true), setNewDisplayName(patientInfo?.patientDisplayName || "")}}>
                    <MaterialIcons name="edit" size={20}/>
                  </Pressable>
                </View>
              )}
          </View>

      )}

      <Divider />
      <View className="flex-1 gap-3">

        <View className="border-b p-1">
          <Text className="text-lg font-medium">Histórico de Atividades</Text>
        </View>
        {patientHistory?.map(v => {
          const statusInfo = STATUSES[`${v.status}`];

          return (
            <View className="flex flex-col p-4 border-l border-b rounded-bl-3xl gap-3">
              <View className="flex flex-row gap-3">
                <View className="flex flex-col w-1/2">
                  <Text className="text-neutral-500">Atividade</Text>
                  <Text>{v.title}</Text>
                </View>

                <View className="flex flex-col w-1/2">
                  <Text className="text-neutral-500">Status</Text>
                  <Text>{statusInfo.label}</Text>
                </View>

              </View>

              <View className="flex flex-row gap-3">
                

                <View className="flex flex-col w-1/2">
                  <Text className="text-neutral-500">Data da atribuição: </Text>
                  <Text>{Moment(v.createdAt).format("DD/MM/YYYY")}</Text>
                </View>

                <View className="flex flex-col w-1/2">
                  <Text className="text-neutral-500">Envio mais recente:</Text>
                  <Text>{v.submittedAt ? Moment(v.submittedAt).format("DD/MM/YYYY") : "Pendente"}</Text>
                </View>

              </View>

              <View className="flex flex-row gap-3">
                
                <View className="flex flex-col w-1/2">
                  <Text className="text-neutral-500">Gravações: </Text>
                  <Text>{v.recordingsCount}</Text>
                </View>

                <View className="flex flex-col w-1/2 items-center justify-center">
                  <Pressable className="flex flex-row gap-1 items-center justify-center bg-sky-200 rounded-full border px-3 py-2"
                    onPress={() => {router.navigate({
                      pathname: "/(app)/Patients/PatientCorrection", 
                      params: {
                        assignmentId: v._id,
                      }
                    })}}
                  >
                    <MaterialIcons
                      name="edit"
                      size={20}
                    />
                    <Text className="font-medium">Corrigir</Text>
                  </Pressable>
                </View>

              </View>

            </View>
          )
        })}
      </View>
    </SafeAreaView>
  )
}