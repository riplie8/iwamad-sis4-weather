import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { RecentList } from '../src/components/RecentList';
import { useTheme } from '../src/theme';

export default function SearchScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState(''); 
  const [message, setMessage] = useState('');

  function openCity(name: string) {
    const city = name.trim();
    if (!city) {
      setMessage('Please type a city name.');
      return;
    }
    setMessage('');
    router.push({ pathname: '/weather/[city]', params: { city } });
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <Text
        style={{
          color: theme.colors.text,
          fontFamily: theme.font,
          fontSize: theme.sizes.title,
        }}
      >
        Find the weather
      </Text>

      <View style={styles.row}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => openCity(query)}
          placeholder="City, e.g. Almaty"
          placeholderTextColor={theme.colors.muted}
          returnKeyType="search"
          autoCorrect={false}
          style={[
            styles.input,
            {
              color: theme.colors.text,
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
              fontFamily: theme.font,
              fontSize: theme.sizes.body,
            },
          ]}
        />
        <Pressable
          onPress={() => openCity(query)}
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
        >
          <Text
            style={{
              color: theme.colors.onPrimary,
              fontFamily: theme.font,
              fontSize: theme.sizes.body,
            }}
          >
            Search
          </Text>
        </Pressable>
      </View>

      {message ? (
        <Text
          style={{
            color: theme.colors.error,
            fontFamily: theme.font,
            fontSize: theme.sizes.small,
          }}
        >
          {message}
        </Text>
      ) : null}

      <RecentList onSelect={openCity} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, gap: 12 },
  row: { flexDirection: 'row', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
  button: { borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
});