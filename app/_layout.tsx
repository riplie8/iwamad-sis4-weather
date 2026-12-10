import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';
import { useTheme } from '../src/theme';

const queryClient = new QueryClient({
  defaultOptions: { queries: { networkMode: 'always' } },
});

export default function RootLayout() {
  const theme = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <StatusBar style={theme.dark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.card },
            headerTintColor: theme.colors.text,
            headerTitleStyle: { fontFamily: theme.font },
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Weather' }} />
          <Stack.Screen name="weather/[city]" options={{ title: '' }} />
          <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
        </Stack>
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}