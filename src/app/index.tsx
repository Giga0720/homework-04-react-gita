import { Mulish_400Regular, Mulish_700Bold, useFonts } from '@expo-google-fonts/mulish';
import { Image } from 'expo-image';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

function FormInput(props: TextInputProps) {
  return <TextInput style={styles.input} placeholderTextColor="#404040" {...props} />;
}

export default function FormScreen() {
  const [fontsLoaded, fontError] = useFonts({ Mulish_400Regular, Mulish_700Bold });
  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) return null;

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets>
        <View style={styles.form}>
          <Text style={styles.title}>Basic Form</Text>
          <Text style={styles.subtitle}>Run with Anima plugin for real inputs</Text>

          <View style={styles.inputs}>
            <FormInput placeholder="Full Name" autoComplete="name" />
            <FormInput placeholder="Full Address" autoComplete="street-address" />
            <FormInput
              placeholder="Email"
              autoComplete="email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <FormInput placeholder="Password (Don’t put a real one)" secureTextEntry />
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => Alert.alert('Submitted')}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Submit</Text>
          </Pressable>

          <Image source={require('@/assets/images/anima-logo.png')} style={styles.logo} />

          <Text style={[styles.footer, styles.footerBold]}>Built with Anima + Figma</Text>
          <Text style={styles.footer}>Anima converts design to code, automatically.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Sizes are measured from the 320 x 660 Figma frame "Sample form".
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
  },
  form: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    paddingTop: 37,
    paddingBottom: 45,
  },
  title: {
    fontFamily: 'Mulish_700Bold',
    fontSize: 32,
    lineHeight: 40,
    color: '#3B3B3B',
  },
  subtitle: {
    marginTop: 23,
    fontFamily: 'Mulish_400Regular',
    fontSize: 15,
    lineHeight: 18,
    color: '#000000',
    textAlign: 'center',
  },
  inputs: {
    alignSelf: 'stretch',
    marginTop: 24,
    paddingLeft: 9,
    paddingRight: 11,
    gap: 16,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#C0C0C0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 0,
    fontFamily: 'Mulish_400Regular',
    fontSize: 14,
    color: '#404040',
  },
  button: {
    alignSelf: 'stretch',
    height: 50,
    marginTop: 32,
    marginHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#5780FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontFamily: 'Mulish_700Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  logo: {
    width: 62,
    height: 62,
    marginTop: 24,
    marginBottom: 21,
  },
  footer: {
    fontFamily: 'Mulish_400Regular',
    fontSize: 14,
    lineHeight: 18,
    color: '#000000',
    textAlign: 'center',
  },
  footerBold: {
    fontFamily: 'Mulish_700Bold',
  },
});
