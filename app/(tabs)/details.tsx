import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

export default function DetailsScreen() {
  // Get the router instance for navigation
  const router = useRouter();

  // Handle back navigation - go back to previous screen
  const handleGoBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Back button in header area */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleGoBack}
          activeOpacity={0.7}>
          <ArrowLeft color="#007AFF" size={24} />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>

      {/* Main content */}
      <View style={styles.content}>
        {/* Message text */}
        <Text style={styles.message}>
          You successfully navigated to the details screen!
        </Text>

        {/* Additional information */}
        <Text style={styles.subtitle}>
          This screen demonstrates navigation between different screens using Expo Router.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Container covers full screen
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // Header area for back button
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomColor: '#E5E5EA',
    borderBottomWidth: 1,
  },

  // Back button styling - horizontal layout
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },

  // Back button text styling
  backButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },

  // Content area for the message
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  // Message styling - prominent text
  message: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
    textAlign: 'center',
  },

  // Subtitle styling - secondary information
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 16,
  },
});
