import { Link } from 'expo-router';
import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const app = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <ImageBackground 
          source={require('@/assets/images/background.jpg')} 
          resizeMode='cover'
          style={styles.image}
        >
          <Text style={styles.text}>The Mountain</Text>
          <View style={styles.containerLogin}>
            <Text style={{ marginBottom: 16, fontSize: 24, fontWeight: 'bold' }}>Login</Text>
            <Text style={{ marginBottom: 4, color: 'white', fontSize: 16, alignSelf: 'flex-start' }}>Email</Text>
            <TextInput style={styles.input} />
            <Text style={{ marginBottom: 4, color: 'white', fontSize: 16, alignSelf: 'flex-start' }}>Senha</Text>
            <TextInput style={styles.input} secureTextEntry={true} />
            <Link href="/explore" asChild>
              <Pressable style={styles.button} onPress={() => {
                console.log('Login');
              }}>
                <Text style={styles.buttonText}>Login</Text>
              </Pressable>
            </Link>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  )
}

export default app

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'column',
  },
  containerLogin: {
    backgroundColor: 'rgba(120, 194, 255, 0.91)',
    padding: 20,
    borderRadius: 10,
    marginHorizontal: 20,
    alignItems: 'center',
  },
  input: {
    width: '100%',
    height: 40,
    borderRadius: 10,
    backgroundColor: 'white',
    borderColor: 'blue',
    borderWidth: 2,
    marginBottom: 10,
  },
  text: {
    color: 'white',
    fontSize: 42,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: 'blue',
    borderRadius: 10,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  image: {
    height: '100%',
    width: '100%',
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
});