import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { platformName } from '../utils/platform';
import { colors, spacing } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.centeredColumn}>
        <Card>
          <Text style={styles.title}>React Native Web POC</Text>
          <Text style={styles.subtitle}>One codebase. Mobile + Web.</Text>
          <View style={styles.platformBadge}>
            <Text style={styles.platformLabel}>Platform</Text>
            <Text style={styles.platformValue}>{platformName}</Text>
            <Text style={styles.platformHint}>({Platform.OS})</Text>
          </View>
          <View style={styles.actions}>
            <Button
              title="Go to Counter"
              onPress={() => navigation.navigate('Counter')}
            />
            <View style={styles.gap} />
            <Button
              title="Go to Profile"
              onPress={() => navigation.navigate('Profile')}
            />
          </View>
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centeredColumn: {
    flex: 1,
    width: '100%',
    padding: spacing.md,
    justifyContent: 'center',
    ...Platform.select({
      web: {
        maxWidth: 480,
        alignSelf: 'center',
      },
      default: {},
    }),
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    opacity: 0.75,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  platformBadge: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 10,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  platformLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
    opacity: 0.55,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  platformValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'capitalize',
  },
  platformHint: {
    marginTop: 4,
    fontSize: 13,
    color: colors.text,
    opacity: 0.5,
  },
  actions: {
    gap: 0,
  },
  gap: {
    height: spacing.md,
  },
});
