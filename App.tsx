import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const features = [
  { icon: '⚡', title: 'Fast refresh', description: 'See your changes as you build.' },
  { icon: '📱', title: 'One codebase', description: 'A shared experience for Android and iOS.' },
  { icon: '🚀', title: 'CI ready', description: 'A Bitrise workflow is included.' },
];

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <View style={styles.eyebrow}>
            <View style={styles.dot} />
            <Text style={styles.eyebrowText}>REACT NATIVE STARTER</Text>
          </View>
          <Text style={styles.title}>Build once.{"\n"}Ship everywhere.</Text>
          <Text style={styles.subtitle}>
            Your Android and iOS app is ready for its first feature.
          </Text>
          <View style={styles.platformRow}>
            <Text style={styles.platform}>ANDROID</Text>
            <Text style={styles.platform}>iOS</Text>
            <Text style={styles.platform}>EXPO</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Starter features</Text>
          {features.map((feature) => (
            <View key={feature.title} style={styles.featureCard}>
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <View style={styles.featureCopy}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </View>
          ))}
        </View>

        <View style={styles.counterCard}>
          <Text style={styles.counterLabel}>INTERACTION TEST</Text>
          <Text style={styles.counterValue}>{count}</Text>
          <Text style={styles.counterHint}>Tap the button to test app state.</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Increment counter"
            activeOpacity={0.85}
            onPress={() => setCount((value) => value + 1)}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Tap to increment  +</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Made with React Native · TypeScript · Expo</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0B1020' },
  container: { padding: 24, paddingTop: 42, paddingBottom: 40 },
  hero: { marginBottom: 34 },
  eyebrow: { flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#69E0B1', marginRight: 9 },
  eyebrowText: { color: '#9BA8C7', fontSize: 11, fontWeight: '700', letterSpacing: 1.6 },
  title: { color: '#FFFFFF', fontSize: 40, lineHeight: 46, fontWeight: '800', letterSpacing: -1.2 },
  subtitle: { color: '#AAB4CC', fontSize: 15, lineHeight: 23, marginTop: 14, maxWidth: 300 },
  platformRow: { flexDirection: 'row', marginTop: 24 },
  platform: {
    color: '#B7C5E5', backgroundColor: '#19233B', overflow: 'hidden',
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20,
    fontSize: 10, fontWeight: '700', letterSpacing: 1, marginRight: 8,
  },
  section: { marginBottom: 26 },
  sectionTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: '700', marginBottom: 14 },
  featureCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#141D32',
    borderColor: '#202C46', borderWidth: 1, borderRadius: 16,
    padding: 16, marginBottom: 10,
  },
  featureIcon: { fontSize: 22, marginRight: 14 },
  featureCopy: { flex: 1 },
  featureTitle: { color: '#F4F6FC', fontSize: 14, fontWeight: '700' },
  featureDescription: { color: '#929FBA', fontSize: 12, marginTop: 4 },
  chevron: { color: '#7483A4', fontSize: 25, marginLeft: 8 },
  counterCard: {
    backgroundColor: '#17253A', borderColor: '#29445A', borderWidth: 1,
    borderRadius: 20, padding: 22, alignItems: 'center',
  },
  counterLabel: { color: '#79DDB9', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  counterValue: { color: '#FFFFFF', fontSize: 52, fontWeight: '800', marginTop: 8 },
  counterHint: { color: '#AAB4CC', fontSize: 12, marginBottom: 18 },
  button: { backgroundColor: '#69E0B1', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 24 },
  buttonText: { color: '#0B1020', fontSize: 14, fontWeight: '800' },
  footer: { color: '#687692', fontSize: 11, textAlign: 'center', marginTop: 28 },
});
