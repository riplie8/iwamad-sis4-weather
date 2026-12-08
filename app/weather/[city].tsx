import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme } from '../../src/theme';

export default function WeatherScreen() {
  const theme = useTheme();
  const { city } = useLocalSearchParams<{ city: string }>();
  const name = String(city ?? '');

  const { data, error, isPending, isFetching, isRefetching, refetch } = useCityWeather(name);
  const { add } = useRecentSearches();

  useEffect(() => { if (data) add(data.city.name); }, [data]);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/'); 
  }

  const text = { color: theme.colors.text, fontFamily: theme.font, fontSize: theme.sizes.body };
  const buttonText = { ...text, color: theme.colors.onPrimary };

  let content;
  if (isPending || (error && isFetching)) {
    content = (
      <>
        <ActivityIndicator color={theme.colors.primary} />
        <Text style={text}>Loading weather</Text>
      </>
    );
  } else if (error?.message === 'City not found') {
    content = (
      <>
        <Text style={[text, { fontSize: theme.sizes.title }]}>City not found</Text>
        <Pressable onPress={goBack} style={[styles.button, { backgroundColor: theme.colors.primary }]}>
          <Text style={buttonText}>Back to search</Text>
        </Pressable>
      </>
    );
  } else if (error) {
    content = (
      <>
        <Text style={[text, { color: theme.colors.error }]}>Could not load the weather</Text>
        <Pressable onPress={() => refetch()} style={[styles.button, { backgroundColor: theme.colors.primary }]}>
          <Text style={buttonText}>Retry</Text>
        </Pressable>
      </>
    );
  } else if (data) {
    content = (
      <>
        <Text style={[text, { fontSize: theme.sizes.big }]}>
          {Math.round(data.weather.temperature)}°C
        </Text>
        <Text style={[text, { fontSize: theme.sizes.title }]}>
          {describeWeather(data.weather.weatherCode)}
        </Text>
        <Text style={[text, { color: theme.colors.muted }]}>
          Humidity: {data.weather.humidity}%
        </Text>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: data?.city.name ?? name }} />
      <ScrollView
        style={{ backgroundColor: theme.colors.background }}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => refetch()}
            tintColor={theme.colors.primary}
          />
        }
      >
        {content}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 },
  button: { borderRadius: 8, paddingHorizontal: 20, paddingVertical: 10 },
});