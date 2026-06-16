import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { TankForm, useTank, useUpdateTank } from '@/features/tanks';
import { colors } from '@/theme';

export default function EditTankScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: tank, isLoading } = useTank(id);
  const updateTank = useUpdateTank();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-surface">
        <ActivityIndicator color={colors.ocean[700]} />
      </View>
    );
  }
  if (!tank || !id) {
    return (
      <View className="flex-1 items-center justify-center bg-surface">
        <Text variant="title" className="text-reef-600">
          Tank not found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View className="gap-5">
        <TankForm
          initialValues={{
            name: tank.name,
            capacityLiters: tank.capacityLiters,
            waterType: tank.waterType,
            setupDate: tank.setupDate.slice(0, 10),
            notes: tank.notes,
          }}
          submitLabel="Save changes"
          submitting={updateTank.isPending}
          onSubmit={async (values) => {
            await updateTank.mutateAsync({ id, patch: values });
            router.back();
          }}
        />
      </View>
    </ScrollView>
  );
}
