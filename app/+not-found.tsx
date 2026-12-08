import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const text = { color: theme.colors.text, fontFamily: theme.font };

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <Text style={[text, { fontSize: theme.sizes.title }]}>Page not found</Text>
      <Link href="/" style={[text, { color: theme.colors.primary, fontSize: theme.sizes.body }]}>
        Go to the search
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 },
});