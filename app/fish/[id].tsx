import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/ui/Text';
import { useFishSpecies, WaterParameterCard } from '@/features/fish-database';
import { colors } from '@/theme';

export default function FishDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: species, isLoading, error } = useFishSpecies(id);

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-surface">
        <ActivityIndicator color={colors.ocean[700]} />
      </SafeAreaView>
    );
  }

  if (error || !species) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-surface px-6">
        <Text variant="title" className="text-reef-600">
          Species not found
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-surface">
      <Stack.Screen options={{ title: species.commonName }} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="h-72 w-full bg-ocean-100">
          <Image
            source={species.imageUrl ? { uri: species.imageUrl } : undefined}
            contentFit="cover"
            transition={250}
            style={{ width: '100%', height: '100%' }}
          />
          <LinearGradient
            colors={['transparent', 'rgba(11,42,74,0.85)']}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 120 }}
          />
          <View className="absolute bottom-4 left-5 right-5">
            <Text variant="caption" className="text-ocean-100">
              {species.origin ?? 'Origin unknown'}
            </Text>
            <Text variant="display" className="mt-1 text-white">
              {species.commonName}
            </Text>
            <Text variant="body" className="mt-0.5 italic text-ocean-100">
              {species.scientificName}
            </Text>
          </View>
        </View>

        <View className="gap-5 px-5 pt-6">
          <View className="flex-row gap-2">
            <Pill label={species.waterType} />
            <Pill label={species.careLevel} />
            <Pill label={species.temperament} />
          </View>

          <Section title="Water parameters">
            <WaterParameterCard params={species.waterParameters} />
          </Section>

          {species.description && (
            <Section title="Description">
              <Text variant="body" className="text-surface-ink">
                {species.description}
              </Text>
            </Section>
          )}

          {species.habitat && (
            <Section title="Distribution & habitat">
              <Text variant="body" className="text-surface-ink">
                {species.habitat}
              </Text>
            </Section>
          )}

          <View className="flex-row flex-wrap gap-3">
            <FactCard label="Diet" value={capitalize(species.diet)} />
            {species.maxSizeCm !== undefined && (
              <FactCard label="Max size" value={`${species.maxSizeCm} cm`} />
            )}
            {species.minTankLiters !== undefined && (
              <FactCard label="Min tank" value={`${species.minTankLiters} L`} />
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-2">
      <Text variant="overline" className="text-surface-ink-muted">
        {title}
      </Text>
      {children}
    </View>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <View className="rounded-full bg-ocean-50 px-3 py-1">
      <Text variant="caption" className="text-ocean-800">
        {capitalize(label)}
      </Text>
    </View>
  );
}

function FactCard({ label, value }: { label: string; value: string }) {
  return (
    <View className="min-w-[30%] flex-1 rounded-xl2 border border-surface-subtle bg-surface-muted px-4 py-3">
      <Text variant="overline" className="text-surface-ink-muted">
        {label}
      </Text>
      <Text variant="title" className="mt-1 text-ocean-800">
        {value}
      </Text>
    </View>
  );
}

function capitalize(value: string): string {
  return value.length === 0 ? value : value[0]!.toUpperCase() + value.slice(1);
}
