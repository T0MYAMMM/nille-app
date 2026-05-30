import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { TankForm, useCreateTank } from '@/features/tanks';

export default function NewTankScreen() {
  const router = useRouter();
  const createTank = useCreateTank();

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View className="gap-5">
        <TankForm
          submitLabel="Create tank"
          submitting={createTank.isPending}
          onSubmit={async (values) => {
            await createTank.mutateAsync(values);
            router.back();
          }}
        />
      </View>
    </ScrollView>
  );
}
