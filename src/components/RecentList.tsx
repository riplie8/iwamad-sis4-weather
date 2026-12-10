import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

type Props = {
  onSelect: (city: string) => void;
};

export function RecentList({ onSelect }: Props) {
  const theme = useTheme();
  const { recent, remove } = useRecentSearches();

  const text = { color: theme.colors.text, fontFamily: theme.font, fontSize: theme.sizes.body };
  const hint = { color: theme.colors.muted, fontFamily: theme.font, fontSize: theme.sizes.small };

  return (
    <View style={styles.box}>
      <Text style={[text, { fontSize: theme.sizes.title }]}>Recent searches</Text>

      {recent.length === 0 ? (
        <Text style={hint}>No recent searches yet.</Text>
      ) : (
        <>
          <Text style={hint}>Tap a city to search again, long-press to remove it.</Text>
          {recent.map((city) => (
            <Pressable
              key={city}
              onPress={() => onSelect(city)}
              onLongPress={() => remove(city)}
              accessibilityRole="button"
              accessibilityHint="Long-press to remove"
              style={({ pressed }) => [
                styles.item,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                  opacity: pressed ? 0.6 : 1,
                },
              ]}
            >
              <Text style={text}>{city}</Text>
            </Pressable>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginTop: 16, gap: 8 },
  item: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
});
