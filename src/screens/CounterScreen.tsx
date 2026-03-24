import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { colors, spacing } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Counter'>;

export function CounterScreen({ navigation }: Props) {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.root}>
      <View style={styles.centeredColumn}>
        <Header title="Counter" onBackPress={() => navigation.goBack()} />
        <Card>
          <Text style={styles.countLabel}>Count</Text>
          <Text style={styles.countValue}>{count}</Text>
          <View style={styles.row}>
            <View style={styles.flexButton}>
              <Button title="−" onPress={() => setCount(c => c - 1)} />
            </View>
            <View style={styles.hGap} />
            <View style={styles.flexButton}>
              <Button title="+" onPress={() => setCount(c => c + 1)} />
            </View>
          </View>
          <View style={styles.vGap} />
          <Button title="Reset" onPress={() => setCount(0)} />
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
  countLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    opacity: 0.6,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  countValue: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  flexButton: {
    flex: 1,
  },
  hGap: {
    width: spacing.md,
  },
  vGap: {
    height: spacing.md,
  },
});
