import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  // Get the router instance to navigate to the details screen
  const router = useRouter();

  // Handle button press - navigate to details tab
  const handleNavigate = () => {
    router.push('/(tabs)/details');
  };

  return (
    <View style={styles.container}>
      {/* Main content */}
      <View style={styles.content}>
        {/* Title text */}
        <Text style={styles.title}>Welcome</Text>

        {/* Short description */}
        <Text style={styles.description}>
          This is a simple navigation app built with React Native and Expo Router.
          Tap the button below to navigate to the details screen.
        </Text>

        {/* Primary button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleNavigate}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>Go to Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Container covers full screen with proper spacing
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  // Content area for the main text and button
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Title styling - large and bold
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
    textAlign: 'center',
  },

  // Description styling - readable and secondary color
  description: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 24,
  },

  // Button styling - blue and touchable
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 16,
  },

  // Button text styling - white and bold
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
