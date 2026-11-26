import { SafeAreaView } from "react-native-safe-area-context";
import Moment from 'moment';
import RNPickerSelect from 'react-native-picker-select';
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";

const options = [
  {
    label: "Pendente",
    value: "pending",
  },
  {
    label: "Esperando correção",
    value: "submitted",
  },
  {
    label: "Feito",
    value: "done",
  },
  {
    label: "Refazer",
    value: "not_done",
  }
];

export default function PatientCorrection() {
  const { assignmentId } = useLocalSearchParams();

  useEffect(() => {
    const getAssignmentData = () => {
      try {

      } catch (e) {
        console.error(e);
      }
    }
    getAssignmentData();
  }, []);
  return (
    <SafeAreaView>

      <RNPickerSelect
        onValueChange={(e) => console.log(e)}
        
        items={options}
      />
    </SafeAreaView>
  );
}