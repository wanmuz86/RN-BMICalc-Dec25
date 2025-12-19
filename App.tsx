/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [gender, setGender] = useState('male');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [bmi, setBmi] = useState<null | number>(null);
  const [bmr, setBmr] = useState<null | number>(null);
  const [tipsEnable, setTipsEnabled] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const calculateBMI = () => {
    if (!weight || !height || !age) return

    const weightNumber = Number(weight);
    const heightNumber = Number(height);

    if (isNaN(weightNumber) || isNaN(heightNumber)) return;

    const heightInMetres = heightNumber / 100;
    const bmiValue = weightNumber / (heightInMetres * heightInMetres);
    setBmi(Number(bmiValue.toFixed(2)));
  }

  const calculateBMR = () => {
    if (!weight || !height || !age) return;

    const weightNumber = Number(weight);
    const heightNumber = Number(height);
    const ageNumber = Number(age);

    if (isNaN(weightNumber) || isNaN(heightNumber) || isNaN(ageNumber)) return;

    const bmrValue =
      gender === 'male' ?
        10 * weightNumber + 6.25 * heightNumber - 5 * ageNumber + 5
        :
        10 * weightNumber + 6.25 * heightNumber - 5 * ageNumber - 161;

    setBmr(Number(bmrValue.toFixed(0)))
  }

  useEffect(() => {

    calculateBMI();
    calculateBMR();
  }, [age, weight, height, gender])


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>BMI & BMR Calculator</Text>
        <Text style={styles.description}>Calculcate your Body Mass Index and Basal Metabolic Rate easily</Text>
        <Image
          source={{ uri: 'https://media.geeksforgeeks.org/wp-content/uploads/20231206171725/BMI-2.png' }}
          style={styles.image} />
        <View style={styles.genderContainer}>
          <TouchableOpacity onPress={() => setGender('male')}
            testID="gender-male"
            style={
              [styles.genderButton,
              gender === 'male' && styles.activeGender]}>
            <Text>Male</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setGender('female')}
            testID="gender-female"
            style={
              [styles.genderButton,
              gender === 'female' && styles.activeGender]}
          >
            <Text>Female</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          placeholder='Weight(kg)'
          keyboardType='number-pad'
          testID="input-weight"
          style={styles.input}
          value={weight}
          onChangeText={setWeight}
        ></TextInput>
        <TextInput
          placeholder='Height(cm)'
          keyboardType='numeric'
          testID="input-height"
          style={styles.input}
          value={height}
          onChangeText={setHeight}
        />
        <TextInput
          placeholder='Age'
          keyboardType='numeric'
          testID="input-age"
          style={styles.input}
          value={age}
          onChangeText={setAge} />
        {
          bmi && <Text>Your BMI is:{bmi} </Text>
        }
        {
          bmr && <Text>Your BMR is:{bmr} kcal/day</Text>
        }

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },
  description: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
    color: '#555'
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 20
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  genderButton: {
    flex: 1,
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 10,
    backgroundColor: '#ddd',
    alignItems: 'center'
  },
  activeGender: {
    backgroundColor: '#1E90FF'
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    textAlign: 'center'
  }
});

export default App;
