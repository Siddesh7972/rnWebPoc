import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { colors, spacing } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.centeredColumn}>
        <Header title="Profile" onBackPress={() => navigation.goBack()} />
        <Card>
          <View style={styles.avatar}>
            <Text style={styles.initials}>JD</Text>
          </View>
          <Text style={styles.name}>Jane Doe</Text>
          <Text style={styles.role}>Full Stack Developer</Text>
        </Card>
        <View style={styles.sectionGap} />
        <Card>
          <Text style={styles.sectionTitle}>Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>jane.doe@example.com</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>San Francisco, CA</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Joined</Text>
            <Text style={styles.infoValue}>March 15, 2024</Text>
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
    paddingTop: spacing.lg,
    ...Platform.select({
      web: {
        maxWidth: 480,
        alignSelf: 'center',
      },
      default: {},
    }),
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  initials: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '700',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
  },
  role: {
    marginTop: 4,
    fontSize: 15,
    color: colors.text,
    opacity: 0.65,
    textAlign: 'center',
  },
  sectionGap: {
    height: spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  infoRow: {
    paddingVertical: spacing.sm,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
    opacity: 0.5,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
});
